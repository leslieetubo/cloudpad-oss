import axios from 'axios';

export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';
export const WS_URL = import.meta.env.VITE_WS_URL || 'ws://localhost:8000/api';

export const api = axios.create({
    baseURL: API_URL,
    withCredentials: true,
});

export interface User {
    id: number;
    email: string;
    name: string;
    avatar?: string;
    // Removed auth-specific fields
}

export interface Project {
    id: string;
    name: string;
    owner_id: number;
    data: any;
    github_repo?: string;
    created_at: string;
    updated_at: string;
    drift_status?: 'SYNCED' | 'DRIFTED' | 'UNKNOWN' | 'ERROR';
    last_drift_check?: string;
    drift_details?: any;
    last_cost_estimate?: any;
}

export const authService = {
    // Simplified for open source - no login/logout flows needed
    getCurrentUser: async () => {
        try {
            const response = await api.get<User>('/users/me');
            return response.data;
        } catch (error) {
            return null;
        }
    },
};

export const projectService = {
    createProject: async (name: string, data: any) => {
        const response = await api.post('/projects/', { name, data });
        return response.data;
    },
    getProjects: async () => {
        const response = await api.get<Project[]>('/projects/');
        return response.data;
    },
    getProject: async (id: string) => {
        const response = await api.get<Project>(`/projects/${id}`);
        return response.data;
    },
    updateProject: async (id: string, name?: string, data?: any) => {
        const response = await api.put<Project>(`/projects/${id}`, { name, data });
        return response.data;
    },
    deleteProject: async (id: string) => {
        await api.delete(`/projects/${id}`);
    },
    // Mock collaborator check for OSS consistency
    getCollaborators: async (_projectId: string) => {
        return [];
    },
    installIaC: async (projectId: string, provider: 'terraform' | 'opentofu', version: string) => {
        const response = await api.post('/runner/install-iac', { project_id: projectId, provider, version });
        return response.data;
    },
    updateCost: async (projectId: string, total_monthly_cost: number) => {
        const response = await api.post(`/projects/${projectId}/cost`, { total_monthly_cost });
        return response.data;
    }
};

export const runnerService = {
    checkDrift: async (projectId: string, envVars?: Record<string, string>) => {
        const response = await api.post('/runner/drift-check', {
            project_id: projectId,
            env_vars: envVars
        });
        return response.data;
    },
    listFiles: async (containerId: string, path: string = '.') => {
        const response = await api.get(`/runner/files/${containerId}`, { params: { path } });
        return response.data;
    },
    getFileContent: async (containerId: string, path: string) => {
        const response = await api.get(`/runner/files/${containerId}/content`, { params: { path } });
        return response.data;
    },
    updateFileContent: async (containerId: string, path: string, content: string) => {
        const response = await api.post(`/runner/files/${containerId}/content`, { path, content });
        return response.data;
    },
    createDirectory: async (containerId: string, path: string) => {
        const response = await api.post(`/runner/files/${containerId}/directory`, { path });
        return response.data;
    },
    moveItem: async (containerId: string, oldPath: string, newPath: string) => {
        const response = await api.post(`/runner/files/${containerId}/move`, { old_path: oldPath, new_path: newPath });
        return response.data;
    },
    deleteItem: async (containerId: string, path: string) => {
        const response = await api.delete(`/runner/files/${containerId}/item`, { params: { path } });
        return response.data;
    }
};

export const contactService = {
    sendMessage: async (data: { first_name: string; last_name: string; email: string; message: string }) => {
        const response = await api.post('/contact/send', data);
        return response.data;
    }
};
