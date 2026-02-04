import { memo, useState } from 'react';
import { Handle, Position, NodeResizer, type NodeProps, useReactFlow, type Node } from 'reactflow';
import { resourceSchemas } from '../../data/resourceSchemas';
// ResourceSchema removed

import { MapPin, Cloud, Layers } from 'lucide-react';

export const ContainerNode = memo(({ id, data, selected }: NodeProps) => {
    const schema = resourceSchemas[data.type];
    const color = schema?.color || '#64748b';


    const { setNodes } = useReactFlow();
    const [isEditing, setIsEditing] = useState(false);
    const [editValue, setEditValue] = useState('');

    // Determine header content based on node type
    const getHeaderContent = () => {
        if (data.type === 'aws-region') {
            return {
                icon: <MapPin size={14} />,
                label: data.label || 'US East (N. Virginia)',
                color: '#7c3aed', // Violet
                field: 'label'
            };
        }
        if (data.type === 'aws-vpc') {
            return {
                icon: <Cloud size={14} />,
                label: data.vpc_id || data.label || 'vpc-12345678',
                color: '#2563eb', // Blue
                field: 'vpc_id'
            };
        }
        if (data.type === 'aws-availability-zone') {
            return {
                icon: <Layers size={14} />,
                label: data.availability_zone || data.label || 'us-east-1a',
                color: '#db2777', // Pink
                field: 'availability_zone'
            };
        }
        return null;
    };

    const header = getHeaderContent();

    const startEditing = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (header) {
            setEditValue(header.label);
            setIsEditing(true);
        }
    };

    const handleSave = () => {
        setIsEditing(false);
        if (header && editValue && editValue !== header.label) {
            setNodes((nds: Node[]) =>
                nds.map((n: Node) => {
                    if (n.id === id) {
                        return {
                            ...n,
                            data: {
                                ...n.data,
                                label: editValue,
                                [header.field]: editValue // Also update the specific field (vpc_id, etc.)
                            },
                        };
                    }
                    return n;
                })
            );
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSave();
        } else if (e.key === 'Escape') {
            setIsEditing(false);
        }
    };

    return (
        <>
            <div style={{
                width: '100%',
                height: '100%',
                borderRadius: '8px',
                border: `2px dashed ${color}`,
                backgroundColor: `${color}05`, // 5% opacity
                padding: '10px',
                position: 'relative',
                transition: 'all 0.2s',
                zIndex: 1
            }}>
                {/* Header Badge */}
                {header && (
                    <div
                        onDoubleClick={startEditing}
                        style={{
                            position: 'absolute',
                            top: '8px',
                            left: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            padding: '4px 8px',
                            backgroundColor: 'white',
                            borderRadius: '4px',
                            border: `1px solid ${header.color}40`, // 25% opacity border
                            boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                            zIndex: 20,
                            cursor: 'text'
                        }}
                    >
                        <div style={{ color: header.color, display: 'flex' }}>
                            {header.icon}
                        </div>

                        {isEditing ? (
                            <input
                                autoFocus
                                value={editValue}
                                onChange={(e) => setEditValue(e.target.value)}
                                onBlur={handleSave}
                                onKeyDown={handleKeyDown}
                                style={{
                                    fontSize: '0.75rem',
                                    fontWeight: 600,
                                    color: '#1e293b',
                                    fontFamily: 'monospace',
                                    border: 'none',
                                    outline: 'none',
                                    background: 'transparent',
                                    minWidth: '60px',
                                    width: `${Math.max(editValue.length * 8, 60)}px`
                                }}
                            />
                        ) : (
                            <span style={{
                                fontSize: '0.75rem',
                                fontWeight: 600,
                                color: '#1e293b',
                                fontFamily: 'monospace'
                            }}>
                                {header.label}
                            </span>
                        )}
                    </div>
                )}

                <Handle
                    type="target"
                    position={Position.Left}
                    style={{
                        background: '#667eea',
                        width: '3px',
                        height: '16px',
                        border: 'none',
                        borderRadius: '2px',
                        left: '-2px', // Adjust position to be slightly outside
                        cursor: 'crosshair',
                        zIndex: 10
                    }}
                />
                <Handle
                    type="source"
                    position={Position.Right}
                    style={{
                        background: '#667eea',
                        width: '3px',
                        height: '16px',
                        border: 'none',
                        borderRadius: '2px',
                        right: '-2px', // Adjust position to be slightly outside
                        cursor: 'crosshair',
                        zIndex: 10
                    }}
                />
                <Handle
                    type="source"
                    position={Position.Bottom}
                    style={{
                        background: '#667eea',
                        width: '16px',
                        height: '3px',
                        border: 'none',
                        borderRadius: '2px',
                        bottom: '-2px', // Adjust position to be slightly outside
                        cursor: 'crosshair',
                        zIndex: 10
                    }}
                />
                <Handle
                    type="target"
                    position={Position.Top}
                    style={{
                        background: '#667eea',
                        width: '16px',
                        height: '3px',
                        border: 'none',
                        borderRadius: '2px',
                        top: '-2px', // Adjust position to be slightly outside
                        cursor: 'crosshair',
                        zIndex: 10
                    }}
                />
            </div>

            <NodeResizer
                minWidth={200}
                minHeight={150}
                isVisible={selected}
                lineStyle={{ border: `1px solid ${color}` }}
                handleStyle={{
                    width: 12,
                    height: 12,
                    borderRadius: 6,
                    zIndex: 100,
                    backgroundColor: color,
                    border: '2px solid white'
                }}
            />
        </>
    );
});
