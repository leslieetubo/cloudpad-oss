import React from 'react';
import { X } from 'lucide-react';

interface KeyboardHintsProps {
    isOpen: boolean;
    onClose: () => void;
}

interface Shortcut {
    keys: string[];
    description: string;
    category: string;
}

export const KeyboardHints: React.FC<KeyboardHintsProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
    const modKey = isMac ? '⌘' : 'Ctrl';

    const shortcuts: Shortcut[] = [
        { keys: [modKey, 'Z'], description: 'Undo', category: 'Edit' },
        { keys: [modKey, 'Shift', 'Z'], description: 'Redo', category: 'Edit' },
        { keys: [modKey, 'Y'], description: 'Redo (alternative)', category: 'Edit' },
        { keys: ['Delete'], description: 'Delete selected node', category: 'Edit' },
        { keys: ['Backspace'], description: 'Delete selected node', category: 'Edit' },
        { keys: [modKey, '+'], description: 'Zoom in', category: 'View' },
        { keys: [modKey, '-'], description: 'Zoom out', category: 'View' },
        { keys: [modKey, '0'], description: 'Fit view', category: 'View' },
        { keys: ['Escape'], description: 'Close overlay / Deselect', category: 'Navigation' },
        { keys: ['?'], description: 'Show keyboard shortcuts', category: 'Help' },
    ];

    const categories = Array.from(new Set(shortcuts.map(s => s.category)));

    return (
        <div
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 9999,
                backdropFilter: 'blur(4px)'
            }}
            onClick={onClose}
        >
            <div
                style={{
                    backgroundColor: 'white',
                    borderRadius: '12px',
                    padding: '24px',
                    maxWidth: '600px',
                    width: '90%',
                    maxHeight: '80vh',
                    overflowY: 'auto',
                    boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)'
                }}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '24px'
                }}>
                    <h2 style={{
                        fontSize: '1.5rem',
                        fontWeight: 600,
                        margin: 0,
                        color: '#09090b'
                    }}>
                        Keyboard Shortcuts
                    </h2>
                    <button
                        onClick={onClose}
                        style={{
                            width: '32px',
                            height: '32px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            border: 'none',
                            backgroundColor: 'transparent',
                            cursor: 'pointer',
                            borderRadius: '6px',
                            color: '#71717a'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f4f4f5'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Shortcuts by category */}
                {categories.map((category) => (
                    <div key={category} style={{ marginBottom: '24px' }}>
                        <h3 style={{
                            fontSize: '0.875rem',
                            fontWeight: 600,
                            color: '#71717a',
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                            marginBottom: '12px'
                        }}>
                            {category}
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            {shortcuts
                                .filter(s => s.category === category)
                                .map((shortcut, idx) => (
                                    <div
                                        key={idx}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            padding: '8px 12px',
                                            backgroundColor: '#fafafa',
                                            borderRadius: '6px',
                                            border: '1px solid #e4e4e7'
                                        }}
                                    >
                                        <span style={{
                                            fontSize: '0.875rem',
                                            color: '#09090b'
                                        }}>
                                            {shortcut.description}
                                        </span>
                                        <div style={{ display: 'flex', gap: '4px' }}>
                                            {shortcut.keys.map((key, keyIdx) => (
                                                <React.Fragment key={keyIdx}>
                                                    <kbd style={{
                                                        padding: '4px 8px',
                                                        fontSize: '0.75rem',
                                                        fontWeight: 600,
                                                        backgroundColor: 'white',
                                                        border: '1px solid #d4d4d8',
                                                        borderRadius: '4px',
                                                        boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
                                                        fontFamily: 'monospace',
                                                        color: '#09090b'
                                                    }}>
                                                        {key}
                                                    </kbd>
                                                    {keyIdx < shortcut.keys.length - 1 && (
                                                        <span style={{
                                                            fontSize: '0.75rem',
                                                            color: '#a1a1aa',
                                                            alignSelf: 'center'
                                                        }}>
                                                            +
                                                        </span>
                                                    )}
                                                </React.Fragment>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                        </div>
                    </div>
                ))}

                {/* Footer */}
                <div style={{
                    marginTop: '24px',
                    padding: '12px',
                    backgroundColor: '#f0f9ff',
                    borderRadius: '6px',
                    border: '1px solid #bae6fd'
                }}>
                    <p style={{
                        fontSize: '0.75rem',
                        color: '#0369a1',
                        margin: 0
                    }}>
                        💡 Tip: Press <kbd style={{
                            padding: '2px 6px',
                            backgroundColor: 'white',
                            border: '1px solid #7dd3fc',
                            borderRadius: '3px',
                            fontFamily: 'monospace'
                        }}>?</kbd> anytime to view this help
                    </p>
                </div>
            </div>
        </div>
    );
};
