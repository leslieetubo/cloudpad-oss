import React from 'react';
import {
    BaseEdge,
    EdgeLabelRenderer,
    getSmoothStepPath,
    type EdgeProps
} from 'reactflow';

export const LambdaEdge: React.FC<EdgeProps> = ({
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
                    stroke: '#ed8936', // AWS Lambda Orange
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
                                border: '2px solid #ed8936',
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
                        <div
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: '4px'
                            }}
                        >
                            <div
                                style={{
                                    width: '24px',
                                    height: '24px',
                                    borderRadius: '50%',
                                    backgroundColor: 'white',
                                    border: '2px solid #ed8936',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: '#ed8936',
                                    fontWeight: 'bold',
                                    fontSize: '16px',
                                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                                }}
                            >
                                λ
                            </div>
                            {label && (
                                <div
                                    style={{
                                        padding: '2px 6px',
                                        fontSize: '11px',
                                        fontWeight: 500,
                                        color: '#ed8936',
                                        backgroundColor: 'white',
                                        borderRadius: '4px',
                                        border: '1px solid #ed8936',
                                        whiteSpace: 'nowrap'
                                    }}
                                >
                                    {label}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </EdgeLabelRenderer>
        </>
    );
};
