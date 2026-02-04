import React, { useState } from 'react';
import { type Node } from 'reactflow';
import {
    ChevronDown,
    ChevronRight,
    LayoutGrid,
    Maximize2,
    Search,
    Code,
    Check
} from 'lucide-react';

import { getIcon } from '../../utils/resourceIcons';
import { SmartInput } from '../ui/SmartInput';
import { SelectInput } from '../ui/SelectInput';
import { BooleanInput } from '../ui/BooleanInput';
import { NumberInput } from '../ui/NumberInput';
import { MultiSelect } from '../ui/MultiSelect';
import { resourceSchemas } from '../../data/resourceSchemas';
import Editor from '@monaco-editor/react';

interface ConfigurationPanelProps {
    node: Node;
    nodes: Node[];
    onUpdate: (id: string, data: any) => void;
    onClose: () => void;
}

const COLORS = [
    '#f97316', // Orange
    '#3b82f6', // Blue
    '#22c55e', // Green
    '#a855f7', // Purple
    '#ef4444', // Red
    '#64748b', // Slate
    '#eab308', // Yellow
    '#ec4899', // Pink
];

export const ConfigurationPanel: React.FC<ConfigurationPanelProps> = ({
    node,
    nodes,
    onUpdate,
    onClose
}) => {

    const [activeTab, setActiveTab] = useState<'form' | 'code'>('form');

    // Expanded States for Sections
    const [expanded, setExpanded] = useState({
        graphics: false,
        metadata: true,
        main: true,
        advanced: false,
    });

    const toggle = (section: keyof typeof expanded) => {
        setExpanded(prev => ({ ...prev, [section]: !prev[section] }));
    };

    const schema = resourceSchemas[node.data.type];

    // Handlers
    const handleChange = (field: string, val: any) => {
        onUpdate(node.id, { [field]: val });
    };

    // Helper to generate HCL (mock)
    const generateHCL = () => {
        const type = node.data.type.replace(/-/g, '_');
        const label = (node.data.label || 'example').toLowerCase().replace(/\s+/g, '_');

        let hcl = `resource "${type}" "${label}" {\n`;

        // Add fields
        if (schema?.fields) {
            schema.fields.forEach(field => {
                const val = node.data[field.name];
                if (val !== undefined && val !== '') {
                    if (field.type === 'boolean' || field.type === 'number') {
                        hcl += `  ${field.name} = ${val}\n`;
                    } else if (field.type === 'json' || field.name === 'tags') {
                        // try to fmt json/map
                        try {
                            // simplistic map fmt
                            hcl += `  ${field.name} = ${JSON.stringify(val, null, 2).replace(/"([^"]+)":/g, '$1 =')}\n`;
                        } catch {
                            hcl += `  ${field.name} = ${JSON.stringify(val)}\n`;
                        }
                    } else {
                        hcl += `  ${field.name} = "${val}"\n`;
                    }
                }
            });
        }

        // Add known metadata/extras if present
        Object.entries(node.data).forEach(([k, v]) => {
            if (schema?.fields.find(f => f.name === k)) return; // already handled
            if (['label', 'type', 'icon', 'id', 'color'].includes(k)) return; // skip internal
            // simple string fallback
            hcl += `  ${k} = "${v}"\n`;
        });

        hcl += `}`;
        return hcl;
    }

    return (
        <div className="flex flex-col h-full bg-white animate-in slide-in-from-right duration-300">
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-200">
                <div className="flex items-center gap-3">
                    <button onClick={onClose} className="p-1 hover:bg-zinc-100 rounded">
                        <ChevronDown className="rotate-90" size={18} />
                    </button>

                    <div
                        className="w-8 h-8 flex items-center justify-center rounded text-white transition-colors"
                        style={{ backgroundColor: node.data.color || schema?.color || '#f97316' }}
                    >
                        {getIcon(node.data.icon || node.data.type, 20, 'white')}
                    </div>

                    <div>
                        <h3 className="font-bold text-sm text-zinc-900">{node.data.label}</h3>
                        <p className="text-xs text-zinc-400 font-mono">{node.data.type}</p>
                    </div>



                </div>

                <div className="flex items-center gap-1">
                    <button className="p-1.5 hover:bg-zinc-100 rounded text-zinc-500">
                        <Maximize2 size={16} />
                    </button>
                </div>
            </div>

            {/* Tabs / Toolbar */}
            <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-200 bg-zinc-50/50">
                <div className="flex items-center gap-1 bg-zinc-100 p-0.5 rounded-lg border border-zinc-200">
                    <button
                        onClick={() => setActiveTab('form')}
                        className={`
                            px-3 py-1 text-xs font-medium rounded-md transition-all
                            ${activeTab === 'form' ? 'bg-white shadow-sm text-zinc-900' : 'text-zinc-500 hover:text-zinc-700'}
                        `}
                    >
                        Form
                    </button>
                    <button
                        onClick={() => setActiveTab('code')}
                        className={`
                            px-3 py-1 text-xs font-medium rounded-md transition-all
                            ${activeTab === 'code' ? 'bg-white shadow-sm text-zinc-900' : 'text-zinc-500 hover:text-zinc-700'}
                        `}
                    >
                        Code
                    </button>
                </div>

                <div className="flex items-center gap-2 text-zinc-400">
                    <LayoutGrid size={16} className="cursor-pointer hover:text-zinc-600" />
                    <Search size={16} className="cursor-pointer hover:text-zinc-600" />
                    <Code size={16} className="cursor-pointer hover:text-zinc-600" />
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto bg-white">
                {activeTab === 'form' ? (
                    <div className="p-0">

                        {/* Section: Graphics */}
                        <div className="border-b border-zinc-100">
                            <button
                                onClick={() => toggle('graphics')}
                                className="w-full flex items-center gap-2 px-4 py-3 hover:bg-zinc-50 text-sm font-semibold text-zinc-800"
                            >
                                {expanded.graphics ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                                Graphics
                            </button>
                            {expanded.graphics && (
                                <div className="px-4 pb-4">
                                    <label className="text-xs font-medium text-zinc-500 mb-2 block">Node Color</label>
                                    <div className="flex flex-wrap gap-2">
                                        {COLORS.map(color => (
                                            <button
                                                key={color}
                                                onClick={() => handleChange('color', color)}
                                                className={`
                                                    w-6 h-6 rounded-full border border-zinc-200 transition-all hover:scale-110
                                                    ${(node.data.color || schema?.color) === color ? 'ring-2 ring-offset-1 ring-zinc-400 scale-110' : ''}
                                                `}
                                                style={{ backgroundColor: color }}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Section: Metadata */}
                        <div className="border-b border-zinc-100">
                            <button
                                onClick={() => toggle('metadata')}
                                className="w-full flex items-center gap-2 px-4 py-3 hover:bg-zinc-50 text-sm font-semibold text-zinc-800"
                            >
                                {expanded.metadata ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                                Metadata
                            </button>
                            {expanded.metadata && (
                                <div className="px-4 pb-4 space-y-4">
                                    <SmartInput
                                        nodes={nodes}
                                        label="Resource Label"
                                        value={node.data.label}
                                        onValueChange={(val) => handleChange('label', val)}
                                    />
                                </div>
                            )}
                        </div>

                        {/* Section: Main Parameters */}
                        <div className="border-b border-zinc-100">
                            <button
                                onClick={() => toggle('main')}
                                className="w-full flex items-center gap-2 px-4 py-3 hover:bg-zinc-50 text-sm font-semibold text-zinc-800"
                            >
                                {expanded.main ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                                Main parameters
                            </button>
                            {expanded.main && (
                                <div className="px-4 pb-4 space-y-6 pt-2">
                                    {schema?.fields.map(field => {
                                        const commonProps = {
                                            key: field.name,
                                            label: field.label,
                                            description: field.description,
                                            required: field.required,
                                        };

                                        if (field.type === 'select') {
                                            return (
                                                <SelectInput
                                                    {...commonProps}
                                                    value={node.data[field.name] || field.defaultValue || ''}
                                                    onChange={(val) => handleChange(field.name, val)}
                                                    options={field.options || []}
                                                />
                                            );
                                        }

                                        if (field.type === 'boolean') {
                                            return (
                                                <BooleanInput
                                                    {...commonProps}
                                                    value={node.data[field.name] ?? field.defaultValue ?? false}
                                                    onChange={(val) => handleChange(field.name, val)}
                                                />
                                            );
                                        }

                                        if (field.type === 'number') {
                                            return (
                                                <NumberInput
                                                    {...commonProps}
                                                    value={node.data[field.name] ?? field.defaultValue ?? 0}
                                                    onChange={(val) => handleChange(field.name, val)}
                                                />
                                            );
                                        }

                                        if (field.type === 'multiselect') {
                                            // Ensure value is array
                                            let val = node.data[field.name];
                                            if (typeof val === 'string') {
                                                try {
                                                    val = JSON.parse(val);
                                                } catch {
                                                    val = [];
                                                }
                                            }
                                            // Fallback if not array
                                            if (!Array.isArray(val)) val = [];

                                            return (
                                                <MultiSelect
                                                    {...commonProps}
                                                    value={val}
                                                    onChange={(val) => handleChange(field.name, val)}
                                                    options={field.options || []}
                                                />
                                            );
                                        }

                                        if (field.name === 'tags' || field.name.includes('policy')) {
                                            return (
                                                <div key={field.name} className="flex flex-col gap-1.5">
                                                    <label className="text-sm font-medium text-zinc-700">{field.label}</label>
                                                    <div className="h-32 border border-zinc-200 rounded-md overflow-hidden shadow-sm">
                                                        <Editor
                                                            height="100%"
                                                            defaultLanguage="json"
                                                            value={typeof node.data[field.name] === 'object' ? JSON.stringify(node.data[field.name], null, 2) : node.data[field.name] || ''}
                                                            options={{
                                                                minimap: { enabled: false },
                                                                fontSize: 12,
                                                                lineNumbers: 'on',
                                                                scrollBeyondLastLine: false,
                                                                lineDecorationsWidth: 10,
                                                                folding: true,
                                                                renderLineHighlight: 'line'
                                                            }}
                                                            theme="vs-dark"
                                                            onChange={(val) => handleChange(field.name, val)}
                                                        />
                                                    </div>
                                                </div>
                                            );
                                        }

                                        // Default to SmartInput (String + Autocomplete)
                                        return (
                                            <SmartInput
                                                {...commonProps}
                                                nodes={nodes}
                                                value={node.data[field.name] || ''}
                                                onValueChange={(val) => handleChange(field.name, val)}
                                            />
                                        )
                                    })}

                                    {!schema?.fields.length && (
                                        <p className="text-xs text-zinc-400 italic">No specific parameters.</p>
                                    )}
                                </div>
                            )}
                        </div>



                        {/* Section: Advanced Configuration */}
                        <div className="border-b border-zinc-100">
                            <button
                                onClick={() => toggle('advanced' as any)}
                                className="w-full flex items-center gap-2 px-4 py-3 hover:bg-zinc-50 text-sm font-semibold text-zinc-800"
                            >
                                {(expanded as any).advanced ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                                Advanced Configuration
                            </button>
                            {(expanded as any).advanced && (
                                <div className="px-4 pb-4">
                                    <label className="text-xs font-medium text-zinc-500 mb-2 block">
                                        Additional HCL Attributes
                                    </label>
                                    <p className="text-[10px] text-zinc-400 mb-2">
                                        Add custom Terraform attributes (e.g. <code>key = "value"</code>). These will be appended to the resource block.
                                    </p>
                                    <div className="h-32 border border-zinc-200 rounded-md overflow-hidden shadow-sm">
                                        <Editor
                                            height="100%"
                                            defaultLanguage="hcl"
                                            value={node.data.extra_hcl || ''}
                                            options={{
                                                minimap: { enabled: false },
                                                fontSize: 12,
                                                lineNumbers: 'on',
                                                scrollBeyondLastLine: false,
                                                lineDecorationsWidth: 10,
                                                folding: true,
                                                renderLineHighlight: 'line'
                                            }}
                                            theme="vs-dark"
                                            onChange={(val) => handleChange('extra_hcl', val)}
                                        />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Section: Security Issues (Only if in Security Mode) */}


                    </div>
                ) : (
                    <div className="h-full">
                        <Editor
                            height="100%"
                            defaultLanguage="hcl"
                            value={generateHCL()}
                            options={{
                                minimap: { enabled: false },
                                fontSize: 12,
                                readOnly: true, // For now, read-only generation
                                scrollBeyondLastLine: false
                            }}
                            theme="vs-dark"
                        />
                    </div>
                )}
            </div>

            {/* Footer */}
            <div className="p-3 border-t border-zinc-100 bg-zinc-50 text-xs text-zinc-400 flex justify-between items-center">
                <span>{node.id}</span>
                <span className="flex items-center gap-1"><Check size={12} className="text-green-500" /> Saved</span>
            </div>
        </div>
    );
};
