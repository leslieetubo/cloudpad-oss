import React, { useMemo } from 'react';
import type { Node } from 'reactflow';
import { getIcon } from '../../utils/resourceIcons';
import { Box, LayoutGrid, ArrowUpRight } from 'lucide-react';
import { Tooltip } from './Tooltip';

interface ReferenceInputProps {
    value: string | string[];
    nodes: Node[];
    onNavigate?: (nodeId: string) => void;
    label?: string;
    description?: string;
}

export const ReferenceInput: React.FC<ReferenceInputProps> = ({
    value,
    nodes,
    onNavigate,
    label,
    description
}) => {
    // Normalize value to array
    const selectedIds = Array.isArray(value) ? value : (value ? [value] : []);

    const resolvedRefs = useMemo(() => {
        return selectedIds.map(id => {
            const node = nodes.find(n => n.id === id);
            return {
                id,
                name: node?.data?.label || node?.id || id,
                type: node?.data?.resourceType || 'Unknown',
                icon: node ? getIcon(node.data.resourceType || 'box') : null
            };
        });
    }, [selectedIds, nodes]);

    return (
        <div className="flex flex-col gap-1.5 w-full">
            {label && (
                <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-zinc-700">{label}</label>
                    {description && (
                        <Tooltip content={description} />
                    )}
                </div>
            )}

            <div className="w-full bg-zinc-50 border border-zinc-200 rounded-md p-2 min-h-[40px] flex items-center flex-wrap gap-2">
                <div className="p-1.5 bg-white border border-zinc-200 rounded text-zinc-400">
                    <LayoutGrid size={14} />
                </div>

                {/* Render Chips */}
                {resolvedRefs.length === 0 ? (
                    <span className="text-xs text-zinc-400 italic flex-1">
                        No reference selected
                    </span>
                ) : (
                    resolvedRefs.map(ref => (
                        <div
                            key={ref.id}
                            onClick={() => onNavigate?.(ref.id)}
                            className="flex items-center gap-2 pl-1.5 pr-2 py-1 bg-white border border-zinc-200 rounded-md shadow-sm cursor-pointer hover:border-primary/30 transition-colors group"
                        >
                            {/* Icon */}
                            <div className="w-4 h-4 flex items-center justify-center text-zinc-500">
                                {/* If icon is a component, clone it */}
                                {React.isValidElement(ref.icon) ? React.cloneElement(ref.icon as any, { size: 12 }) : <Box size={12} />}
                            </div>

                            <span className="text-xs font-medium text-zinc-700">{ref.name}</span>

                            <span className="text-[10px] text-zinc-400 font-mono bg-zinc-50 px-1 rounded ml-1">
                                {ref.id.slice(0, 4)}...
                            </span>

                            <ArrowUpRight size={10} className="text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                    ))
                )}

                {/* We could add a + button here to open a picker */}
            </div>
        </div>
    );
};
