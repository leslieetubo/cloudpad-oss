import React, { useState, useEffect } from 'react';

interface ResizerProps {
    direction: 'left' | 'right';
    onResize: (width: number) => void;
    onResizeStart?: () => void;
    onResizeEnd?: () => void;
}

export const Resizer: React.FC<ResizerProps> = ({ direction, onResize, onResizeStart, onResizeEnd }) => {
    const [isResizing, setIsResizing] = useState(false);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!isResizing) return;

            // Calculate new width based on mouse position
            // For left sidebar, width is just clientX
            // For right sidebar, width is window.innerWidth - clientX
            let newWidth = 0;
            if (direction === 'left') {
                newWidth = e.clientX;
            } else {
                newWidth = window.innerWidth - e.clientX;
            }

            onResize(newWidth);
        };

        const handleMouseUp = () => {
            if (isResizing) {
                setIsResizing(false);
                onResizeEnd?.();
                document.body.style.cursor = 'default';
                document.body.style.userSelect = 'auto';
            }
        };

        if (isResizing) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
        }

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isResizing, direction, onResize, onResizeEnd]);

    const handleMouseDown = () => {
        setIsResizing(true);
        onResizeStart?.();
        document.body.style.cursor = 'col-resize';
        document.body.style.userSelect = 'none';
    };

    return (
        <div
            onMouseDown={handleMouseDown}
            style={{
                width: '5px',
                cursor: 'col-resize',
                height: '100%',
                backgroundColor: isResizing ? 'var(--color-primary)' : 'transparent',
                borderLeft: direction === 'right' ? '1px solid var(--color-border)' : 'none',
                borderRight: direction === 'left' ? '1px solid var(--color-border)' : 'none',
                transition: 'background-color 0.2s',
                zIndex: 10,
                flexShrink: 0,
            }}
            className="resizer-hover"
        />
    );
};
