import { Position, type Node } from 'reactflow';

// Get the intersection point between the center of the node and the target position
function getNodeIntersection(intersectionNode: Node, targetNode: Node) {
    // https://math.stackexchange.com/questions/1724792/an-algorithm-for-finding-the-intersection-point-between-a-center-of-vision-and-a
    const {
        width: intersectionNodeWidth,
        height: intersectionNodeHeight,
    } = intersectionNode;
    const intersectionNodePosition = intersectionNode.positionAbsolute || intersectionNode.position;
    const targetPosition = targetNode.positionAbsolute || targetNode.position;

    // If dimensions are missing, use a default size (e.g., standard node size)
    // This prevents the edge from snapping to the top-left corner (0,0)
    const fallbackWidth = 150;
    const fallbackHeight = 50;

    const w = (intersectionNodeWidth || fallbackWidth) / 2;
    const h = (intersectionNodeHeight || fallbackHeight) / 2;

    const x2 = intersectionNodePosition.x + w;
    const y2 = intersectionNodePosition.y + h;
    const x1 = targetPosition.x + (targetNode.width ?? 0) / 2;
    const y1 = targetPosition.y + (targetNode.height ?? 0) / 2;

    const xx1 = (x1 - x2) / (2 * w) - (y1 - y2) / (2 * h);
    const yy1 = (x1 - x2) / (2 * w) + (y1 - y2) / (2 * h);
    const a = 1 / (Math.abs(xx1) + Math.abs(yy1));
    const xx3 = a * xx1;
    const yy3 = a * yy1;
    const x = w * (xx3 + yy3) + x2;
    const y = h * (-xx3 + yy3) + y2;

    return { x, y };
}

// Get the position of the handle based on the intersection point
function getEdgePosition(node: Node, intersectionPoint: { x: number; y: number }) {
    const n = { ...node.positionAbsolute || node.position, ...node };
    const nx = Math.round(n.x);
    const ny = Math.round(n.y);
    const px = Math.round(intersectionPoint.x);
    const py = Math.round(intersectionPoint.y);
    const width = n.width || 150;
    const height = n.height || 50;

    if (px <= nx + 1) {
        return Position.Left;
    }
    if (px >= nx + width - 1) {
        return Position.Right;
    }
    if (py <= ny + 1) {
        return Position.Top;
    }
    if (py >= ny + height - 1) {
        return Position.Bottom;
    }

    return Position.Top;
}

// Returns the parameters (sx, sy, tx, ty, sourcePos, targetPos) for the edge
export function getEdgeParams(source: Node, target: Node) {
    const sourceIntersectionPoint = getNodeIntersection(source, target);
    const targetIntersectionPoint = getNodeIntersection(target, source);

    const sourcePos = getEdgePosition(source, sourceIntersectionPoint);
    const targetPos = getEdgePosition(target, targetIntersectionPoint);

    return {
        sx: sourceIntersectionPoint.x,
        sy: sourceIntersectionPoint.y,
        tx: targetIntersectionPoint.x,
        ty: targetIntersectionPoint.y,
        sourcePos,
        targetPos,
    };
}
