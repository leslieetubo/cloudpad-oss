import { useNodesState, useEdgesState } from 'reactflow';

/**
 * Custom hook replaced for Open Source version (Local State)
 */
export function useCollaborativeFlow() {
    const [nodes, setNodes, onNodesChange] = useNodesState([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);

    return {
        nodes,
        edges,
        updateNodes: setNodes,
        updateEdges: setEdges,
        onNodesChange,
        onEdgesChange
    };
}
