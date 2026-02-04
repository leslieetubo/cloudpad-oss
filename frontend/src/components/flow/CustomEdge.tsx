import React from 'react';
import {
    BaseEdge,
    EdgeLabelRenderer,
    getSmoothStepPath,
    type EdgeProps
} from 'reactflow';

export const CustomEdge: React.FC<EdgeProps> = ({
    id,
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
    style = {},
    markerEnd,
    data,
}) => {
    const [edgePath, labelX, labelY] = getSmoothStepPath({
        sourceX,
        sourceY,
        sourcePosition,
        targetX,
        targetY,
        targetPosition,
    });

    const isEditing = data?.isEditing || false;
    const label = data?.label || '';

    const handleLabelChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (data?.onLabelChange) {
            data.onLabelChange(id, e.target.value);
        }
    };

    const handleBlur = () => {
        if (data?.onLabelBlur) {
            data.onLabelBlur(id);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleBlur();
        }
    };

    return (
        <>
            <BaseEdge
                path={edgePath}
                markerEnd={markerEnd}
                style={{
                    ...style,
                    strokeWidth: 2,
                    stroke: '#94a3b8',
                }}
            />
            <EdgeLabelRenderer>
                <div
                    style={{
                        position: 'absolute',
                        transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
                        pointerEvents: 'all',
                        zIndex: 10,
                    }}
                    className="nodrag nopan"
                >
                    {isEditing ? (
                        <input
                            type="text"
                            value={label}
                            onChange={handleLabelChange}
                            onBlur={handleBlur}
                            onKeyDown={handleKeyDown}
                            autoFocus
                            style={{
                                padding: '4px 8px',
                                fontSize: '13px',
                                border: '1px solid #09090b',
                                borderRadius: '4px',
                                outline: 'none',
                                backgroundColor: 'white',
                                minWidth: '60px',
                                textAlign: 'center',
                                fontWeight: 500,
                                color: '#09090b'
                            }}
                        />
                    ) : (
                        label && (
                            <div
                                style={{
                                    padding: '4px 8px',
                                    fontSize: '13px',
                                    fontWeight: 500,
                                    color: '#71717a',
                                    backgroundColor: 'white',
                                    borderRadius: '4px',
                                    cursor: 'pointer',
                                    whiteSpace: 'nowrap',
                                    userSelect: 'none',
                                    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
                                }}
                            >
                                {label}
                            </div>
                        )
                    )}
                </div>
            </EdgeLabelRenderer>
        </>
    );
};
