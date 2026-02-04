import { memo, useState, useCallback, useRef, useEffect } from 'react';
import { Handle, Position, type NodeProps, useReactFlow } from 'reactflow';

import { getIcon } from '../../utils/resourceIcons';

// Map string icon names to actual components (fallback)
export const ResourceNode = memo(({ id, data, selected }: NodeProps) => {
    const { setNodes } = useReactFlow();
    const [isEditing, setIsEditing] = useState(false);
    const [label, setLabel] = useState(data.label);
    const inputRef = useRef<HTMLInputElement>(null);



    // Sync local label with data label if it changes externally
    useEffect(() => {
        setLabel(data.label);
    }, [data.label]);

    useEffect(() => {
        if (isEditing && inputRef.current) {
            inputRef.current.focus();
            inputRef.current.select();
        }
    }, [isEditing]);

    const onLabelChange = useCallback((evt: React.ChangeEvent<HTMLInputElement>) => {
        setLabel(evt.target.value);
    }, []);

    const onLabelSubmit = useCallback(() => {
        setIsEditing(false);
        setNodes((nodes) =>
            nodes.map((node) => {
                if (node.id === id) {
                    return {
                        ...node,
                        data: {
                            ...node.data,
                            label: label,
                        },
                    };
                }
                return node;
            })
        );
    }, [id, label, setNodes]);

    const onKeyDown = useCallback((evt: React.KeyboardEvent) => {
        if (evt.key === 'Enter') {
            onLabelSubmit();
        }
    }, [onLabelSubmit]);

    return (
        <div style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: '48px', // Fix: Constrain width so handles stay on the icon
            // gap: '8px', // Removed gap to rely on absolute positioning or margin if needed, but flex gap is fine if label flows correctly.
            // Actually, keep gap but ensure label doesn't expand width.
        }}>


            {/* Left Handle */}
            <Handle
                type="target"
                position={Position.Left}
                id="left"
                style={{
                    background: '#667eea',
                    width: '3px',
                    height: '16px',
                    border: 'none',
                    borderRadius: '2px',
                    left: '0px',
                    top: '24px',
                    cursor: 'crosshair',
                    zIndex: 10,
                    opacity: selected ? 1 : 0,
                    transition: 'opacity 0.2s'
                }}
            />
            {/* Right Handle */}
            <Handle
                type="source"
                position={Position.Right}
                id="right"
                style={{
                    background: '#667eea',
                    width: '3px',
                    height: '16px',
                    border: 'none',
                    borderRadius: '2px',
                    right: '0px',
                    top: '24px',
                    cursor: 'crosshair',
                    zIndex: 10,
                    opacity: selected ? 1 : 0,
                    transition: 'opacity 0.2s'
                }}
            />
            {/* Top Handle */}
            <Handle
                type="target"
                position={Position.Top}
                id="top"
                style={{
                    background: '#667eea',
                    width: '16px',
                    height: '3px',
                    border: 'none',
                    borderRadius: '2px',
                    top: '0px',
                    left: '24px',
                    cursor: 'crosshair',
                    zIndex: 10,
                    opacity: selected ? 1 : 0,
                    transition: 'opacity 0.2s'
                }}
            />
            {/* Bottom Handle */}
            <Handle
                type="source"
                position={Position.Bottom}
                id="bottom"
                style={{
                    background: '#667eea',
                    width: '16px',
                    height: '3px',
                    border: 'none',
                    borderRadius: '2px',
                    bottom: '0px',
                    left: '24px',
                    cursor: 'crosshair',
                    zIndex: 10,
                    opacity: selected ? 1 : 0,
                    transition: 'opacity 0.2s'
                }}
            />

            {/* Icon Container - No Box, just the icon */}
            <div style={{
                width: '48px',
                height: '48px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                // Add a subtle glow or ring when selected instead of border
                border: 'none',
                borderRadius: '8px',
                // Using filter for glow
                filter: selected
                    ? 'drop-shadow(0 0 4px rgba(99, 102, 241, 0.5))'
                    : 'none',
                transition: 'filter 0.3s ease',
                // Optional: Reduce opacity of non-risky nodes in security mode
                opacity: 1
            }}>
                {getIcon(data.icon || data.type, 48)}
            </div>

            {/* Editable Label */}
            {isEditing ? (
                <input
                    ref={inputRef}
                    value={label}
                    onChange={onLabelChange}
                    onBlur={onLabelSubmit}
                    onKeyDown={onKeyDown}
                    className="nodrag" // Important: prevent dragging while editing
                    style={{
                        fontSize: '0.75rem',
                        fontWeight: 500,
                        textAlign: 'center',
                        border: '1px solid var(--color-primary)',
                        borderRadius: '4px',
                        padding: '2px 4px',
                        width: '120px',
                        outline: 'none',
                        background: 'white',
                        color: 'black'
                    }}
                />
            ) : (
                <span
                    onClick={() => setIsEditing(true)}
                    style={{
                        fontSize: '0.75rem',
                        fontWeight: 500,
                        color: 'var(--color-text)',
                        textAlign: 'center',
                        lineHeight: 1.2,
                        maxWidth: '120px',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        cursor: 'text',
                        padding: '2px 4px',
                        borderRadius: '4px',
                    }}
                    className="hover:bg-black/5 transition-colors"
                >
                    {data.label}
                </span>
            )}

            <Handle
                type="source"
                position={Position.Right}
                style={{
                    background: '#667eea',
                    width: '3px',
                    height: '16px',
                    border: 'none',
                    borderRadius: '2px',
                    right: '0px',
                    top: '24px', // Adjusted for icon center
                    cursor: 'crosshair',
                    zIndex: 10,
                    opacity: selected ? 1 : 0,
                    transition: 'opacity 0.2s'
                }}
            />
        </div>
    );
});
