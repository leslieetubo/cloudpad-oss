import React, { useState, useRef, useEffect } from 'react';
import { type Node as ReactFlowNode } from 'reactflow';
import { getIcon } from '../../utils/resourceIcons';
import { resourceSchemas } from '../../data/resourceSchemas';
import { Box, X, ChevronsUpDown, Hash, Type, ToggleLeft, List } from 'lucide-react';

interface SmartInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    nodes: ReactFlowNode[];
    onValueChange: (value: string) => void;
    label?: string;
    description?: string;
}

type SuggestionMode = 'RESOURCE' | 'ATTRIBUTE';

interface AttributeSuggestion {
    name: string;
    type?: string;
    description?: string;
    required?: boolean;
}

export const SmartInput: React.FC<SmartInputProps> = ({
    nodes,
    onValueChange,
    value,
    label,
    description,
    className,
    ...props
}) => {
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [suggestionMode, setSuggestionMode] = useState<SuggestionMode>('RESOURCE');
    const [resourceFilter, setResourceFilter] = useState('');
    const [attributeFilter, setAttributeFilter] = useState('');
    const [cursorPos, setCursorPos] = useState(0);
    const [matchType, setMatchType] = useState<'explicit' | 'implicit'>('implicit');
    const [isPillView, setIsPillView] = useState(false);

    // Track the resource context for attribute suggestions
    const [activeResourceContext, setActiveResourceContext] = useState<{ type: string; name: string } | null>(null);

    const inputRef = useRef<HTMLInputElement>(null);
    const wrapperRef = useRef<HTMLDivElement>(null);

    const currentValue = String(value || '');

    // Check if the current value matches a full reference pattern
    // e.g. ${aws_s3_bucket.my_bucket.id}
    const referencePattern = /^\${([a-zA-Z0-9_\-]+)\.([a-zA-Z0-9_\-]+)\.([a-zA-Z0-9_\-]+)}$/;
    const referenceMatch = currentValue.match(referencePattern);

    // If it's a full reference, and we are not focusing/editing, show Pill View
    useEffect(() => {
        if (referenceMatch) {
            setIsPillView(true);
        } else {
            setIsPillView(false);
        }
    }, [currentValue]);

    // Resource Suggestions
    const filteredNodes = nodes.filter(node =>
        node.data.label.toLowerCase().includes(resourceFilter.toLowerCase()) ||
        node.data.type.toLowerCase().includes(resourceFilter.toLowerCase())
    );

    // Attribute Suggestions
    const getAttributeSuggestions = (): AttributeSuggestion[] => {
        if (!activeResourceContext) return [];

        const schema = resourceSchemas[activeResourceContext.type];
        const suggestions: AttributeSuggestion[] = [
            { name: 'id', type: 'string', description: 'The unique ID of the resource', required: true },
            { name: 'arn', type: 'string', description: 'Amazon Resource Name', required: true },
        ];

        if (schema && schema.fields) {
            schema.fields.forEach(field => {
                // Don't duplicate id/arn if they exist
                if (!['id', 'arn'].includes(field.name)) {
                    suggestions.push({
                        name: field.name,
                        type: field.type,
                        description: field.description,
                        required: field.required
                    });
                }
            });
        }

        return suggestions.filter(attr =>
            attr.name.toLowerCase().includes(attributeFilter.toLowerCase())
        );
    };

    const attributeSuggestions = getAttributeSuggestions();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        const newCursorPos = e.target.selectionStart || 0;
        onValueChange(newValue);
        setCursorPos(newCursorPos);

        const textBeforeCursor = newValue.slice(0, newCursorPos);

        // 1. Check for Attribute Trigger: ${type.name.
        const headerMatch = textBeforeCursor.match(/\${([a-zA-Z0-9_\-]+)\.([a-zA-Z0-9_\-]+)\.([a-zA-Z0-9_]*)$/);

        if (headerMatch) {
            const [_, type, name, partialAttr] = headerMatch;
            // Match considering dashes vs underscores: convert resource type dashes to underscores for comparison if needed, 
            // but usually we store them with dashes. The generated TF uses underscores.
            // Let's assume nodes have dashes in 'type' (e.g. aws-s3-bucket).
            const contextNode = nodes.find(n =>
                n.data.type === type || n.data.type.replace(/-/g, '_') === type &&
                n.data.label.toLowerCase().replace(/\s+/g, '_') === name
            );

            if (contextNode) {
                // Store the original type to fetch schema
                setActiveResourceContext({ type: contextNode.data.type, name });
                setAttributeFilter(partialAttr);
                setSuggestionMode('ATTRIBUTE');
                setShowSuggestions(true);
                return;
            }
        }

        // 2. Explicit Resource Trigger: '$'
        const explicitMatch = textBeforeCursor.match(/\$([a-zA-Z0-9_]*)$/);

        if (explicitMatch) {
            setShowSuggestions(true);
            setResourceFilter(explicitMatch[1]);
            setSuggestionMode('RESOURCE');
            setMatchType('explicit');
            return;
        }

        // 3. Implicit Resource Trigger: resource type start or common name
        const implicitMatch = textBeforeCursor.match(/(^|[\s"'])([a-zA-Z0-9_]{2,})$/);

        if (implicitMatch) {
            const searchTerm = implicitMatch[2];
            const hasMatches = nodes.some(n =>
                n.data.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
                n.data.type.toLowerCase().includes(searchTerm.toLowerCase())
            );

            if (hasMatches) {
                setShowSuggestions(true);
                setResourceFilter(searchTerm);
                setSuggestionMode('RESOURCE');
                setMatchType('implicit');
                return;
            }
        }

        setShowSuggestions(false);
    };

    const handleSelectResource = (node: ReactFlowNode) => {
        if (!inputRef.current) return;

        const val = String(value || '');
        const textBeforeCursor = val.slice(0, cursorPos);
        const textAfterCursor = val.slice(cursorPos);

        let newTextBefore = textBeforeCursor;
        // FIX: Replaced dashes with underscores for Terraform compatibility
        const resourceRefStart = `\${${node.data.type.replace(/-/g, '_')}.${node.data.label.toLowerCase().replace(/\s+/g, '_')}.`;

        if (matchType === 'explicit') {
            const match = textBeforeCursor.match(/\$([a-zA-Z0-9_]*)$/);
            if (match) {
                const startIdx = match.index!;
                newTextBefore = val.slice(0, startIdx) + resourceRefStart;
            }
        } else {
            // Implicit
            const match = textBeforeCursor.match(/(^|[\s"'])([a-zA-Z0-9_]+)$/);
            if (match) {
                const fullMatch = match[0];
                const wordStart = textBeforeCursor.lastIndexOf(fullMatch);
                const prefixNotReplaced = match[1];
                newTextBefore = val.slice(0, wordStart) + prefixNotReplaced + resourceRefStart;
            }
        }

        const newValue = newTextBefore + textAfterCursor;
        onValueChange(newValue);

        // Switch to attribute mode immediately
        setActiveResourceContext({
            type: node.data.type,
            name: node.data.label.toLowerCase().replace(/\s+/g, '_')
        });
        setAttributeFilter('');
        setSuggestionMode('ATTRIBUTE');

        // Keep suggestions open
        setTimeout(() => {
            inputRef.current?.focus();
            // Move cursor to end of inserted text
            const newPos = newTextBefore.length;
            inputRef.current?.setSelectionRange(newPos, newPos);
        }, 10);
    };

    const handleSelectAttribute = (attrName: string) => {
        if (!inputRef.current) return;

        const val = String(value || '');
        // Find the start of the attribute part
        const lastDotIndex = val.lastIndexOf('.');
        if (lastDotIndex === -1) return;

        const textBeforeDot = val.slice(0, lastDotIndex + 1); // include dot
        // Assuming we are at the end or replacing a partial attribute
        const newValue = textBeforeDot + attrName + '}';

        onValueChange(newValue);
        setShowSuggestions(false);
        setSuggestionMode('RESOURCE');
        setActiveResourceContext(null);

        setTimeout(() => {
            inputRef.current?.focus();
        }, 10);
    };

    const clearValue = (e: React.MouseEvent) => {
        e.stopPropagation();
        onValueChange('');
        setIsPillView(false);
        setTimeout(() => inputRef.current?.focus(), 10);
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as globalThis.Node)) {
                setShowSuggestions(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Get helper data for pill
    let pillData = null;
    if (referenceMatch) {
        const [_, type, name, attr] = referenceMatch;
        const node = nodes.find(n =>
            (n.data.type === type || n.data.type.replace(/-/g, '_') === type) &&
            n.data.label.toLowerCase().replace(/\s+/g, '_') === name
        );
        pillData = {
            type,
            name,
            attr,
            icon: node ? getIcon(node.data.icon || node.data.type, 14, '#6b7280') : <Box size={14} className="text-zinc-500" />
        };
    }

    const getAttributeTypeIcon = (type?: string) => {
        switch (type) {
            case 'string': return <Type size={12} className="text-blue-400" />;
            case 'boolean': return <ToggleLeft size={12} className="text-green-400" />;
            case 'number': return <Hash size={12} className="text-orange-400" />;
            case 'select': return <List size={12} className="text-purple-400" />;
            default: return <Box size={12} className="text-zinc-400" />;
        }
    };

    return (
        <div className="flex flex-col gap-1.5 w-full relative" ref={wrapperRef}>
            {label && (
                <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-zinc-700 flex items-center gap-0.5">
                        {label}
                        {props.required && <span className="text-red-500">*</span>}
                    </label>
                    {description && (
                        <div className="group relative">
                            <span className="text-[10px] text-zinc-400 bg-zinc-50 px-1.5 py-0.5 rounded border border-zinc-100 cursor-help">?</span>
                            <div className="absolute right-0 bottom-full mb-2 hidden group-hover:block w-48 p-2 bg-zinc-800 text-white text-[10px] rounded shadow-lg z-50 pointer-events-none">
                                {description}
                            </div>
                        </div>
                    )}
                </div>
            )}

            <div className="relative group/input">
                {isPillView && pillData ? (
                    <div
                        className={`
                            w-full px-2 py-1.5 bg-white border border-indigo-200 rounded-md text-sm 
                            flex items-center justify-between shadow-sm cursor-text
                            hover:border-indigo-300 transition-all group-hover/input:shadow-md
                        `}
                        onClick={() => setIsPillView(false)}
                    >
                        <div className="flex items-center gap-2 overflow-hidden">
                            <div className="flex items-center gap-1.5 bg-indigo-50 text-indigo-700 px-2 py-1 rounded border border-indigo-100">
                                <div className="text-indigo-500">
                                    {pillData.icon}
                                </div>
                                <span className="font-semibold text-xs truncate max-w-[120px]" title={pillData.name}>
                                    {pillData.name}
                                </span>
                                <span className="text-[10px] text-indigo-400">|</span>
                                <span className="text-xs font-mono text-indigo-600 truncate">
                                    {pillData.attr}
                                </span>
                            </div>
                        </div>
                        <div className="flex items-center gap-1 text-zinc-400">
                            <button type="button" onClick={clearValue} className="p-1 hover:bg-zinc-100 rounded-full hover:text-red-500 transition-colors">
                                <X size={14} />
                            </button>
                            <div className="w-px h-3 bg-zinc-200 mx-0.5"></div>
                            <ChevronsUpDown size={12} className="opacity-50" />
                        </div>
                    </div>
                ) : (
                    <input
                        ref={inputRef}
                        type="text"
                        value={value}
                        onChange={handleChange}
                        onBlur={() => {
                            if (referencePattern.test(String(value || ''))) {
                                setIsPillView(true);
                            }
                        }}
                        className={`
                            w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-md text-sm 
                            focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white focus:border-indigo-500
                            transition-all text-zinc-900 placeholder:text-zinc-400
                            ${className}
                        `}
                        autoComplete="off"
                        autoFocus={!isPillView && referenceMatch !== null}
                        {...props}
                    />
                )}

                {showSuggestions && !isPillView && (
                    <div className="absolute left-0 top-full mt-1 w-full max-h-56 overflow-y-auto bg-white border border-zinc-200 rounded-lg shadow-xl z-50 animate-in fade-in zoom-in-95 duration-100">
                        {suggestionMode === 'RESOURCE' ? (
                            filteredNodes.length === 0 ? (
                                <div className="px-3 py-2 text-xs text-zinc-400 italic">No resources found</div>
                            ) : (
                                <div className="py-1">
                                    <div className="px-2 py-1 text-[10px] font-semibold text-zinc-400 bg-zinc-50 border-b border-zinc-100 uppercase tracking-wider flex justify-between">
                                        <span>Resources</span>
                                        <span className="font-normal text-[9px] text-zinc-300">Target Resource</span>
                                    </div>
                                    {filteredNodes.map(node => (
                                        <button
                                            key={node.id}
                                            onClick={() => handleSelectResource(node)}
                                            className="w-full text-left px-3 py-2 text-sm hover:bg-slate-50 flex items-center justify-between group transition-colors"
                                        >
                                            <div className="flex items-center gap-2">
                                                <div className="text-zinc-500 group-hover:text-indigo-500 transition-colors scale-90">
                                                    {getIcon(node.data.icon || node.data.type, 16)}
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="font-medium text-zinc-700 group-hover:text-indigo-700">
                                                        {node.data.label}
                                                    </span>
                                                    <span className="text-[10px] text-zinc-400 font-mono group-hover:text-indigo-400">
                                                        {node.data.type}
                                                    </span>
                                                </div>
                                            </div>
                                            <span className="text-[10px] text-zinc-300 group-hover:text-indigo-300">Select</span>
                                        </button>
                                    ))}
                                </div>
                            )
                        ) : (
                            // ATTRIBUTE MODE
                            attributeSuggestions.length === 0 ? (
                                <div className="px-3 py-2 text-xs text-zinc-400 italic">No attributes found</div>
                            ) : (
                                <div className="py-1">
                                    <div className="px-2 py-1 text-[10px] font-semibold text-zinc-400 bg-zinc-50 border-b border-zinc-100 uppercase tracking-wider flex justify-between">
                                        <span>Attributes</span>
                                        <div className="flex gap-2">
                                            <span className="font-normal text-[9px] text-zinc-300">Type</span>
                                            <span className="font-normal text-[9px] text-zinc-300">Req</span>
                                        </div>
                                    </div>
                                    {attributeSuggestions.map(attr => (
                                        <button
                                            key={attr.name}
                                            onClick={() => handleSelectAttribute(attr.name)}
                                            className="w-full text-left px-3 py-1.5 text-sm hover:bg-slate-50 flex items-center justify-between group transition-colors"
                                        >
                                            <div className="flex items-center gap-2 overflow-hidden">
                                                <div className="bg-zinc-100 p-1 rounded-sm border border-zinc-200/50">
                                                    {getAttributeTypeIcon(attr.type)}
                                                </div>
                                                <div className="flex flex-col truncate">
                                                    <span className="font-medium text-zinc-700 group-hover:text-indigo-700 truncate">
                                                        {attr.name}
                                                    </span>
                                                    {attr.description && (
                                                        <span className="text-[10px] text-zinc-400 truncate max-w-[200px]">
                                                            {attr.description}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2 pl-2">
                                                <span className="text-[9px] font-mono text-zinc-400 bg-zinc-100 px-1 rounded">
                                                    {attr.type}
                                                </span>
                                                {attr.required && (
                                                    <span className="w-1.5 h-1.5 rounded-full bg-red-400" title="Required"></span>
                                                )}
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            )
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};
