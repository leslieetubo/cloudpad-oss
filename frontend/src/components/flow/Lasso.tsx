import { useEffect, useRef, useState } from 'react';
import { useReactFlow, useStore } from 'reactflow';

type LassoProps = {
    partial?: boolean;
};

export function Lasso({ partial = false }: LassoProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [isDrawing, setIsDrawing] = useState(false);
    const [points, setPoints] = useState<{ x: number; y: number }[]>([]);
    const { setNodes } = useReactFlow();

    const transform = useStore((state) => state.transform);
    const nodeInternals = useStore((state) => state.nodeInternals);

    // Update canvas size when container changes
    useEffect(() => {
        const updateCanvasSize = () => {
            const canvas = canvasRef.current;
            const container = containerRef.current;
            if (!canvas || !container) return;

            const rect = container.getBoundingClientRect();
            canvas.width = rect.width;
            canvas.height = rect.height;
        };

        updateCanvasSize();
        window.addEventListener('resize', updateCanvasSize);
        return () => window.removeEventListener('resize', updateCanvasSize);
    }, []);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw lasso path
        if (points.length > 1) {
            ctx.strokeStyle = '#3b82f6';
            ctx.lineWidth = 2;
            ctx.setLineDash([5, 5]);
            ctx.beginPath();
            ctx.moveTo(points[0].x, points[0].y);
            for (let i = 1; i < points.length; i++) {
                ctx.lineTo(points[i].x, points[i].y);
            }
            ctx.stroke();

            // Fill with semi-transparent color
            ctx.fillStyle = 'rgba(59, 130, 246, 0.1)';
            ctx.fill();
        }
    }, [points]);

    const handlePointerDown = (e: React.PointerEvent) => {
        const container = containerRef.current;
        if (!container) return;

        const rect = container.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        setIsDrawing(true);
        setPoints([{ x, y }]);
    };

    const handlePointerMove = (e: React.PointerEvent) => {
        if (!isDrawing) return;

        const container = containerRef.current;
        if (!container) return;

        const rect = container.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        setPoints((prev) => [...prev, { x, y }]);
    };

    const handlePointerUp = () => {
        if (!isDrawing || points.length < 3) {
            setIsDrawing(false);
            setPoints([]);
            return;
        }

        // Select nodes within lasso
        const selectedNodeIds = new Set<string>();

        nodeInternals.forEach((node) => {
            const nodeRect = {
                x: node.position.x * transform[2] + transform[0],
                y: node.position.y * transform[2] + transform[1],
                width: (node.width || 100) * transform[2],
                height: (node.height || 100) * transform[2],
            };

            if (partial) {
                // Partial selection: any part of node inside lasso
                if (isNodeIntersectingLasso(nodeRect, points)) {
                    selectedNodeIds.add(node.id);
                }
            } else {
                // Full selection: entire node must be inside lasso
                if (isNodeFullyInLasso(nodeRect, points)) {
                    selectedNodeIds.add(node.id);
                }
            }
        });

        // Update node selection
        setNodes((nodes) =>
            nodes.map((node) => ({
                ...node,
                selected: selectedNodeIds.has(node.id),
            }))
        );

        setIsDrawing(false);
        setPoints([]);
    };

    return (
        <div
            ref={containerRef}
            style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'all',
                cursor: 'crosshair',
                zIndex: 10,
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
        >
            <canvas
                ref={canvasRef}
                style={{
                    width: '100%',
                    height: '100%',
                }}
            />
        </div>
    );
}

// Check if any corner of the node is inside the lasso
function isNodeIntersectingLasso(
    rect: { x: number; y: number; width: number; height: number },
    lassoPoints: { x: number; y: number }[]
): boolean {
    const corners = [
        { x: rect.x, y: rect.y },
        { x: rect.x + rect.width, y: rect.y },
        { x: rect.x, y: rect.y + rect.height },
        { x: rect.x + rect.width, y: rect.y + rect.height },
    ];

    return corners.some((corner) => isPointInPolygon(corner, lassoPoints));
}

// Check if all corners of the node are inside the lasso
function isNodeFullyInLasso(
    rect: { x: number; y: number; width: number; height: number },
    lassoPoints: { x: number; y: number }[]
): boolean {
    const corners = [
        { x: rect.x, y: rect.y },
        { x: rect.x + rect.width, y: rect.y },
        { x: rect.x, y: rect.y + rect.height },
        { x: rect.x + rect.width, y: rect.y + rect.height },
    ];

    return corners.every((corner) => isPointInPolygon(corner, lassoPoints));
}

// Ray casting algorithm to check if point is inside polygon
function isPointInPolygon(
    point: { x: number; y: number },
    polygon: { x: number; y: number }[]
): boolean {
    let inside = false;
    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
        const xi = polygon[i].x;
        const yi = polygon[i].y;
        const xj = polygon[j].x;
        const yj = polygon[j].y;

        const intersect =
            yi > point.y !== yj > point.y &&
            point.x < ((xj - xi) * (point.y - yi)) / (yj - yi) + xi;

        if (intersect) inside = !inside;
    }
    return inside;
}
