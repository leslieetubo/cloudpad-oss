import React, { useState, useRef, useEffect } from 'react';
import Editor, { useMonaco } from '@monaco-editor/react';
import { type Node } from 'reactflow';
import { Tooltip } from './Tooltip';

interface JsonInputProps {
    label: string;
    value: any;
    onChange: (value: any) => void;
    required?: boolean;
    description?: string;
    nodes?: Node[];
}

export const JsonInput: React.FC<JsonInputProps> = ({
    label,
    value,
    onChange,
    required,
    description,
    nodes = []
}) => {
    const [jsonString, setJsonString] = useState(() => {
        try {
            return JSON.stringify(value, null, 2);
        } catch {
            return '{}';
        }
    });

    const [error, setError] = useState<string | null>(null);
    const editorRef = useRef<any>(null);
    const monaco = useMonaco();

    // Sync external value changes to internal string state
    useEffect(() => {
        // Avoid overwriting if user is typing (managed by local state/editor)
        // But we need to update if selection changes in parent.
        // Simple equality check:
        try {
            // If value object matches our current parsed state, don't update to avoid cursor jumps
            if (JSON.stringify(value) !== JSON.stringify(JSON.parse(jsonString))) {
                setJsonString(JSON.stringify(value, null, 2));
            }
        } catch {
            // if current local is invalid, we might want to force update if parent changed?
            // usually safer to just update if parent value changed meaningfully
            setJsonString(JSON.stringify(value, null, 2));
        }
    }, [value]);

    // Handle Editor Mount & Autocomplete
    useEffect(() => {
        if (!monaco || !editorRef.current) return;

        const disposable = monaco.languages.registerCompletionItemProvider('json', {
            triggerCharacters: ['$'],
            provideCompletionItems: (model: any, position: any) => {
                // Ensure this provider only runs for this specific editor instance
                if (model !== editorRef.current.getModel()) {
                    return;
                }

                // Get the current word or line content to determine replacement range
                const word = model.getWordUntilPosition(position);
                const range = {
                    startLineNumber: position.lineNumber,
                    endLineNumber: position.lineNumber,
                    startColumn: word.startColumn,
                    endColumn: word.endColumn
                };

                // Create autocomplete items from nodes
                const suggestions = nodes.map(node => {
                    const resourceName = node.data.label.toLowerCase().replace(/\s+/g, '_');
                    const resourceType = node.data.type;
                    const resourceId = `\${${resourceType}.${resourceName}.id}`;
                    const resourceArn = `\${${resourceType}.${resourceName}.arn}`;

                    return [
                        {
                            label: `\${${node.data.label} (ID)}`,
                            kind: monaco.languages.CompletionItemKind.Reference,
                            insertText: resourceId,
                            documentation: `Reference to ${node.data.label} ID`,
                            range: range
                        },
                        {
                            label: `\${${node.data.label} (ARN)}`,
                            kind: monaco.languages.CompletionItemKind.Reference,
                            insertText: resourceArn,
                            documentation: `Reference to ${node.data.label} ARN`,
                            range: range
                        }
                    ];
                }).flat();

                return { suggestions };
            }
        });

        return () => {
            disposable.dispose();
        };
    }, [monaco, nodes]);

    const handleEditorChange = (newValue: string | undefined) => {
        const v = newValue || '';
        setJsonString(v);
        try {
            const parsed = JSON.parse(v);
            setError(null);
            onChange(parsed);
        } catch (e) {
            setError((e as Error).message);
        }
    };

    const handleEditorDidMount = (editor: any) => {
        editorRef.current = editor;
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                    {label}
                </span>
                {required && <span style={{ color: '#ef4444', fontSize: '0.85rem' }}>*</span>}
                {description && <Tooltip content={description} />}
            </div>

            <div style={{
                position: 'relative',
                border: error ? '1px solid #ef4444' : '1px solid var(--color-border)',
                borderRadius: '6px',
                overflow: 'hidden',
                height: '200px'
            }}>
                <Editor
                    height="100%"
                    defaultLanguage="json"
                    value={jsonString}
                    onChange={handleEditorChange}
                    onMount={handleEditorDidMount}
                    theme="vs-dark"
                    options={{
                        minimap: { enabled: false },
                        scrollBeyondLastLine: false,
                        fontSize: 11, // Reduced font size
                        lineNumbers: 'on',
                        // Reduce gutter width
                        lineNumbersMinChars: 2,
                        lineDecorationsWidth: 2,
                        automaticLayout: true,
                        tabSize: 2,
                        fixedOverflowWidgets: true, // Fix widget clipping
                        // Enable suggestions in strings for "$" trigger
                        quickSuggestions: { other: true, strings: true },
                        suggest: {
                            showIcons: true,
                            showInlineDetails: true,
                        }
                    }}
                />
            </div>

            {error && (
                <div style={{
                    fontSize: '0.75rem',
                    color: '#ef4444',
                    padding: '4px 8px',
                    backgroundColor: '#fef2f2',
                    borderRadius: '4px',
                    border: '1px solid #fee2e2'
                }}>
                    Invalid JSON: {error}
                </div>
            )}
        </div>
    );
};
