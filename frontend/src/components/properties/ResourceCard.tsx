import React from 'react';
import { type Node } from 'reactflow';
import { MoreHorizontal, Info } from 'lucide-react';
import { getIcon } from '../../utils/resourceIcons';

interface ResourceCardProps {
    node: Node;
    isSelected: boolean;
    onClick: () => void;
}

export const ResourceCard: React.FC<ResourceCardProps> = ({ node, isSelected, onClick }) => {
    // Helper to extract displayable properties
    const getDisplayProps = () => {
        const props: { label: string; value: string; isRef?: boolean }[] = [];
        const data = node.data;

        // Dynamic property extraction based on common patterns
        const keys = Object.keys(data);

        // Priority fields map (Label -> Key)
        const priorityFields = [
            { label: 'Handler', key: 'handler' },
            { label: 'Runtime', key: 'runtime' },
            { label: 'Bucket', key: 'bucket' },
            { label: 'Engine', key: 'engine' },
            { label: 'Role', key: 'role' }, // Often a Ref
            { label: 'VPC', key: 'vpc_id' },
        ];

        priorityFields.forEach(({ label, key }) => {
            if (data[key]) {
                const isRef = String(data[key]).includes('${') || key === 'role' || key.endsWith('_id');
                // Clean up ref display if needed, or just show raw for now
                let val = String(data[key]);
                if (val.startsWith('${') && val.endsWith('}')) {
                    // Extract middle part: ${aws_s3_bucket.foo.id} -> aws_s3_bucket.foo.id
                    val = val.slice(2, -1);
                    // Simplify: aws_s3_bucket.foo.id -> foo.id
                    const parts = val.split('.');
                    if (parts.length >= 2) val = parts[1] + '.' + parts[parts.length - 1];
                }

                props.push({ label, value: val, isRef });
            }
        });

        // Fill with generic if empty
        if (props.length === 0) {
            const genericKeys = keys.filter(k =>
                !['label', 'type', 'icon', 'id', 'depends_on', 'extra_config'].includes(k) &&
                typeof data[k] === 'string'
            ).slice(0, 3);

            genericKeys.forEach(k => {
                props.push({ label: k.charAt(0).toUpperCase() + k.slice(1), value: String(data[k]) });
            });
        }

        return props.slice(0, 4); // Max 4 items
    };

    const displayProps = getDisplayProps();

    return (
        <div
            onClick={onClick}
            className={`
                group bg-white rounded-lg border transition-all duration-200 cursor-pointer overflow-hidden
                ${isSelected
                    ? 'border-blue-500 shadow-md ring-1 ring-blue-500/20'
                    : 'border-zinc-200 hover:border-zinc-300 hover:shadow-sm'
                }
            `}
        >
            {/* Header */}
            <div className="flex items-center justify-between px-3 py-2.5 bg-gradient-to-b from-white to-zinc-50 border-b border-zinc-100">
                <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-md bg-white border border-zinc-200 flex items-center justify-center text-zinc-600 shadow-sm group-hover:scale-105 transition-transform">
                        {getIcon(node.data.icon || node.data.type, 18)}
                    </div>

                    <div className="flex flex-col">
                        <span className="text-sm font-semibold text-zinc-900 leading-none">
                            {node.data.label}
                        </span>
                        <span className="text-[10px] text-zinc-400 font-mono mt-1 w-32 truncate">
                            {node.data.type}
                        </span>
                    </div>
                </div>

                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-1 hover:bg-zinc-200 rounded text-zinc-400 hover:text-zinc-600">
                        <MoreHorizontal size={16} />
                    </button>
                    {/* Minimize Icon not really needed for card view, maybe delete/options */}
                </div>
            </div>

            {/* Content / Props */}
            <div className="p-3 space-y-2">
                {displayProps.map((prop, idx) => (
                    <div key={idx} className="flex justify-between items-start text-xs">
                        <span className="text-zinc-500 font-medium">{prop.label}</span>
                        <span className={`
                            text-right max-w-[140px] truncate font-mono
                            ${prop.isRef ? 'text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded' : 'text-orange-600/90'}
                        `}>
                            {prop.value}
                        </span>
                    </div>
                ))}
            </div>

            {/* Footer / Info */}
            <div className="px-3 py-2 bg-blue-50/30 border-t border-zinc-100 flex items-center gap-2 text-[11px] text-zinc-600">
                <Info size={12} className="text-blue-500 shrink-0" />
                <span className="leading-tight">
                    Use the <span className="font-semibold underline decoration-zinc-300 underline-offset-2 hover:text-blue-600">configurator</span> to access deeper config.
                </span>
            </div>
        </div>
    );
};
