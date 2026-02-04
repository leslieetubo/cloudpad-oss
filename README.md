# Cloudpad OSS

Open source version of Cloudpad - The Visual Infrastructure as Code Editor.

## Features

- **Visual Editor**: Drag and drop AWS resources to design infrastructure.
- **Bi-directional Sync**: Changes in diagram update Terraform code, and vice-versa.
- **Local Runner**: Execute Terraform plans locally using Docker.

## Getting Started

### Prerequisites

- Docker Desktop installed and running.

### Running the App

1. Clone this repository (if you haven't already).
2. Navigate to this directory.
3. Run:

```bash
docker compose up --build
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Architecture

- **Frontend**: React, React Flow, Vite. Served via Nginx.
- **Backend**: FastAPI, SQLModel (SQLite).
- **Runner**: Docker-in-Docker (or sibling container) to run Terraform/OpenTofu.

## License

MIT
