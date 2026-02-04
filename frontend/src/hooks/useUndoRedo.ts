import { useState, useCallback } from 'react';
import type { Node, Edge } from 'reactflow';

interface HistoryState {
    nodes: Node[];
    edges: Edge[];
}

export const useUndoRedo = (initialNodes: Node[] = [], initialEdges: Edge[] = []) => {
    const [history, setHistory] = useState<HistoryState[]>([{ nodes: initialNodes, edges: initialEdges }]);
    const [currentIndex, setCurrentIndex] = useState(0);

    const takeSnapshot = useCallback((nodes: Node[], edges: Edge[]) => {
        // If we're not at the end of history, discard future states
        const newHistory = history.slice(0, currentIndex + 1);
        newHistory.push({ nodes, edges });

        // Limit history size if needed (e.g., 50 steps)
        if (newHistory.length > 50) {
            newHistory.shift();
        } else {
            setCurrentIndex(newHistory.length - 1);
        }

        setHistory(newHistory);
    }, [history, currentIndex]);

    const undo = useCallback(() => {
        if (currentIndex > 0) {
            setCurrentIndex(prev => prev - 1);
            return history[currentIndex - 1];
        }
        return null;
    }, [currentIndex, history]);

    const redo = useCallback(() => {
        if (currentIndex < history.length - 1) {
            setCurrentIndex(prev => prev + 1);
            return history[currentIndex + 1];
        }
        return null;
    }, [currentIndex, history]);

    const canUndo = currentIndex > 0;
    const canRedo = currentIndex < history.length - 1;

    return {
        takeSnapshot,
        undo,
        redo,
        canUndo,
        canRedo
    };
};
