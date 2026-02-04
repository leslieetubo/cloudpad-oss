import type { Node, Edge } from 'reactflow';

export interface ProjectState {
    version: string;
    timestamp: number;
    nodes: Node[];
    edges: Edge[];
    metadata?: {
        name: string;
        description?: string;
    };
}

export const exportProject = (nodes: Node[], edges: Edge[], metadata?: ProjectState['metadata']): string => {
    const projectState: ProjectState = {
        version: '1.0.0',
        timestamp: Date.now(),
        nodes,
        edges,
        metadata
    };
    return JSON.stringify(projectState, null, 2);
};

export const importProject = (jsonString: string): { nodes: Node[]; edges: Edge[] } => {
    try {
        const projectState = JSON.parse(jsonString) as ProjectState;

        // Basic validation
        if (!Array.isArray(projectState.nodes) || !Array.isArray(projectState.edges)) {
            throw new Error('Invalid project file format');
        }

        return {
            nodes: projectState.nodes,
            edges: projectState.edges
        };
    } catch (error) {
        console.error('Failed to import project:', error);
        throw new Error('Failed to parse project file');
    }
};
