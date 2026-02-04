import React, { useMemo } from 'react';
import Editor from '@monaco-editor/react';
import type { Node } from 'reactflow';
import { generateTerraform } from '../../utils/terraformGenerator';
import { X } from 'lucide-react';

interface NodeCodeSpyProps {
    node: Node;
    onClose: () => void;
}

export const NodeCodeSpy: React.FC<NodeCodeSpyProps> = ({ node, onClose }) => {
    const code = useMemo(() => {
        const files = generateTerraform([node], [], { resourcesOnly: true });
        return files['main.tf'] || '';
    }, [node]);

    return (
        <div style={{
            position: 'absolute',
            top: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            marginTop: '8px',
            width: '400px',
            backgroundColor: '#1e1e1e',
            borderRadius: '8px',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
            border: '1px solid #3c3c3c',
            zIndex: 1000,
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column'
        }}>
            {/* Header */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '8px 12px',
                backgroundColor: '#252526',
                borderBottom: '1px solid #3c3c3c',
                color: '#cccccc',
                fontSize: '12px',
                fontWeight: 600
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span>Terraform Configuration</span>
                    <span style={{
                        backgroundColor: '#3c3c3c',
                        padding: '2px 6px',
                        borderRadius: '4px',
                        fontSize: '10px',
                        color: '#9ca3af'
                    }}>
                        {node.data.label}
                    </span>
                </div>
                <button
                    onClick={onClose}
                    style={{
                        background: 'none',
                        border: 'none',
                        color: '#9ca3af',
                        cursor: 'pointer',
                        padding: '2px',
                        display: 'flex',
                        alignItems: 'center'
                    }}
                >
                    <X size={14} />
                </button>
            </div>

            {/* Editor */}
            <div style={{ maxHeight: '300px', overflow: 'auto' }}>
                <Editor
                    value={code}
                    height="300px"
                    language="hcl"
                    theme="vs-dark"
                    options={{
                        readOnly: true,
                        minimap: { enabled: false },
                        lineNumbers: 'on',
                        scrollBeyondLastLine: false,
                        automaticLayout: true,
                        fontSize: 12
                    }}
                />
            </div>
        </div>
    );
};
