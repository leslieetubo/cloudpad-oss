import React, { useState } from 'react';
import {
    Terminal,
    CheckCircle2,
    Trash2,
    Rocket,
    ChevronDown,
    GitBranch,
    Plus,
    GitCommit,
    UploadCloud,
    Shield,
    ShieldCheck,
    ShieldAlert,
} from 'lucide-react';
import { toast } from 'sonner';
// import { useLocation } from 'react-router-dom';
import { CredentialsModal } from './CredentialsModal';
import { projectService, type Project, api } from '../../services/api';
import { CreateRepoModal } from './CreateRepoModal';
import { ImportModal } from './ImportModal';
import { ConfirmationModal } from '../ui/ConfirmationModal';
import { getCachedCredentials, saveCredentials } from '../../utils/credentialStorage'; // Correct Import
import type { Node, Edge } from 'reactflow';

interface LifecycleToolbarProps {
    nodes: Node[];
    edges: Edge[];
    onAddLog?: (type: 'success' | 'error' | 'info', title: string, message?: string) => void;
    project: Project | null;
    
    
    containerId: string | null;
    onImport?: (nodes: Node[], edges: Edge[]) => void;
}

export const LifecycleToolbar: React.FC<LifecycleToolbarProps> = ({ onAddLog, project, onImport }) => {
    const [isDeploying, setIsDeploying] = useState(false);
    const [isCheckingDrift, setIsCheckingDrift] = useState(false);
    const [isPushing, setIsPushing] = useState(false);
    const [showTerraformMenu, setShowTerraformMenu] = useState(false);
    const [showVersionControlMenu, setShowVersionControlMenu] = useState(false);
    const [showCreateRepoModal, setShowCreateRepoModal] = useState(false);

    // Credentials Modal State
    const [showCredentialsModal, setShowCredentialsModal] = useState(false);
    const [credentialsMode, setCredentialsMode] = useState<'deploy' | 'drift' | 'plan' | 'destroy'>('deploy');

    const [showImportModal, setShowImportModal] = useState(false);
    const [showDestroyConfirmation, setShowDestroyConfirmation] = useState(false);

    // const location = useLocation(); // Unused

    // Removed internal project fetching logic as it's now passed via props

    const handleDeployClick = () => {
        const cached = getCachedCredentials();
        if (cached) {
            handleConfirmDeploy(cached);
        } else {
            setCredentialsMode('deploy');
            setShowCredentialsModal(true);
        }
    };

    const handleDriftClick = () => {
        const cached = getCachedCredentials();
        if (cached) {
            handleConfirmDrift(cached);
        } else {
            setCredentialsMode('drift');
            setShowCredentialsModal(true);
        }
    };

    const handleCredentialsConfirm = async (credentials: { accessKeyId: string; secretAccessKey: string; region: string }) => {
        if (!project) return;

        // Save to session caching
        saveCredentials(credentials);

        if (credentialsMode === 'deploy') {
            await handleConfirmDeploy(credentials);
        } else if (credentialsMode === 'plan') {
            await executeTerraformCommand('plan', 'Terraform Plan', {
                AWS_ACCESS_KEY_ID: credentials.accessKeyId,
                AWS_SECRET_ACCESS_KEY: credentials.secretAccessKey,
                AWS_DEFAULT_REGION: credentials.region
            });
            setShowCredentialsModal(false);
        } else if (credentialsMode === 'destroy') {
            await executeTerraformCommand('destroy', 'Destroy Infrastructure', {
                AWS_ACCESS_KEY_ID: credentials.accessKeyId,
                AWS_SECRET_ACCESS_KEY: credentials.secretAccessKey,
                AWS_DEFAULT_REGION: credentials.region
            });
            setShowCredentialsModal(false);
        } else {
            await handleConfirmDrift(credentials);
        }
    };

    // Update Confirm Dialog for Destroy to Check Cache or Ask Credentials
    const handleConfirmDestroy = () => {
        setShowDestroyConfirmation(false);
        const cached = getCachedCredentials();
        if (cached) {
            executeTerraformCommand('destroy', 'Destroy Infrastructure', {
                AWS_ACCESS_KEY_ID: cached.accessKeyId,
                AWS_SECRET_ACCESS_KEY: cached.secretAccessKey,
                AWS_DEFAULT_REGION: cached.region
            });
        } else {
            setCredentialsMode('destroy');
            setShowCredentialsModal(true);
        }
    };



    const handleConfirmDeploy = async (credentials: { accessKeyId: string; secretAccessKey: string; region: string }) => {
        if (!project) return; // TS Check

        setIsDeploying(true);
        onAddLog?.('info', 'Deploying Infrastructure', 'Starting terraform apply with provided credentials...');

        try {
            const response = await api.post('/runner/terraform', {
                project_id: project.id,
                command: 'apply',
                env_vars: {
                    AWS_ACCESS_KEY_ID: credentials.accessKeyId,
                    AWS_SECRET_ACCESS_KEY: credentials.secretAccessKey,
                    AWS_DEFAULT_REGION: credentials.region
                }
            });

            const data = response.data;

            if (data.exit_code === 0) {
                toast.success('Deployment Succeeded');
                onAddLog?.('success', 'Deployment Succeeded', data.output || data.stdout);
                setShowCredentialsModal(false);
            } else {
                toast.error('Deployment Failed');
                onAddLog?.('error', 'Deployment Failed', data.output || (data.stdout + '\n' + data.stderr));
            }
        } catch (error: any) {
            console.error('Deployment error:', error);
            toast.error(`Deployment Error: ${error.message || 'Unknown error'}`);
            onAddLog?.('error', 'Deployment Error', error.message || 'Unknown error');
        } finally {
            setIsDeploying(false);
        }
    };

    const handleConfirmDrift = async (credentials: { accessKeyId: string; secretAccessKey: string; region: string }) => {
        if (!project) return; // TS Check

        setIsCheckingDrift(true);
        const toastId = toast.loading('Checking for configuration drift...');

        try {
            const { runnerService } = await import('../../services/api');
            const result = await runnerService.checkDrift(project.id, {
                AWS_ACCESS_KEY_ID: credentials.accessKeyId,
                AWS_SECRET_ACCESS_KEY: credentials.secretAccessKey,
                AWS_DEFAULT_REGION: credentials.region
            });

            if (result.status === 'SYNCED') {
                toast.success('Infrastructure is in sync', { id: toastId });
                onAddLog?.('success', 'Drift Check Passed', 'Infrastructure matches configuration.');
            } else if (result.status === 'DRIFTED') {
                toast.warning('Drift Detected!', { id: toastId });
                onAddLog?.('info', 'Drift Detected', `Drift detected:\n${result.details?.raw_output || 'See details in project settings.'}`);
            } else {
                toast.error('Drift check failed', { id: toastId });
                onAddLog?.('error', 'Drift Check Failed', result.details?.error || result.details?.raw || 'Unknown error');
            }

            setShowCredentialsModal(false);
            // Reload removed as per user request - dynamic update or just toast is sufficient
            // setTimeout(() => window.location.reload(), 1500);

        } catch (error: any) {
            console.error(error);
            toast.error('Failed to check drift', { id: toastId });
            onAddLog?.('error', 'Drift Check Error', error.message || 'Unknown error');
        } finally {
            setIsCheckingDrift(false);
        }
    };

    // ... rest of component ...

    // handleStartRunner removed as it was unused and caused lint errors

    const handlePush = async () => {
        if (!project) return;

        setIsPushing(true);
        try {
            // We don't need to send files anymore, they are synced to container
            // const files = generateProjectStructure(nodes, edges);
            // ... (diagram logic removed from here as it's handled in App.tsx)

            const message = `Update ${new Date().toISOString()} - ${crypto.randomUUID().slice(0, 8)}`;

            await api.post('/runner/push', {
                project_id: project.id,
                message: message
            });

            // Axios handles errors

            toast.success('Successfully pushed to GitHub!');
            setShowVersionControlMenu(false);
        } catch (error) {
            console.error('Push failed:', error);
            toast.error(`Push failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
        } finally {
            setIsPushing(false);
        }
    };

    const handleTerraformCommand = async (command: string, title: string) => {
        console.log(`[LifecycleToolbar] handleTerraformCommand called: ${command}, ${title}`);
        console.log(`[LifecycleToolbar] project:`, project);

        if (!project) {
            console.error('[LifecycleToolbar] No current project found!');
            onAddLog?.('error', 'Configuration Error', 'No active project found. Please select or create a project.');
            return;
        }

        // Intercept destroy command
        if (command === 'destroy') {
            setShowDestroyConfirmation(true);
            return;
        }

        // Intercept plan command
        if (command === 'plan') {
            const cached = getCachedCredentials();
            if (cached) {
                executeTerraformCommand('plan', 'Terraform Plan', {
                    AWS_ACCESS_KEY_ID: cached.accessKeyId,
                    AWS_SECRET_ACCESS_KEY: cached.secretAccessKey,
                    AWS_DEFAULT_REGION: cached.region
                });
            } else {
                setCredentialsMode('plan');
                setShowCredentialsModal(true);
            }
            return;
        }

        executeTerraformCommand(command, title);
    };

    const executeTerraformCommand = async (command: string, title: string, envVars?: Record<string, string>) => {
        if (!project) return;

        const toastId = toast.loading(`${title}: Running...`);
        onAddLog?.('info', `Running ${title}...`, `Executing terraform ${command}`);

        try {
            // const projectId = project.id; // Unused
            const response = await api.post('/runner/terraform', {
                project_id: project.id,
                command: command,
                env_vars: envVars
            });

            console.log(`[LifecycleToolbar] Response status: ${response.status}`);

            // Axios throws on error, so we don't need manual check here usually, 
            // but let's keep the flow similar
            if (response.status !== 200) {
                throw new Error(`Failed to run ${command}`);
            }

            const data = response.data;
            console.log(`[LifecycleToolbar] Response data:`, data);

            if (data.exit_code === 0) {
                toast.success(`${title} Succeeded`, { id: toastId });
                onAddLog?.('success', `${title} Succeeded`, data.stdout);
            } else {
                toast.error(`${title} Failed`, { id: toastId });
                onAddLog?.('error', `${title} Failed`, data.stdout + '\n' + data.stderr);
            }
        } catch (error: any) {
            console.error(`${title} error:`, error);
            let errorMessage = 'Unknown error';

            if (error instanceof Error) {
                errorMessage = error.message;
            } else if (typeof error === 'object' && error !== null) {
                // Try to extract detail or message from object, otherwise stringify
                errorMessage = error.detail || error.message || JSON.stringify(error);
            } else if (typeof error === 'string') {
                errorMessage = error;
            }

            toast.error(`${title} Error: ${errorMessage}`, { id: toastId });
            onAddLog?.('error', `${title} Error`, errorMessage);
        }
    };


    return (
        <div className="flex items-center gap-1">
            {/* Runner Stats - REMOVED */}
            {/* {containerId && showStats && (
                <ContainerStats containerId={containerId} />
            )} */}

            {/* Runner Control - REMOVED (Auto-starts now) */}

            {/* Drift Indicator (Shield) */}
            <button
                id="drift-check-btn"
                onClick={handleDriftClick}
                className={`
                    flex items-center justify-center p-2 rounded-md transition-colors mx-1
                    ${project?.drift_status === 'SYNCED' ? 'text-green-600 hover:bg-green-50' :
                        project?.drift_status === 'DRIFTED' ? 'text-orange-600 hover:bg-orange-50' :
                            'text-muted-foreground hover:text-foreground hover:bg-muted/50'}
                `}
                title={`Drift Status: ${project?.drift_status || 'Unknown'}`}
            >
                {project?.drift_status === 'SYNCED' ? <ShieldCheck size={18} /> :
                    project?.drift_status === 'DRIFTED' ? <ShieldAlert size={18} /> :
                        <Shield size={18} />}
            </button>

            <div className="h-5 w-px bg-border/60 mx-1" />

            {/* Version Control */}
            <div className="relative">
                <button
                    onClick={() => setShowVersionControlMenu(!showVersionControlMenu)}
                    className={`
                        flex items-center gap-1 p-1.5 rounded-md transition-colors
                        ${showVersionControlMenu ? 'bg-muted text-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'}
                    `}
                    title="Version Control"
                >
                    <GitBranch size={18} />
                    <ChevronDown size={12} />
                </button>

                {showVersionControlMenu && (
                    <>
                        <div
                            className="fixed inset-0 z-40"
                            onClick={() => setShowVersionControlMenu(false)}
                        />
                        <div className="absolute left-0 top-full mt-1 w-48 bg-white rounded-lg shadow-lg border border-border z-50 py-1 flex flex-col animate-in fade-in zoom-in-95 duration-100">
                            <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground bg-muted/30 border-b border-border/50 mb-1">
                                Version Control
                            </div>

                            {!project?.github_repo ? (
                                <button
                                    onClick={() => {
                                        setShowVersionControlMenu(false);
                                        setShowCreateRepoModal(true);
                                    }}
                                    className="flex items-center gap-2 px-3 py-2 text-sm text-foreground hover:bg-muted/50 text-left transition-colors"
                                >
                                    <Plus size={14} className="text-muted-foreground" />
                                    <span>Create Repo</span>
                                </button>
                            ) : (
                                <>
                                    <button
                                        onClick={handlePush}
                                        disabled={isPushing}
                                        className="flex items-center gap-2 px-3 py-2 text-sm text-foreground hover:bg-muted/50 text-left transition-colors disabled:opacity-50"
                                    >
                                        <GitCommit size={14} className="text-muted-foreground" />
                                        <span>Commit</span>
                                    </button>

                                    <button
                                        onClick={handlePush}
                                        disabled={isPushing}
                                        className="flex items-center gap-2 px-3 py-2 text-sm text-foreground hover:bg-muted/50 text-left transition-colors disabled:opacity-50"
                                    >
                                        {isPushing ? (
                                            <div className="w-3.5 h-3.5 border-2 border-muted-foreground/30 border-t-muted-foreground rounded-full animate-spin" />
                                        ) : (
                                            <UploadCloud size={14} className="text-muted-foreground" />
                                        )}
                                        <span>Push</span>
                                    </button>
                                </>
                            )}

                            <div className="h-px bg-border/50 my-1" />
                        </div>
                    </>
                )}
            </div>



            <div className="h-5 w-px bg-border/60 mx-1" />

            {/* Terraform Lifecycle Dropdown */}
            <div className="relative">
                <button
                    id="terraform-actions-trigger"
                    onClick={() => setShowTerraformMenu(!showTerraformMenu)}
                    className={`
                        flex items-center gap-1 p-1.5 rounded-md transition-colors
                        ${showTerraformMenu ? 'bg-muted text-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'}
                    `}
                    title="Terraform Actions"
                >
                    <Terminal size={18} />
                    <ChevronDown size={12} />
                </button>

                {showTerraformMenu && (
                    <>
                        <div
                            className="fixed inset-0 z-40"
                            onClick={() => setShowTerraformMenu(false)}
                        />
                        <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-lg border border-border z-50 py-1 flex flex-col animate-in fade-in zoom-in-95 duration-100">
                            <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground bg-muted/30 border-b border-border/50 mb-1">
                                Terraform Commands
                            </div>
                            <button
                                onClick={() => handleTerraformCommand('init', 'Terraform Init')}
                                className="flex items-center gap-2 px-3 py-2 text-sm text-foreground hover:bg-muted/50 text-left transition-colors"
                            >
                                <Terminal size={14} className="text-purple-600" />
                                <span>Init</span>
                            </button>

                            <button
                                onClick={() => handleTerraformCommand('plan', 'Terraform Plan')}
                                className="flex items-center gap-2 px-3 py-2 text-sm text-foreground hover:bg-muted/50 text-left transition-colors"
                            >
                                <Terminal size={14} className="text-muted-foreground" />
                                <span>Plan</span>
                            </button>
                            <button
                                onClick={() => handleTerraformCommand('validate', 'Terraform Validate')}
                                className="flex items-center gap-2 px-3 py-2 text-sm text-foreground hover:bg-muted/50 text-left transition-colors"
                            >
                                <CheckCircle2 size={14} className="text-green-600" />
                                <span>Validate</span>
                            </button>

                            <button
                                onClick={() => {
                                    setShowTerraformMenu(false);
                                    handleDeployClick();
                                }}
                                className="flex items-center gap-2 px-3 py-2 text-sm text-foreground hover:bg-muted/50 text-left transition-colors"
                            >
                                <Rocket size={14} className="text-blue-600" />
                                <span>Deploy</span>
                            </button>

                            <div className="h-px bg-border/50 my-1" />
                            <button
                                onClick={() => handleTerraformCommand('destroy', 'Terraform Destroy')}
                                className="flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 text-left transition-colors"
                            >
                                <Trash2 size={14} />
                                <span>Destroy</span>
                            </button>
                        </div>
                    </>
                )}
            </div>

            <CreateRepoModal
                isOpen={showCreateRepoModal}
                onClose={() => setShowCreateRepoModal(false)}
                projectId={project?.id || ''}
                onCreate={async () => {
                    // Refresh project
                    if (project) {
                        await projectService.getProject(project.id);
                        // setCurrentProject(updated); // Cannot update prop directly
                        window.location.reload(); // Simple reload to refresh project state for now
                    }
                }}
            />

            <CredentialsModal
                isOpen={showCredentialsModal}
                onClose={() => setShowCredentialsModal(false)}
                onConfirm={handleCredentialsConfirm}
                isLoading={isDeploying || isCheckingDrift}
                mode={credentialsMode}
                title={credentialsMode === 'deploy' ? 'Deploy Infrastructure' :
                    credentialsMode === 'plan' ? 'Terraform Plan' :
                        credentialsMode === 'destroy' ? 'Destroy Infrastructure' :
                            'Check for Drift'}
                confirmText={credentialsMode === 'deploy' ? 'Deploy Now' :
                    credentialsMode === 'plan' ? 'Run Plan' :
                        credentialsMode === 'destroy' ? 'Destroy Resources' :
                            'Run Drift Check'}
            />

            <ImportModal
                isOpen={showImportModal}
                onClose={() => setShowImportModal(false)}
                onImport={(newNodes, newEdges) => {
                    onImport?.(newNodes, newEdges);
                    onAddLog?.('success', 'Import Successful', `Imported ${newNodes.length} resources.`);
                }}
            />


            <ConfirmationModal
                isOpen={showDestroyConfirmation}
                onClose={() => setShowDestroyConfirmation(false)}
                onConfirm={handleConfirmDestroy}
                title="Destroy Infrastructure?"
                message="Are you sure you want to destroy all infrastructure managed by this project? This action is irreversible and will delete all resources."
                confirmText="Destroy Resources"
                variant="danger"
            />
        </div>
    );
};
