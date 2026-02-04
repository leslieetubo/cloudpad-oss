import { memo, useState, useCallback, useRef, useEffect } from 'react';
import { Handle, Position, type NodeProps, useReactFlow, NodeResizer } from 'reactflow';

export const ShapeNode = memo(({ id, data, selected }: NodeProps) => {
    const { setNodes } = useReactFlow();
    const [isEditing, setIsEditing] = useState(false);
    const [label, setLabel] = useState(data.label || 'Text');
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    // Sync local label with data label if it changes externally
    useEffect(() => {
        setLabel(data.label || 'Text');
    }, [data.label]);

    useEffect(() => {
        if (isEditing && textareaRef.current) {
            textareaRef.current.focus();
            textareaRef.current.select();
        }
    }, [isEditing]);

    const onLabelChange = useCallback((evt: React.ChangeEvent<HTMLTextAreaElement>) => {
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
        if (evt.key === 'Enter' && !evt.shiftKey) {
            evt.preventDefault();
            onLabelSubmit();
        }
    }, [onLabelSubmit]);

    const renderHandles = useCallback(() => (
        <>
            <Handle type="target" position={Position.Top} style={{ opacity: 0 }} />
            <Handle type="target" position={Position.Left} style={{ opacity: 0 }} />
            <Handle type="target" position={Position.Right} style={{ opacity: 0 }} />
            <Handle type="target" position={Position.Bottom} style={{ opacity: 0 }} />

            <Handle type="source" position={Position.Top} style={{ opacity: 0 }} />
            <Handle type="source" position={Position.Left} style={{ opacity: 0 }} />
            <Handle type="source" position={Position.Right} style={{ opacity: 0 }} />
            <Handle type="source" position={Position.Bottom} style={{ opacity: 0 }} />
        </>
    ), []);

    const renderEditor = useCallback(() => (
        isEditing ? (
            <textarea
                ref={textareaRef}
                value={label}
                onChange={onLabelChange}
                onBlur={onLabelSubmit}
                onKeyDown={onKeyDown}
                className="nodrag"
                style={{
                    width: '90%',
                    height: '90%',
                    resize: 'none',
                    border: 'none',
                    background: 'transparent',
                    textAlign: 'center',
                    outline: 'none',
                    fontFamily: 'inherit',
                    fontSize: '14px',
                    color: '#000',
                }}
            />
        ) : (
            <div
                onDoubleClick={() => setIsEditing(true)}
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '10px',
                    textAlign: 'center',
                    wordBreak: 'break-word',
                    cursor: 'text',
                    fontSize: '14px',
                    color: '#000',
                }}
            >
                {label}
            </div>
        )
    ), [isEditing, label, onLabelChange, onLabelSubmit, onKeyDown]);

    const getShapeStyle = (): React.CSSProperties => {
        const baseStyle: React.CSSProperties = {
            width: '100%',
            height: '100%',
            backgroundColor: data.color || '#ffffff',
            border: '2px solid #000',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: selected ? '0 0 0 2px #3b82f6' : 'none',
            transition: 'all 0.2s ease',
            overflow: 'hidden',
        };

        switch (data.shapeType) {
            case 'circle':
                return { ...baseStyle, borderRadius: '50%' };
            case 'rounded':
                return { ...baseStyle, borderRadius: '10px' };
            case 'cylinder':
                return { ...baseStyle, borderRadius: '100% / 20%', border: '2px solid #000' };
            default: // rectangle
                return baseStyle;
        }
    };

    const isComplexShape = ['triangle', 'diamond', 'hexagon', 'star', 'arrow'].includes(data.shapeType);

    if (isComplexShape) {
        return (
            <>
                <NodeResizer
                    minWidth={50}
                    minHeight={50}
                    isVisible={selected}
                    lineStyle={{ border: '1px solid #3b82f6' }}
                    handleStyle={{ width: 8, height: 8, borderRadius: 4 }}
                />
                <div style={{ width: '100%', height: '100%', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <ShapeSVG type={data.shapeType} color={data.color || '#ffffff'} />

                    <div style={{ zIndex: 1, position: 'relative', maxWidth: '80%', maxHeight: '80%', overflow: 'hidden' }}>
                        {renderEditor()}
                    </div>

                    {renderHandles()}
                </div>
            </>
        );
    }

    return (
        <>
            <NodeResizer
                minWidth={50}
                minHeight={50}
                isVisible={selected}
                lineStyle={{ border: '1px solid #3b82f6' }}
                handleStyle={{ width: 8, height: 8, borderRadius: 4 }}
            />

            <div style={getShapeStyle()}>
                {renderHandles()}
                {renderEditor()}
            </div>
        </>
    );
});

// Helper for SVG Shapes
const ShapeSVG = ({ type, color }: { type: string, color: string }) => {
    let points = '';
    switch (type) {
        case 'triangle': points = '50,0 100,100 0,100'; break;
        case 'diamond': points = '50,0 100,50 50,100 0,50'; break;
        case 'hexagon': points = '25,0 75,0 100,50 75,100 25,100 0,50'; break;
        case 'star': points = '50,0 61,35 98,35 68,57 79,91 50,70 21,91 32,57 2,35 39,35'; break;
        case 'arrow': points = '0,20 60,20 60,0 100,50 60,100 60,80 0,80'; break;
        default: return null;
    }

    return (
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: 'absolute', top: 0, left: 0 }}>
            <polygon points={points} fill={color} stroke="#000" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
    );
};
