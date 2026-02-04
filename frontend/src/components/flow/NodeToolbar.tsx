import React, { useState } from 'react';
import { NodeToolbar as ReactFlowNodeToolbar, Position, type Node, useReactFlow } from 'reactflow';
import {
    Copy,
    Trash2,
    Code,
} from 'lucide-react';
import { NodeCodeSpy } from './NodeCodeSpy';

interface NodeToolbarProps {
    nodeId: string;
    node?: Node; // Pass the full node object
    isVisible?: boolean;
    onDelete?: () => void;
    onDuplicate?: () => void;
    onLock?: () => void;
    onAddComment?: () => void; // Kept for backward compatibility or other uses, but we'll use internal state
}

export const NodeToolbar: React.FC<NodeToolbarProps> = ({
    nodeId,
    node,
    isVisible = true,
    onDelete,
    onDuplicate,
}) => {
    const [showSpy, setShowSpy] = useState(false);
    const [showColorPicker, setShowColorPicker] = useState(false);
    const { setNodes } = useReactFlow();

    const isShapeNode = node?.type === 'shape';

    const colors = [
        '#ffffff', '#f8fafc', '#f1f5f9', '#e2e8f0', // Grays
        '#fee2e2', '#fecaca', '#fca5a5', '#f87171', // Reds
        '#ffedd5', '#fed7aa', '#fdba74', '#fb923c', // Oranges
        '#fef9c3', '#fde047', '#facc15', '#eab308', // Yellows
        '#dcfce7', '#bbf7d0', '#86efac', '#4ade80', // Greens
        '#dbeafe', '#bfdbfe', '#93c5fd', '#60a5fa', // Blues
        '#f3e8ff', '#e9d5ff', '#d8b4fe', '#c084fc', // Purples
        '#fae8ff', '#f5d0fe', '#f0abfc', '#e879f9', // Pinks
    ];

    const handleColorChange = (color: string) => {
        if (node) {
            setNodes((nodes) =>
                nodes.map((n) => {
                    if (n.id === node.id) {
                        return {
                            ...n,
                            data: { ...n.data, color },
                        };
                    }
                    return n;
                })
            );
            setShowColorPicker(false);
        }
    };

    const toolbarButtons = [
        ...(isShapeNode ? [{
            icon: <div style={{ width: 16, height: 16, borderRadius: 4, backgroundColor: node?.data.color || '#fff', border: '1px solid #ccc' }} />,
            label: 'Color',
            onClick: () => setShowColorPicker(!showColorPicker),
            active: showColorPicker
        }] : []),
        {
            icon: <Code size={16} />,
            label: 'Spy Code',
            onClick: () => setShowSpy(!showSpy),
            active: showSpy
        },

        { icon: <Copy size={16} />, label: 'Duplicate', onClick: onDuplicate },
        { icon: <Trash2 size={16} />, label: 'Delete', onClick: onDelete, danger: true }
    ];

    return (
        <ReactFlowNodeToolbar
            nodeId={nodeId}
            isVisible={isVisible}
            position={Position.Top}
            offset={10}
        >
            <div style={{ position: 'relative' }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    backgroundColor: 'white',
                    borderRadius: '8px',
                    padding: '6px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                    border: '1px solid #e2e8f0'
                }}>
                    {toolbarButtons.map((button, index) => (
                        <React.Fragment key={index}>
                            <button
                                onClick={button.onClick}
                                title={button.label}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    width: '32px',
                                    height: '32px',
                                    border: 'none',
                                    backgroundColor: button.active ? '#e2e8f0' : 'transparent',
                                    borderRadius: '4px',
                                    cursor: 'pointer',
                                    color: button.danger ? '#ef4444' : (button.active ? '#0f172a' : '#64748b'),
                                    transition: 'all 0.15s ease'
                                }}
                                onMouseEnter={(e) => {
                                    if (!button.active) {
                                        e.currentTarget.style.backgroundColor = button.danger ? '#fee2e2' : '#f1f5f9';
                                    }
                                }}
                                onMouseLeave={(e) => {
                                    if (!button.active) {
                                        e.currentTarget.style.backgroundColor = button.active ? '#e2e8f0' : 'transparent';
                                    }
                                }}
                            >
                                {button.icon}
                            </button>
                            {index < toolbarButtons.length - 1 && (
                                <div style={{
                                    width: '1px',
                                    height: '20px',
                                    backgroundColor: '#e2e8f0'
                                }} />
                            )}
                        </React.Fragment>
                    ))}
                </div>

                {/* Color Picker Popover */}
                {showColorPicker && (
                    <div style={{
                        position: 'absolute',
                        top: '100%',
                        left: 0,
                        marginTop: '8px',
                        backgroundColor: 'white',
                        padding: '8px',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                        border: '1px solid #e2e8f0',
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4, 1fr)',
                        gap: '4px',
                        zIndex: 50,
                        width: '140px'
                    }}>
                        {colors.map((color) => (
                            <button
                                key={color}
                                onClick={() => handleColorChange(color)}
                                style={{
                                    width: '24px',
                                    height: '24px',
                                    borderRadius: '4px',
                                    backgroundColor: color,
                                    border: '1px solid #e2e8f0',
                                    cursor: 'pointer',
                                }}
                                title={color}
                            />
                        ))}
                    </div>
                )}



                {/* Spy Popover */}
                {showSpy && node && (
                    <NodeCodeSpy node={node} onClose={() => setShowSpy(false)} />
                )}
            </div>
        </ReactFlowNodeToolbar>
    );
};
