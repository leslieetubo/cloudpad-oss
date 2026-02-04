import React from 'react';
import { BaseEdge, EdgeLabelRenderer, getSmoothStepPath, type EdgeProps } from 'reactflow';
import { Package } from 'lucide-react';

export const AnimatedEdge: React.FC<EdgeProps> = ({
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
                    stroke: '#10b981',
                    animation: 'dashdraw 0.5s linear infinite',
                    strokeDasharray: '5, 5',
                }}
            />
            {/* Animated circle along path */}
            <circle r="4" fill="#10b981">
                <animateMotion dur="2s" repeatCount="indefinite" path={edgePath} />
            </circle>
            <EdgeLabelRenderer>
                {/* Package icon badge */}
                <div
                    style={{
                        position: 'absolute',
                        transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
                        pointerEvents: 'all',
                        zIndex: 10,
                    }}
                    className="nodrag nopan"
                >
                    <div
                        style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            backgroundColor: 'white',
                            border: '2px solid #10b981',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                        }}
                    >
                        <Package size={18} color="#10b981" />
                    </div>
                </div>
                {/* Label input/display */}
                <div
                    style={{
                        position: 'absolute',
                        transform: `translate(-50%, 10px) translate(${labelX}px,${labelY}px)`,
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
