import React, { useCallback, useRef } from 'react';
import ReactFlow, {
    addEdge,
    Controls,
    Background,
    type Connection,
    type Node,
    type Edge,
    type OnNodesChange,
    type OnEdgesChange,
    useReactFlow,
    BackgroundVariant,
    MiniMap,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { ResourceNode } from './ResourceNode';
import { ContainerNode } from './ContainerNode';
import { CanvasToolbar } from './CanvasToolbar';
import { NodeToolbar } from './NodeToolbar';
import { resourceSchemas } from '../../data/resourceSchemas';
import { awsServiceIcons } from '../../utils/awsServiceIcons';
// ResourceSchema removed
import { useUndoRedo } from '../../hooks/useUndoRedo';
import { CustomEdge } from './CustomEdge';
import { LambdaEdge } from './LambdaEdge';
import { AnimatedEdge } from './AnimatedEdge';
import { useTheme } from '../../context/ThemeContext';

import { ShapeNode } from './ShapeNode';

import { FloatingEdge } from './FloatingEdge';
import { FloatingConnectionLine } from './FloatingConnectionLine';
import { KeyboardShortcuts } from '../ui/KeyboardShortcuts';
import { KeyboardHints } from '../ui/KeyboardHints';

const nodeTypes = {
    resource: ResourceNode,
    container: ContainerNode,
    shape: ShapeNode,
};

const edgeTypes = {
    custom: CustomEdge,
    lambda: LambdaEdge,
    animated: AnimatedEdge,
    floating: FloatingEdge,
};

const defaultEdgeOptions = {
    type: 'floating',
    animated: false,
    style: { strokeWidth: 2, stroke: '#94a3b8' },
};


interface FlowCanvasProps {
    onNodeSelect: (node: Node | null) => void;
    nodes: Node[];
    edges: Edge[];
    setNodes: React.Dispatch<React.SetStateAction<Node[]>>;
    setEdges: React.Dispatch<React.SetStateAction<Edge[]>>;
    onNodesChange: OnNodesChange;
    onEdgesChange: OnEdgesChange;
    isMinimapVisible?: boolean;
    onToggleMinimap?: () => void;
    selectedNode?: Node | null;
    shouldZoomToNode?: boolean;
    onZoomComplete?: () => void;
    isVisible?: boolean;
}

export const FlowCanvas: React.FC<FlowCanvasProps> = ({
    onNodeSelect,
    nodes,
    edges,
    setNodes,
    setEdges,
    onNodesChange,
    onEdgesChange,
    isMinimapVisible = true,
    onToggleMinimap,
    selectedNode,
    shouldZoomToNode = false,
    onZoomComplete,
    isVisible = true
}) => {
    const reactFlowWrapper = useRef<HTMLDivElement>(null);
    const { screenToFlowPosition, zoomIn, zoomOut, fitView, getIntersectingNodes, deleteElements } = useReactFlow();
    const [selectedNodeForToolbar, setSelectedNodeForToolbar] = React.useState<Node | null>(null);
    const [isLassoActive, setIsLassoActive] = React.useState(false);
    const [showKeyboardHints, setShowKeyboardHints] = React.useState(false);

    // Check for read-only permissions
    // const self = useSelf();
    // Check if role is explicitly viewer, or if canWrite is false (fallback)
    const isReadOnly = false; // self ? (self.info.role === 'viewer' || !self.canWrite) : false;

    const { takeSnapshot, undo, redo, canUndo, canRedo } = useUndoRedo(nodes, edges);

    // Force resize update when becoming visible to prevent NaN errors
    React.useEffect(() => {
        if (isVisible && reactFlowWrapper.current) {
            // Small delay to ensure layout is computed after display:none removal
            const timer = setTimeout(() => {
                // Dispatch a window resize event to force ReactFlow to re-measure dimensions
                window.dispatchEvent(new Event('resize'));
                // Fit view to ensure content is visible
                fitView({ duration: 200 });
            }, 50);
            return () => clearTimeout(timer);
        }
    }, [isVisible, fitView]);


    // Zoom to selected node when it changes AND shouldZoomToNode is true
    React.useEffect(() => {
        if (selectedNode && shouldZoomToNode) {
            const node = nodes.find(n => n.id === selectedNode.id);
            if (node) {
                fitView({
                    nodes: [node],
                    duration: 300,
                    padding: 0.5,
                    maxZoom: 1.5
                });
                // Reset zoom flag
                if (onZoomComplete) {
                    onZoomComplete();
                }
            }
        } else if (selectedNode === null && nodes.length > 0) {
            // When deselecting (back button pressed), zoom out to show all nodes
            fitView({
                duration: 300,
                padding: 0.2
            });
        }
    }, [selectedNode, nodes, fitView, shouldZoomToNode, onZoomComplete]);

    // Edge Label Handling
    const onEdgeLabelChange = useCallback((id: string, label: string) => {
        if (isReadOnly) return;
        setEdges((eds) =>
            eds.map((e) => {
                if (e.id === id) {
                    return {
                        ...e,
                        data: { ...e.data, label },
                    };
                }
                return e;
            })
        );
    }, [setEdges, isReadOnly]);

    const onEdgeLabelBlur = useCallback((id: string) => {
        if (isReadOnly) return;
        setEdges((eds) =>
            eds.map((e) => {
                if (e.id === id) {
                    return {
                        ...e,
                        data: { ...e.data, isEditing: false },
                    };
                }
                return e;
            })
        );
    }, [setEdges, isReadOnly]);

    const onEdgeDoubleClick = useCallback((event: React.MouseEvent, edge: Edge) => {
        event.stopPropagation();
        if (isReadOnly) return;
        setEdges((eds) =>
            eds.map((e) => {
                if (e.id === edge.id) {
                    return {
                        ...e,
                        data: { ...e.data, isEditing: true },
                    };
                }
                return e;
            })
        );
    }, [setEdges, isReadOnly]);

    const onConnect = useCallback(
        (params: Connection) => {
            if (isReadOnly) return;
            setEdges((eds) => {
                const newEdge = {
                    ...params,
                    type: 'custom', // Default to custom
                    data: {
                        onLabelChange: onEdgeLabelChange,
                        onLabelBlur: onEdgeLabelBlur,
                        label: ''
                    }
                };
                const newEdges = addEdge(newEdge, eds);
                takeSnapshot(nodes, newEdges);
                return newEdges;
            });
        },
        [setEdges, nodes, takeSnapshot, onEdgeLabelChange, onEdgeLabelBlur, isReadOnly]
    );

    const handleUndo = useCallback(() => {
        if (isReadOnly) return;
        const previousState = undo();
        if (previousState) {
            setNodes(previousState.nodes);
            setEdges(previousState.edges);
        }
    }, [undo, setNodes, setEdges, isReadOnly]);

    const handleRedo = useCallback(() => {
        if (isReadOnly) return;
        const nextState = redo();
        if (nextState) {
            setNodes(nextState.nodes);
            setEdges(nextState.edges);
        }
    }, [redo, setNodes, setEdges, isReadOnly]);

    // Wrap onNodesChange to track history
    const handleNodesChange = useCallback((changes: any) => {
        if (isReadOnly) return;
        onNodesChange(changes);

        // Snapshot on specific changes that represent user actions we want to undo
        // 'dimensions' changes happen on resize or initial render, usually we don't want to snapshot every pixel change
        // 'position' changes happen during drag, we usually want to snapshot on drag stop (handled by onNodeDragStop)
        // 'remove' happens on deletion
        // 'add' happens on creation (handled by onDrop)

        const significantChange = changes.some((c: any) =>
            c.type === 'remove' ||
            c.type === 'select' // Snapshot on selection change might be too much, but good for testing
        );

        if (significantChange) {
            // We need to wait for the state to update before snapshotting? 
            // Actually, nodes state hasn't updated yet here. 
            // We should probably use a useEffect to track nodes changes if we want to be accurate,
            // or calculate the new state. 
            // For simplicity in this implementation, we'll just snapshot the *current* state before the change
            // as the "undo" point? No, we want to snapshot the *new* state.

            // Let's use a timeout to allow state to update, or better, just snapshot in onNodeDragStop for moves
            // and here for removals.
            setTimeout(() => {
                takeSnapshot(nodes, edges);
            }, 0);
        }
    }, [onNodesChange, nodes, edges, takeSnapshot, isReadOnly]);

    const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
        onNodeSelect(node);
        setSelectedNodeForToolbar(node);
    }, [onNodeSelect]);

    const onPaneClick = useCallback(() => {
        onNodeSelect(null);
        setSelectedNodeForToolbar(null);
    }, [onNodeSelect]);

    const onNodeContextMenu = useCallback(
        (event: React.MouseEvent) => {
            event.preventDefault();
        },
        []
    );

    const onEdgeContextMenu = useCallback(
        (event: React.MouseEvent) => {
            event.preventDefault();
        },
        []
    );

    const onNodeDragStop = useCallback(
        (_: React.MouseEvent, node: Node) => {
            if (isReadOnly) return;
            // Take snapshot on drag stop
            takeSnapshot(nodes, edges);

            // Only handle non-container nodes being dragged into containers
            if (node.type === 'container') return;

            const intersectingNodes = getIntersectingNodes(node).filter(
                (n) => n.type === 'container' && n.id !== node.id
            );

            const parent = intersectingNodes[intersectingNodes.length - 1];

            if (parent && node.parentNode !== parent.id) {
                // Moving into a parent
                const relativePosition = {
                    x: node.position.x - parent.position.x,
                    y: node.position.y - parent.position.y,
                };

                setNodes((nds) =>
                    nds.map((n) => {
                        if (n.id === node.id) {
                            return {
                                ...n,
                                parentNode: parent.id,
                                position: relativePosition,
                                extent: 'parent',
                            };
                        }
                        return n;
                    })
                );
            } else if (!parent && node.parentNode) {
                // Moving out of a parent
                // We need to calculate the absolute position
                // This is a bit tricky because node.position is currently relative
                // But onDragStop, the node.position might be updated by ReactFlow to be absolute if it was dragged out?
                // Actually, ReactFlow handles the visual dragging, but the data update needs to be correct.
                // If we drag out, we need to find the parent node to calculate absolute position.

                const parentNode = nodes.find(n => n.id === node.parentNode);

                if (parentNode) {
                    const absolutePosition = {
                        x: parentNode.position.x + node.position.x,
                        y: parentNode.position.y + node.position.y,
                    };

                    setNodes((nds) =>
                        nds.map((n) => {
                            if (n.id === node.id) {
                                return {
                                    ...n,
                                    parentNode: undefined,
                                    position: absolutePosition,
                                    extent: undefined,
                                };
                            }
                            return n;
                        })
                    );
                }
            }
        },
        [nodes, getIntersectingNodes, setNodes, isReadOnly]
    );

    const onDragOver = useCallback((event: React.DragEvent) => {
        event.preventDefault();
        if (isReadOnly) {
            event.dataTransfer.dropEffect = 'none';
            return;
        }
        event.dataTransfer.dropEffect = 'move';
        // @ts-ignore
        window.lastDragOver = Date.now();
    }, [isReadOnly]);

    const onDrop = useCallback(
        (event: React.DragEvent) => {
            event.preventDefault();
            if (isReadOnly) return;

            const type = event.dataTransfer.getData('application/reactflow');

            // check if the dropped element is valid
            if (typeof type === 'undefined' || !type) {
                return;
            }

            const reactFlowBounds = reactFlowWrapper.current?.getBoundingClientRect();

            let position = { x: 100, y: 100 };

            if (reactFlowBounds) {
                position = screenToFlowPosition({
                    x: event.clientX,
                    y: event.clientY,
                });
            }

            const schema = resourceSchemas[type];
            // Check for explicit shapes from Sidebar or legacy shape- prefix
            const shapeTypes = ['rect', 'circle', 'round', 'triangle', 'diamond', 'hexagon', 'star', 'arrow', 'database', 'image', 'text'];
            const isShape = type.startsWith('shape-') || shapeTypes.includes(type);

            let label = schema ? schema.label : (isShape ? type.charAt(0).toUpperCase() + type.slice(1) : (type.split('-').pop() || 'Resource'));
            if (type === 'rect') label = 'Rectangle';
            if (type === 'round') label = 'Rounded';

            const isContainer = schema?.isContainer || false;

            // Check for parent container
            // We create a temporary node to check intersection
            const tempNode = {
                id: 'temp',
                position,
                width: 50, // Approximate size
                height: 50
            };

            // @ts-ignore - getIntersectingNodes expects a Node object but we pass a partial one which works for intersection check
            const intersectingNodes = getIntersectingNodes(tempNode).filter(
                (n) => n.type === 'container'
            );
            const parent = intersectingNodes[intersectingNodes.length - 1];

            // Resolve Icon Key
            let iconKey: string | undefined = schema?.icon;

            // Attempt to resolve Parent Service Icon Key
            if (schema && schema.service) {
                const normalizedService = schema.service.toLowerCase().replace(/_/g, '-');
                const keysToTry = [`aws-${normalizedService}`, `amazon-${normalizedService}`, normalizedService];

                for (const key of keysToTry) {
                    if (awsServiceIcons[key]) {
                        iconKey = key; // Found specific service icon
                        break;
                    }
                }
            }

            // If schema icon is 'box', clear it so ResourceNode can fallback to type-based resolution or dynamic lookup
            if (iconKey === 'box') {
                iconKey = undefined;
            }

            let newNode: Node = {
                id: `node_${Date.now()}`,
                type: isShape ? 'shape' : (isContainer ? 'container' : 'resource'),
                position,
                data: {
                    label: label,
                    type: type,
                    icon: (iconKey || '') as string, // Force string type
                    // Shape specific data
                    shapeType: isShape ? type.replace('shape-', '') : undefined,
                    color: isShape ? '#ffffff' : undefined,
                },
                style: isContainer ? { width: 300, height: 200, zIndex: -1 } : (isShape ? { width: 100, height: 100 } : undefined),
            };

            if (parent && !isContainer) {
                newNode.parentNode = parent.id;
                newNode.extent = 'parent';
                newNode.position = {
                    x: position.x - parent.position.x,
                    y: position.y - parent.position.y
                };
            }

            setNodes((nds) => {
                const newNodes = nds.concat(newNode);
                takeSnapshot(newNodes, edges);
                return newNodes;
            });
        },
        [setNodes, getIntersectingNodes, edges, takeSnapshot, isReadOnly]
    );

    const handleToggleLasso = useCallback(() => {
        setIsLassoActive((prev) => !prev);
    }, []);

    const { theme } = useTheme();
    const isDark = theme === 'dark';

    return (
        <div
            id="canvas-area"
            style={{ width: '100%', height: '100%', position: 'relative' }}
            ref={reactFlowWrapper}
            onDragOver={onDragOver}
            onDrop={onDrop}
        >
            {/* ... KeyboardShortcuts ... */}
            <KeyboardShortcuts
                onUndo={canUndo ? handleUndo : undefined}
                onRedo={canRedo ? handleRedo : undefined}
                onDelete={() => {
                    if (selectedNodeForToolbar) {
                        deleteElements({ nodes: [selectedNodeForToolbar] });
                    }
                }}
                onZoomIn={() => zoomIn()}
                onZoomOut={() => zoomOut()}
                onFitView={() => fitView()}
                onEscape={() => {
                    onNodeSelect(null);
                    setSelectedNodeForToolbar(null);
                }}
                onShowHelp={() => setShowKeyboardHints(true)}
                disabled={isReadOnly}
            />

            {/* Keyboard Hints Modal */}
            <KeyboardHints
                isOpen={showKeyboardHints}
                onClose={() => setShowKeyboardHints(false)}
            />

            <CanvasToolbar
                onZoomIn={() => zoomIn()}
                onZoomOut={() => zoomOut()}
                onFitView={() => fitView()}
                onUndo={canUndo ? handleUndo : undefined}
                onRedo={canRedo ? handleRedo : undefined}
                onToggleMinimap={onToggleMinimap}
                isMinimapVisible={isMinimapVisible}
                onToggleLasso={handleToggleLasso}
                isLassoActive={isLassoActive}
                isReadOnly={isReadOnly}
            />
            {isVisible && (
                <ReactFlow
                    nodes={nodes.map(node => {
                        // Sanitize nodes: if parentNode exists but parent is not found, remove parentNode
                        let sanitizedNode = { ...node };

                        if (node.parentNode && !nodes.find(n => n.id === node.parentNode)) {
                            sanitizedNode.parentNode = undefined;
                            sanitizedNode.extent = undefined;
                        }

                        // Ensure position is valid to prevent NaN errors
                        if (typeof node.position?.x !== 'number' || isNaN(node.position.x)) {
                            sanitizedNode.position = { ...node.position, x: 0 };
                        }
                        if (typeof node.position?.y !== 'number' || isNaN(node.position.y)) {
                            sanitizedNode.position = { ...sanitizedNode.position, y: 0 };
                        }

                        return sanitizedNode;
                    })}
                    edges={edges}
                    onNodesChange={handleNodesChange}
                    onEdgesChange={onEdgesChange}
                    onConnect={onConnect}
                    nodeTypes={nodeTypes}
                    edgeTypes={edgeTypes}
                    defaultEdgeOptions={defaultEdgeOptions}
                    onNodeClick={onNodeClick}
                    onPaneClick={onPaneClick}
                    onNodeDragStop={onNodeDragStop}
                    onNodeContextMenu={onNodeContextMenu}
                    onEdgeContextMenu={onEdgeContextMenu}
                    onEdgeDoubleClick={onEdgeDoubleClick}
                    panOnDrag={!isLassoActive}
                    panOnScroll={true}
                    selectionOnDrag={true}
                    nodesDraggable={!isReadOnly}
                    nodesConnectable={!isReadOnly}
                    elementsSelectable={true}
                    connectionLineComponent={FloatingConnectionLine}
                    fitView
                    minZoom={0}
                    style={{
                        backgroundColor: isDark ? '#09090b' : '#ffffff',
                        color: isDark ? '#fff' : '#000',
                    }}
                >
                    <Background
                        variant={BackgroundVariant.Dots}
                        gap={20}
                        size={2}
                        color={isDark ? '#27272a' : '#dfdfdfff'}
                    />
                    <Controls style={{ display: 'none' }} /> {/* Hide default controls as we have custom toolbar */}

                    {/* Node Toolbar for selected node */}
                    {selectedNodeForToolbar && (
                        <NodeToolbar
                            nodeId={selectedNodeForToolbar.id}
                            node={selectedNodeForToolbar}
                            isVisible={true}
                            onDelete={() => {
                                deleteElements({ nodes: [selectedNodeForToolbar] });
                                setSelectedNodeForToolbar(null);
                            }}
                            onDuplicate={() => {
                                // Duplicate logic can be added here
                                console.log('Duplicate node:', selectedNodeForToolbar.id);
                            }}
                        />
                    )}
                    {isMinimapVisible && (
                        <MiniMap
                            nodeStrokeColor={isDark ? '#52525b' : '#e2e8f0'}
                            nodeColor={isDark ? '#18181b' : '#fff'}
                            maskColor={isDark ? 'rgba(24, 24, 27, 0.6)' : 'rgba(248, 250, 252, 0.6)'}
                            style={{
                                backgroundColor: isDark ? '#18181b' : '#fff',
                                border: `1px solid ${isDark ? '#27272a' : '#e2e8f0'}`,
                                borderRadius: '8px',
                                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                                bottom: 20,
                                right: 20,
                                width: 200,
                                height: 150
                            }}
                        />
                    )}
                </ReactFlow>
            )}
        </div>
    );
};
