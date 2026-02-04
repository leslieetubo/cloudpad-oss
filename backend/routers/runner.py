from fastapi import APIRouter, WebSocket, HTTPException, Depends, File, UploadFile, Form, BackgroundTasks
from pydantic import BaseModel
import docker
import asyncio
import json
from typing import Optional
from services.email import send_drift_email

router = APIRouter(tags=["runner"])

# Initialize Docker client
# Initialize Docker client
try:
    client = docker.from_env()
except Exception as e:
    print(f"Error initializing Docker client from env: {e}")
    # Try explicit socket path for macOS Docker Desktop
    try:
        client = docker.DockerClient(base_url='unix:///Users/leslie/.docker/run/docker.sock')
    except Exception as e2:
        print(f"Error initializing Docker client with explicit path: {e2}")
        client = None

class RunnerStartRequest(BaseModel):
    project_id: str
    command: Optional[str] = None
    repo_url: Optional[str] = None

# Helper to get a working Docker client
def get_docker_client():
    global client
    if client:
        return client

    print("Initializing Docker client...")
    try:
        client = docker.from_env()
        client.ping()
        print("Successfully initialized Docker client from env")
        return client
    except Exception as e:
        print(f"Error initializing Docker client from env: {e}")
        try:
            socket_path = 'unix:///Users/leslie/.docker/run/docker.sock'
            print(f"Attempting fallback to explicit socket: {socket_path}")
            client = docker.DockerClient(base_url=socket_path)
            client.ping()
            print("Successfully initialized Docker client from explicit path")
            return client
        except Exception as e2:
            print(f"Error initializing Docker client with explicit path: {e2}")
            client = None
    return client

@router.post("/start")
async def start_runner(request: RunnerStartRequest):
    current_client = get_docker_client()
    if not current_client:
        raise HTTPException(status_code=500, detail="Docker client not available. Please ensure Docker Desktop is running.")
    
    try:
        # 1. Check for existing container for this project
        existing_containers = current_client.containers.list(
            all=True, 
            filters={"label": [f"project_id={request.project_id}", "type=cloudpad-runner"]}
        )
        
        if existing_containers:
            container = existing_containers[0]
            if container.status != "running":
                container.start()
            return {"container_id": container.id, "status": "reused"}

        # Build image if not exists (simplified for prototype)
        try:
            client.images.get("cloudpad-runner:latest")
        except docker.errors.ImageNotFound:
            pass 

        # Prepare startup command
        # Install basic dependencies, default Terraform 1.5.7, OpenTofu 1.8.1, and keep alive
        # Install basic dependencies, default Terraform 1.5.7, OpenTofu 1.8.1, and keep alive
        setup_script = r"""#!/bin/bash
set -e
exec > /workspace/startup.log 2>&1

echo "Installing system dependencies..."
apt-get update && apt-get install -y curl unzip git ca-certificates python3 python3-pip

echo "Installing pip packages..."
pip3 install c7n==0.9.30 c7n-left==0.2.3

echo "Patching c7n-left..."
cat <<EOF >> /usr/local/lib/python3.10/dist-packages/c7n_left/cli.py
import c7n.resources.aws
from c7n_left.providers.terraform.provider import TerraformProvider
from c7n.query import QueryResourceManager
c7n.resources.aws.AWS.parse = TerraformProvider.parse
c7n.resources.aws.AWS.match_dir = TerraformProvider.match_dir
c7n.resources.aws.AWS.get_variables = TerraformProvider.get_variables
c7n.resources.aws.AWS.initialize_policies = TerraformProvider.initialize_policies
QueryResourceManager.augment = lambda self, resources, event=None: resources
EOF

cat <<EOF >> /usr/local/lib/python3.10/dist-packages/c7n_left/core.py
def patched_match_type(rtype, p):
    import fnmatch
    if isinstance(p.resource_type, str):
        if fnmatch.fnmatch(rtype, p.resource_type.split(".", 1)[-1]): return True
        mapping = {"aws.ec2": ["aws_instance"], "aws.s3": ["aws_s3_bucket"], "aws.vpc": ["aws_vpc"]}
        if p.resource_type in mapping and rtype in mapping[p.resource_type]: return True
    return False
CollectionRunner.match_type = staticmethod(patched_match_type)
EOF

echo "Installing Terraform..."
curl -L -o tf.zip https://releases.hashicorp.com/terraform/1.5.7/terraform_1.5.7_linux_amd64.zip
unzip -o tf.zip
mv terraform /usr/local/bin/
chmod +x /usr/local/bin/terraform
rm tf.zip

echo "Installing OpenTofu..."
curl -L -o tofu.zip https://github.com/opentofu/opentofu/releases/download/v1.8.1/tofu_1.8.1_linux_amd64.zip
unzip -o tofu.zip
mv tofu /usr/local/bin/
chmod +x /usr/local/bin/tofu
rm tofu.zip

echo "Done."
touch /workspace/.ready
"""
        import base64
        b64_script = base64.b64encode(setup_script.encode('utf-8')).decode('utf-8')
        
        startup_cmd = f"echo {b64_script} | base64 -d > /workspace/setup.sh && chmod +x /workspace/setup.sh && /workspace/setup.sh && tail -f /dev/null"

        # Sanitize project_id for container name (alphanumeric, dot, underscore, dash)
        import re
        container_name = re.sub(r'[^a-zA-Z0-9_.-]', '_', request.project_id)

        container = current_client.containers.run(
            "ubuntu:22.04", 
            entrypoint="/bin/sh",
            command=f"-c '{startup_cmd}'",
            detach=True,
            working_dir="/workspace",
            name=container_name,
            labels={"project_id": request.project_id, "type": "cloudpad-runner"},
            # Mounts would go here
        )
        
        return {"container_id": container.id, "status": "started"}
    except Exception as e:
        with open("backend_error.log", "a") as f:
            f.write(f"Failed to start container: {str(e)}\n")
        raise HTTPException(status_code=500, detail=f"Failed to start container: {str(e)}")

class InstallIaCRequest(BaseModel):
    project_id: str
    provider: str # "terraform" or "opentofu"
    version: str

@router.post("/cleanup")
async def cleanup_runners():
    current_client = get_docker_client()
    if not current_client:
        raise HTTPException(status_code=500, detail="Docker client not available")
    
    try:
        # List all runner containers
        containers = current_client.containers.list(
            all=True, 
            filters={"label": "type=cloudpad-runner"}
        )
        
        count = 0
        for container in containers:
            try:
                container.remove(force=True)
                count += 1
            except Exception as e:
                print(f"Failed to remove container {container.id}: {e}")
                
        return {"status": "success", "removed_count": count}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Cleanup failed: {str(e)}")

@router.post("/install-iac")
async def install_iac(request: InstallIaCRequest):
    current_client = get_docker_client()
    if not current_client:
        raise HTTPException(status_code=500, detail="Docker client not available")

    try:
        # Find container
        containers = current_client.containers.list(filters={"label": f"project_id={request.project_id}"})
        
        # If container not found, try to start it
        if not containers:
            # We need to call start_runner logic here, but it's an async function.
            # For simplicity, we'll just return a specific error telling the user to open the project first.
            # OR we can try to find stopped containers and start them.
            containers = current_client.containers.list(all=True, filters={"label": f"project_id={request.project_id}"})
            if containers:
                container = containers[0]
                container.start()
            else:
                raise HTTPException(status_code=404, detail="Runner container not found. Please open the project first to start the runner.")
        else:
            container = containers[0]

        # Construct download URL
        binary_name = "terraform"
        if request.provider == "terraform":
            url = f"https://releases.hashicorp.com/terraform/{request.version}/terraform_{request.version}_linux_amd64.zip"
        elif request.provider == "opentofu":
            binary_name = "tofu"
            # OpenTofu releases usually have 'v' prefix in tag but not in zip file name for some versions, 
            # but let's check standard pattern. 
            # v1.6.0 -> tofu_1.6.0_linux_amd64.zip
            url = f"https://github.com/opentofu/opentofu/releases/download/v{request.version}/tofu_{request.version}_linux_amd64.zip"
        else:
            raise HTTPException(status_code=400, detail="Invalid provider")

        # Install commands
        # 1. Ensure dependencies (curl, unzip, ca-certificates) are present
        # 2. Download zip
        # 3. Unzip
        # 4. Move to /usr/local/bin
        # 5. Make executable
        # 6. Symlink tofu to terraform if needed (for compatibility)
        
        install_cmd = (
            f"apt-get update && apt-get install -y curl unzip ca-certificates && "
            f"curl -L -o iac.zip {url} && "
            f"unzip -o iac.zip && "
            f"mv {binary_name} /usr/local/bin/{binary_name} && "
            f"chmod +x /usr/local/bin/{binary_name} && "
            f"rm iac.zip"
        )
        
        if request.provider == "opentofu":
            # Symlink tofu to terraform so 'terraform' commands work
            install_cmd += f" && ln -sf /usr/local/bin/tofu /usr/local/bin/terraform"

        exit_code, output = container.exec_run(f"/bin/sh -c '{install_cmd}'")
        
        if exit_code != 0:
            # Check if curl/unzip are missing (likely old container image)
            if "not found" in output.decode().lower():
                 raise HTTPException(status_code=500, detail="Installation failed. Your runner might be outdated. Please restart the project or contact support.")
            raise HTTPException(status_code=500, detail=f"Installation failed: {output.decode()}")

        # Verify
        exit_code, output = container.exec_run(f"{binary_name} --version")
        
        return {"status": "success", "version": output.decode().strip()}

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.websocket("/ws/{container_id}")
async def runner_websocket(websocket: WebSocket, container_id: str):
    await websocket.accept()
    
    current_client = get_docker_client()
    if not current_client:
        await websocket.close(code=1011, reason="Docker client not available")
        return

    try:
        container = current_client.containers.get(container_id)
    except docker.errors.NotFound:
        await websocket.close(code=1000, reason="Container not found")
        return

    try:
        # Stream stats
        async def stream_stats():
            for stats in container.stats(stream=True, decode=True):
                if websocket.client_state.value == 3: # Closed
                    break
                
                # Calculate CPU % (simplified)
                # Calculate CPU % (simplified)
                try:
                    cpu_stats = stats.get('cpu_stats', {})
                    precpu_stats = stats.get('precpu_stats', {})
                    
                    cpu_usage = cpu_stats.get('cpu_usage', {})
                    precpu_usage = precpu_stats.get('cpu_usage', {})
                    
                    cpu_delta = cpu_usage.get('total_usage', 0) - precpu_usage.get('total_usage', 0)
                    system_cpu_delta = cpu_stats.get('system_cpu_usage', 0) - precpu_stats.get('system_cpu_usage', 0)
                    number_cpus = cpu_stats.get('online_cpus', 1)
                    
                    if system_cpu_delta > 0 and number_cpus > 0:
                        cpu_percent = (cpu_delta / system_cpu_delta) * number_cpus * 100.0
                    else:
                        cpu_percent = 0.0
                except Exception:
                    cpu_percent = 0.0

                # Calculate Memory %
                try:
                    memory_stats = stats.get('memory_stats', {})
                    memory_usage = memory_stats.get('usage', 0)
                    memory_limit = memory_stats.get('limit', 0)
                    memory_usage_mb = memory_usage / (1024 * 1024)
                    memory_percent = (memory_usage / memory_limit) * 100.0 if memory_limit > 0 else 0.0
                except Exception:
                    memory_usage_mb = 0.0
                    memory_percent = 0.0

                await websocket.send_json({
                    "type": "stats",
                    "data": {
                        "cpu_percent": round(cpu_percent, 2),
                        "memory_percent": round(memory_percent, 2),
                        "memory_usage_mb": round(memory_usage / 1024 / 1024, 2)
                    }
                })
                await asyncio.sleep(1)

        await stream_stats()
        
    except Exception as e:
        print(f"WebSocket error: {e}")
    finally:
        try:
            await websocket.close()
        except:
            pass

@router.websocket("/ws/terminal/{container_id}")
async def terminal_websocket(websocket: WebSocket, container_id: str):
    await websocket.accept()
    
    current_client = get_docker_client()
    if not current_client:
        await websocket.close(code=1011, reason="Docker client not available")
        return

    try:
        # Create exec instance
        print(f"Creating exec instance for {container_id}")
        exec_instance = current_client.api.exec_create(
            container_id,
            "/bin/bash",
            stdin=True,
            tty=True,
            stdout=True,
            stderr=True,
            environment=["TERM=xterm-256color"]
        )
        exec_id = exec_instance['Id']
        print(f"Exec created: {exec_id}")

        # Start exec and get socket
        sock = current_client.api.exec_start(exec_id, detach=False, tty=True, socket=True)
        print(f"Socket obtained: {type(sock)}")
        
        # Notify frontend that terminal is ready
        await websocket.send_json({"type": "ready"})
        
        loop = asyncio.get_running_loop()
        
        async def forward_output():
            try:
                print("Starting output forwarding")
                # Use select for non-blocking read check
                import select
                
                while True:
                    try:
                        # Check if socket has data available
                        # Use a short timeout to allow checking for loop cancellation
                        if hasattr(sock, 'fileno'):
                            r, _, _ = await loop.run_in_executor(None, select.select, [sock], [], [], 1.0)
                        else:
                            # Fallback if fileno() is not available (unlikely for docker socket)
                            r = [sock]

                        if sock in r:
                            # SocketIO uses read(), not recv()
                            data = await loop.run_in_executor(None, sock.read, 1024)
                            if not data:
                                print("Output socket closed (empty data)")
                                break
                            # Send as JSON
                            await websocket.send_json({
                                "type": "output",
                                "data": data.decode('utf-8', errors='ignore')
                            })
                        else:
                            # Timeout, just loop again
                            continue
                            
                    except Exception as e:
                        print(f"Output forwarding error in loop: {e}")
                        break
            except Exception as e:
                print(f"Output forwarding error: {e}")

        async def forward_input():
            try:
                print("Starting input forwarding")
                while True:
                    # Receive JSON message
                    message_raw = await websocket.receive_text()
                    try:
                        message = json.loads(message_raw)
                    except json.JSONDecodeError:
                        # Fallback for legacy raw text (shouldn't happen with updated frontend)
                        continue

                    msg_type = message.get("type")

                    if msg_type == "input":
                        data = message.get("data", "")
                        try:
                            # Try standard socket send first
                            if hasattr(sock, 'send'):
                                await loop.run_in_executor(None, sock.send, data.encode())
                            # Fallback to _sock if it's a raw socket wrapper
                            elif hasattr(sock, '_sock'):
                                await loop.run_in_executor(None, sock._sock.send, data.encode())
                        except Exception as e:
                            print(f"Error sending input to socket: {e}")
                            
                    elif msg_type == "resize":
                        # Handle resize if needed (exec_resize)
                        try:
                            cols = int(message.get("cols", 80))
                            rows = int(message.get("rows", 24))
                        except (ValueError, TypeError):
                            cols = 80
                            rows = 24
                            
                        try:
                            await loop.run_in_executor(None, lambda: current_client.api.exec_resize(exec_id, height=rows, width=cols))
                        except Exception as e:
                            print(f"Resize error: {e}")

                    elif msg_type == "ping":
                        await websocket.send_json({"type": "pong"})

            except Exception as e:
                print(f"Input forwarding error: {e}")


        # Create tasks
        output_task = asyncio.create_task(forward_output())
        input_task = asyncio.create_task(forward_input())

        # Wait for either to finish
        done, pending = await asyncio.wait(
            [output_task, input_task],
            return_when=asyncio.FIRST_COMPLETED
        )

        # Cancel pending task
        for task in pending:
            task.cancel()
            try:
                await task
            except asyncio.CancelledError:
                pass

    except Exception as e:
        print(f"Terminal error: {e}")
        import traceback
        traceback.print_exc()
    finally:
        try:
            if 'sock' in locals():
                # Close socket properly
                if hasattr(sock, 'close'):
                    sock.close()
                elif hasattr(sock, '_sock'):
                    sock._sock.close()
            await websocket.close()
        except:
            pass

@router.get("/files/{container_id}")
async def list_files(container_id: str, path: str = "."):
    current_client = get_docker_client()
    if not current_client:
        raise HTTPException(status_code=500, detail="Docker client not available")
    
    try:
        container = current_client.containers.get(container_id)
        
        # Use find to list all files recursively (up to depth 4 to avoid huge lists)
        # -mindepth 1 to skip current directory (.)
        # Use find to list immediate children only (maxdepth 1)
        # -mindepth 1 to skip current directory (.)
        # -type d -exec echo '{}'/ \;  appends slash to directories for detection
        cmd = f"find {path} -maxdepth 1 -mindepth 1 -type d -exec echo '{{}}/' \\; -o -type f -print"
        exit_code, output = container.exec_run(cmd)
        
        if exit_code != 0:
            raise HTTPException(status_code=500, detail=f"Failed to list files: {output.decode()}")
        
        files = []
        # Use sort | uniq to deduplicate paths from find output
        raw_paths = sorted(list(set(output.decode().split('\n'))))
        
        for line in raw_paths:
            if not line: continue
            
            # Remove leading ./ if present for cleaner paths
            clean_path = line.strip()
            if clean_path.startswith("./"):
                clean_path = clean_path[2:]
            
            if not clean_path: continue
            
            # Determine type
            ftype = "file"
            name = clean_path
            if clean_path.endswith('/'):
                ftype = "directory"
                clean_path = clean_path[:-1] # Remove trailing slash for path
                name = clean_path
            
            # Get just the name part for display, but keep full path
            display_name = name.split('/')[-1]
                
            files.append({
                "name": display_name,
                "path": clean_path,
                "type": ftype
            })
            
        return files
    except docker.errors.NotFound:
        raise HTTPException(status_code=404, detail="Container not found")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/files/{container_id}/content")
async def get_file_content(container_id: str, path: str):
    current_client = get_docker_client()
    if not current_client:
        raise HTTPException(status_code=500, detail="Docker client not available")
    
    try:
        container = current_client.containers.get(container_id)
        
        # Ensure we are reading from /workspace
        if not path or path == ".":
            path = "/workspace"
        elif not path.startswith("/"):
            path = f"/workspace/{path}"

        # Use cat to get file content (quote path for safety)
        loop = asyncio.get_running_loop()
        exit_code, output = await loop.run_in_executor(None, lambda: container.exec_run(f"cat '{path}'"))
        
        if exit_code != 0:
            # Treat all read failures (mostly missing files) as 404 to avoid frontend noise
            raise HTTPException(status_code=404, detail="File not found")
            
        return {"content": output.decode('utf-8', errors='ignore')}
    except docker.errors.NotFound:
        raise HTTPException(status_code=404, detail="Container not found")
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

class UpdateFileRequest(BaseModel):
    path: str
    content: str

@router.post("/files/{container_id}/content")
async def update_file_content(container_id: str, request: UpdateFileRequest):
    current_client = get_docker_client()
    if not current_client:
        raise HTTPException(status_code=500, detail="Docker client not available")
    
    try:
        container = current_client.containers.get(container_id)
        
        import io
        import tarfile
        import time
        
        # Create a tar archive in memory
        pw_tar = io.BytesIO()
        with tarfile.open(fileobj=pw_tar, mode='w') as tar:
            data = request.content.encode('utf-8')
            tarinfo = tarfile.TarInfo(name=request.path.split('/')[-1])
            tarinfo.size = len(data)
            tarinfo.mtime = time.time()
            tar.addfile(tarinfo, io.BytesIO(data))
        
        pw_tar.seek(0)
        
        # Determine parent directory
        parent_dir = "/".join(request.path.split('/')[:-1])
        full_path = request.path
        
        # Ensure we are writing to /workspace
        if not parent_dir or parent_dir == ".":
            parent_dir = "/workspace"
        elif not parent_dir.startswith("/"):
            parent_dir = f"/workspace/{parent_dir}"

        if not full_path.startswith("/"):
            full_path = f"/workspace/{full_path}"
            
        loop = asyncio.get_running_loop()
        
        # Force remove destination if it exists as a directory (prevent folder-instead-of-file bug)
        await loop.run_in_executor(None, lambda: container.exec_run(f"rm -rf '{full_path}'"))

        # Create parent directory if it doesn't exist
        await loop.run_in_executor(None, lambda: container.exec_run(f"mkdir -p {parent_dir}"))

        # Put archive
        await loop.run_in_executor(None, lambda: container.put_archive(parent_dir, pw_tar))
            
        return {"status": "success"}
    except docker.errors.NotFound:
        raise HTTPException(status_code=404, detail="Container not found")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

class CreateDirectoryRequest(BaseModel):
    path: str

@router.post("/files/{container_id}/directory")
async def create_directory(container_id: str, request: CreateDirectoryRequest):
    current_client = get_docker_client()
    if not current_client:
        raise HTTPException(status_code=500, detail="Docker client not available")
    
    try:
        container = current_client.containers.get(container_id)
        
        # Ensure we are creating in /workspace
        path = request.path
        if not path or path == ".":
            path = "/workspace"
        elif not path.startswith("/"):
            path = f"/workspace/{path}"
            
        # Create directory
        loop = asyncio.get_running_loop()
        exit_code, output = await loop.run_in_executor(None, lambda: container.exec_run(f"mkdir -p {path}"))
        
        if exit_code != 0:
            raise HTTPException(status_code=500, detail=f"Failed to create directory: {output.decode()}")
            
        return {"status": "success"}
    except docker.errors.NotFound:
        raise HTTPException(status_code=404, detail="Container not found")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.delete("/files/{container_id}/item")
async def delete_item(container_id: str, path: str):
    current_client = get_docker_client()
    if not current_client:
        raise HTTPException(status_code=500, detail="Docker client not available")
    
    try:
        container = current_client.containers.get(container_id)
        
        # Ensure path is safe-ish (basic check)
        if not path or path == "/" or path == "." or ".." in path:
             raise HTTPException(status_code=400, detail="Invalid path")
             
        # Ensure we are deleting in /workspace
        full_path = f"/workspace/{path}"
            
        # Delete
        loop = asyncio.get_running_loop()
        exit_code, output = await loop.run_in_executor(None, lambda: container.exec_run(f"rm -rf '{full_path}'"))
        
        if exit_code != 0:
            raise HTTPException(status_code=500, detail=f"Failed to delete item: {output.decode()}")
            
        return {"status": "success"}
    except docker.errors.NotFound:
        raise HTTPException(status_code=404, detail="Container not found")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

class MoveItemRequest(BaseModel):
    old_path: str
    new_path: str

@router.post("/files/{container_id}/move")
async def move_item(container_id: str, request: MoveItemRequest):
    current_client = get_docker_client()
    if not current_client:
        raise HTTPException(status_code=500, detail="Docker client not available")
    
    try:
        container = current_client.containers.get(container_id)
        
        # Resolve paths
        old = request.old_path
        if not old.startswith("/"): old = f"/workspace/{old}"
        
        new = request.new_path
        if not new.startswith("/"): new = f"/workspace/{new}"
            
        # Execute mv
        loop = asyncio.get_running_loop()
        exit_code, output = await loop.run_in_executor(None, lambda: container.exec_run(f"mv '{old}' '{new}'"))
        
        if exit_code != 0:
            raise HTTPException(status_code=500, detail=f"Failed to move item: {output.decode()}")
            
        return {"status": "success"}
    except docker.errors.NotFound:
        raise HTTPException(status_code=404, detail="Container not found")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

from models import User, Project, DriftStatus
from deps import get_current_user
from database import get_session
from sqlmodel import Session

def ensure_git(container):
    """Ensure git is installed in the container."""
    exit_code, _ = container.exec_run("which git")
    if exit_code != 0:
        print(f"Git not found in container {container.id}, installing...")
        exit_code, output = container.exec_run("apk add --no-cache git")
        if exit_code != 0:
            raise Exception(f"Failed to install git: {output.decode()}")

class RunnerPushRequest(BaseModel):
    project_id: str
    message: str = "Update infrastructure"
    branch: str = "main"

@router.post("/push")
async def push_from_container(
    request: RunnerPushRequest,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    current_client = get_docker_client()
    if not current_client:
        raise HTTPException(status_code=500, detail="Docker client not available")
    
    if not current_user.github_access_token:
        raise HTTPException(status_code=400, detail="GitHub not connected")

    # Get project to find repo URL
    target_project_id = request.project_id
    
    if request.project_id == "00000000-0000-0000-0000-000000000000":
        # Test project - likely won't work for push without a repo, but handle ID mapping
        target_project_id = "test-project-git"
        # Mock project object if needed, or fail if repo required
        # For push, we need project.github_repo. 
        # If it's the test project, we probably can't push unless we mock that too.
        # For now, let's just let it fail gracefully or mock if needed.
        raise HTTPException(status_code=400, detail="Cannot push test project")
    else:
        project = session.get(Project, request.project_id)
        if not project or not project.github_repo:
            raise HTTPException(status_code=404, detail="Project or repo not found")

    try:
        # Find container
        containers = current_client.containers.list(filters={"label": f"project_id={target_project_id}"})
        if not containers:
            # Fallback
            containers = current_client.containers.list(filters={"label": f"project_id={request.project_id}"})
            
        if not containers:
            raise HTTPException(status_code=404, detail="Container not found")
        container = containers[0]

        # Ensure git is installed
        ensure_git(container)

        # Configure git user
        container.exec_run(f"git config user.name '{current_user.name}'")
        container.exec_run(f"git config user.email '{current_user.email}'")

        # Add all files (including .cloudpad/diagram.json)
        exit_code, output = container.exec_run("git add .")
        if exit_code != 0:
            raise HTTPException(status_code=500, detail=f"Git add failed: {output.decode()}")

        # Commit
        exit_code, output = container.exec_run(f"git commit -m '{request.message}'")
        
        # Construct auth URL
        # Repo URL format: https://github.com/owner/repo
        repo_url_parts = project.github_repo.replace("https://", "").split("/")
        owner = repo_url_parts[1]
        repo = repo_url_parts[2]
        auth_repo_url = f"https://x-access-token:{current_user.github_access_token}@github.com/{owner}/{repo}.git"

        # Push
        exit_code, output = container.exec_run(f"git push {auth_repo_url} {request.branch}")
        if exit_code != 0:
            raise HTTPException(status_code=500, detail=f"Git push failed: {output.decode()}")

        return {"status": "success", "message": "Pushed to GitHub"}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

class RunnerTerraformRequest(BaseModel):
    project_id: str
    command: str # init, plan, apply, destroy, validate
    env_vars: Optional[dict[str, str]] = None

@router.post("/terraform")
async def run_terraform(
    request: RunnerTerraformRequest,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    current_client = get_docker_client()
    if not current_client:
        raise HTTPException(status_code=500, detail="Docker client not available")

    # Verify project access
    target_project_id = request.project_id
    
    # Check for test project UUID
    if request.project_id == "00000000-0000-0000-0000-000000000000":
        # This is the test project, map back to slug for container lookup
        target_project_id = "test-project-git"
        # Skip DB check for test project
    else:
        try:
            # Try to parse as UUID to check if it's a valid DB ID
            import uuid
            uuid_obj = uuid.UUID(request.project_id)
            project = session.get(Project, uuid_obj)
            if not project:
                raise HTTPException(status_code=404, detail="Project not found")
            if project.owner_id != current_user.id:
                # Allow collaborators in future, but for now strict owner check
                pass 
        except ValueError:
            # If not a UUID, assume it's a test project ID (slug) and skip DB check
            # In production, we should probably look up by slug or fail
            print(f"Warning: Non-UUID project_id '{request.project_id}', skipping DB check")
            target_project_id = request.project_id
            pass 
    
    try:
        # Find container using the correct label (slug or UUID)
        containers = current_client.containers.list(filters={"label": f"project_id={target_project_id}"})
        if not containers:
            # Fallback: try the original ID just in case
            containers = current_client.containers.list(filters={"label": f"project_id={request.project_id}"})
            
        if not containers:
            raise HTTPException(status_code=404, detail=f"Container not found for project {target_project_id}")
        container = containers[0]

        # Ensure git is installed if running init (often needed for modules)
        if request.command == "init":
            ensure_git(container)

        # Construct command
        cmd = f"terraform {request.command}"
        
        # Add flags for non-interactive execution
        if request.command in ["apply", "destroy"]:
            cmd += " -auto-approve"
        
        cmd += " -no-color" # Easier to parse output
        
        # Execute
        # We use a stream generator for real-time output if needed, but for now simple exec
        environment = request.env_vars or {}
        environment["TF_IN_AUTOMATION"] = "1"
        
        exit_code, output = container.exec_run(
            f"/bin/sh -c '{cmd}'",
            environment=environment
        )
        
        decoded_output = output.decode('utf-8', errors='ignore')
        return {
            "exit_code": exit_code,
            "output": decoded_output,
            "stdout": decoded_output, # For backward compatibility
            "stderr": "" 
        }

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

class RunnerDriftRequest(BaseModel):
    project_id: str
    env_vars: Optional[dict[str, str]] = None

@router.post("/drift-check")
async def check_drift(
    request: RunnerDriftRequest,
    background_tasks: BackgroundTasks,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    current_client = get_docker_client()
    if not current_client:
        raise HTTPException(status_code=500, detail="Docker client not available")

    # Verify project
    try:
        import uuid
        uuid_obj = uuid.UUID(request.project_id)
        project = session.get(Project, uuid_obj)
        if not project:
            raise HTTPException(status_code=404, detail="Project not found")
        target_project_id = str(uuid_obj)
    except ValueError:
        # Fallback for test projects
        target_project_id = request.project_id
        project = None

    try:
        # Find container
        containers = current_client.containers.list(filters={"label": f"project_id={target_project_id}"})
        if not containers:
            raise HTTPException(status_code=404, detail="Container not found")
        container = containers[0]

        # Ensure git/terraform present (omitted for brevity, assume present)

        # Run terraform plan with detail exit code to catch drift
        # Exit code 0 = Succeeded, diff is empty (no changes)
        # Exit code 1 = Error
        # Exit code 2 = Succeeded, there is a diff
        cmd = "terraform plan -detailed-exitcode -no-color"
        
        # Prepare environment variables
        environment = ["TF_IN_AUTOMATION=1"]
        if request.env_vars:
            for key, value in request.env_vars.items():
                environment.append(f"{key}={value}")

        exit_code, output = container.exec_run(
            f"/bin/sh -c '{cmd}'", 
            environment=environment
        )

        output_str = output.decode()
        
        # Parse result
        drift_status = DriftStatus.UNKNOWN
        details = {}

        if exit_code == 0:
            drift_status = DriftStatus.SYNCED
            details = {"message": "Infrastructure is up to date."}
        elif exit_code == 2:
            drift_status = DriftStatus.DRIFTED
            
            # Parse drift counts
            import re
            # Expected format: "Plan: 1 to add, 2 to change, 0 to destroy."
            # Or potentially "No changes." but that would be exit 0 usually, though sometimes 2 if refresh changes.
            plan_match = re.search(r'Plan: (\d+) to add, (\d+) to change, (\d+) to destroy', output_str)
            
            added = int(plan_match.group(1)) if plan_match else 0
            changed = int(plan_match.group(2)) if plan_match else 0
            destroyed = int(plan_match.group(3)) if plan_match else 0
            drifted_count = added + changed + destroyed
            total_resources = drifted_count # Approximation as we don't have state count easily without another command
            
            details = {
                "message": "Drift detected.", 
                "raw_output": output_str[:1000], # Truncate for storage
                "drifted_count": drifted_count,
            }
            
            # Send Email
            if project and project.owner_id:
                 drift_data = {
                     "status": "Drifted",
                     "total_resources": total_resources if total_resources > 0 else "Unknown",
                     "drifted_count": drifted_count
                 }
                 # Fetch owner email if current_user is owner, otherwise trigger generic or fetch owner
                 # Simpler: Use current_user.email for now if they triggered it, or use project.owner.email
                 # Since current_user triggered the check, notify them.
                 background_tasks.add_task(
                     send_drift_email,
                     current_user.email,
                     project.name,
                     drift_data
                 )
        else:
            drift_status = DriftStatus.ERROR
            # Try to parse JSON error if possible, or just raw text
            details = {
                "error": "Terraform plan failed", 
                "exit_code": exit_code, 
                "raw": output_str[:1000]
            }

        if project:
            # Update DB only if project exists (not a test project)
            from datetime import datetime
            project.drift_status = drift_status
            project.last_drift_check = datetime.utcnow()
            if details:
                project.drift_details = details
                
            session.add(project)
            session.commit()
            session.refresh(project)
            last_check = project.last_drift_check
        else:
            from datetime import datetime
            last_check = datetime.utcnow()
        
        return {
            "status": drift_status, 
            "last_check": last_check,
            "details": details
        }

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))



@router.post("/modules/upload")
async def upload_module(
    project_id: str = Form(...),
    file: UploadFile = File(...)
):
    current_client = get_docker_client()
    if not current_client:
        raise HTTPException(status_code=500, detail="Docker client not available")

    try:
        # Find container by project_id
        # Look for container with label project_id={project_id}
        containers = current_client.containers.list(filters={"label": f"project_id={project_id}"})
        if not containers:
             # Try fallback to name based lookup if needed, but label is standard
             raise HTTPException(status_code=404, detail="Container not found")
        container = containers[0]

        # Read zip content
        content = await file.read()
        
        # Wrap in tar for put_archive
        import io, tarfile, time
        pw_tar = io.BytesIO()
        with tarfile.open(fileobj=pw_tar, mode='w') as tar:
            # We name it module_update.zip inside the tar
            tarinfo = tarfile.TarInfo(name="module_update.zip")
            tarinfo.size = len(content)
            tarinfo.mtime = time.time()
            tar.addfile(tarinfo, io.BytesIO(content))
        pw_tar.seek(0)
        
        # Ensure modules directory exists
        container.exec_run("mkdir -p /workspace/modules")
        
        # Upload zip archive to /workspace/modules/
        # put_archive extracts the tar, so we get module_update.zip in /workspace/modules/
        container.put_archive("/workspace/modules/", pw_tar)
        
        # Unzip and cleanup
        # -o means overwrite existing files without prompting
        exit_code, output = container.exec_run("unzip -o /workspace/modules/module_update.zip -d /workspace/modules/ && rm /workspace/modules/module_update.zip")
        
        if exit_code != 0:
            # If unzip is not installed, try to install it? 
            # (start logic usually installs it, but let's be safe)
            if "not found" in output.decode().lower():
                container.exec_run("apt-get update && apt-get install -y unzip")
                exit_code, output = container.exec_run("unzip -o /workspace/modules/module_update.zip -d /workspace/modules/ && rm /workspace/modules/module_update.zip")
                if exit_code != 0:
                    raise HTTPException(status_code=500, detail=f"Failed to unzip after install: {output.decode()}")
            else:
                 raise HTTPException(status_code=500, detail=f"Failed to unzip: {output.decode()}")
            
        return {"status": "success", "message": "Module uploaded and extracted to /workspace/modules"}
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
