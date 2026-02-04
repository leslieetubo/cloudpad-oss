import React, { useState } from 'react';
import { type Node, type Edge } from 'reactflow';
import {
    Search,
    Box
} from 'lucide-react';


// New Components
import { ResourceCard } from '../properties/ResourceCard';
import { ConfigurationPanel } from '../properties/ConfigurationPanel';
import { LifecycleToolbar } from './LifecycleToolbar';
// import { useSecurity } from '../../context/SecurityContext'; 
import { type Project } from '../../services/api';

interface PropertiesPanelProps {
    selectedNode: Node | null;
    nodes: Node[];
    edges: Edge[];
    width: number;
    terraformCode: string;
    onTerraformCodeChange: (code: string) => void;
    onNodeSelect: (node: Node | null) => void;
    onUpdateNode: (nodeId: string, data: any) => void;
    onDeleteNode: (nodeId: string) => void;
    onReorderNodes: (nodes: Node[]) => void;
    project: Project | null;
    onAddLog: (type: 'success' | 'error' | 'info', title: string, message?: string) => void;
    
    
    containerId: string | null;
    
    onImport: (nodes: Node[], edges: Edge[]) => void;
}

export const PropertiesPanel: React.FC<PropertiesPanelProps> = ({
    selectedNode,
    nodes,
    edges,
    width,
    onNodeSelect,
    onUpdateNode,
    // onDeleteNode,
    // onReorderNodes,
    project,
    onAddLog,
    
    containerId,
    
    onImport
}) => {
    const [searchQuery, setSearchQuery] = useState('');

    // Filter nodes for list
    const filteredNodes = nodes.filter(node =>
        node.data.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
        node.data.type.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // FIX: Derive the live selected node from the nodes array to ensure we have the latest data
    // The selectedNode prop passes a snapshot that might be stale if it's a separate state in the parent
    const activeNode = selectedNode ? nodes.find(n => n.id === selectedNode.id) || selectedNode : null;

    return (
        <aside
            id="properties-panel"
            style={{ width: width ? `${width}px` : '320px' }}
            className="h-full bg-zinc-50 border-l border-zinc-200 flex flex-col relative"
        >
            {/* 1. If a node is selected, show ConfigurationPanel (Overlay/Replace) */}
            {activeNode ? (
                <ConfigurationPanel
                    node={activeNode}
                    nodes={nodes}
                    onUpdate={onUpdateNode}
                    onClose={() => onNodeSelect(null)}
                />
            ) : (
                /* 2. List View (Default) */
                <>
                    {/* Header */}
                    <div className="px-4 py-3 bg-white border-b border-zinc-200 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-zinc-700">
                            <Box size={18} className="text-zinc-500" />
                            <span className="font-semibold text-sm">Resources</span>
                        </div>
                        {/* Import/Lifecycle Actions */}
                        <div className="flex items-center gap-1">
                            <LifecycleToolbar
                                nodes={nodes}
                                edges={edges}
                                project={project}
                                onAddLog={onAddLog}
                                
                                
                                containerId={containerId}
                                onImport={onImport}
                            />
                        </div>
                    </div>

                    {/* Search */}
                    <div className="p-3 border-b border-zinc-200 bg-white/50 backdrop-blur-sm sticky top-0 z-10">
                        <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-zinc-400" />
                            <input
                                type="text"
                                placeholder="Filter resources..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-9 pr-4 py-2 bg-white border border-zinc-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all text-zinc-900 placeholder:text-zinc-400 shadow-sm"
                            />
                        </div>
                    </div>

                    {/* Resources List */}
                    <div className="flex-1 overflow-y-auto p-3 space-y-3">
                        {filteredNodes.length === 0 ? (
                            <div className="text-center py-12 text-zinc-400">
                                <Box className="w-10 h-10 mx-auto mb-3 opacity-20" />
                                <p className="text-sm">No resources found</p>
                            </div>
                        ) : (
                            filteredNodes.map((node) => (
                                <ResourceCard
                                    key={node.id}
                                    node={node}
                                    isSelected={false}
                                    onClick={() => onNodeSelect(node)}
                                />
                            ))
                        )}
                    </div>
                </>
            )}
        </aside>
    );
};
