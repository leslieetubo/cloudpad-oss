import React, { useState } from 'react';
import { ChevronDown, FileCode } from 'lucide-react';
import type { TerraformFile } from '../../utils/terraformFileOrganizer';

interface FileStructureDropdownProps {
    files: TerraformFile[];
    selectedFile: string;
    onFileSelect: (fileName: string) => void;
}

export const FileStructureDropdown: React.FC<FileStructureDropdownProps> = ({
    files,
    selectedFile,
    onFileSelect
}) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div style={{ position: 'relative', marginBottom: '16px' }}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '8px 12px',
                    backgroundColor: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    borderRadius: '6px',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    color: '#1e293b',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#f1f5f9';
                    e.currentTarget.style.borderColor = '#cbd5e1';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#f8fafc';
                    e.currentTarget.style.borderColor = '#e2e8f0';
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <FileCode size={16} />
                    <span>{selectedFile}</span>
                </div>
                <ChevronDown
                    size={16}
                    style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease'
                    }}
                />
            </button>

            {isOpen && (
                <>
                    {/* Backdrop */}
                    <div
                        onClick={() => setIsOpen(false)}
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            zIndex: 999
                        }}
                    />

                    {/* Dropdown menu */}
                    <div style={{
                        position: 'absolute',
                        top: 'calc(100% + 4px)',
                        left: 0,
                        right: 0,
                        backgroundColor: 'white',
                        border: '1px solid #e2e8f0',
                        borderRadius: '6px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                        zIndex: 1000,
                        maxHeight: '300px',
                        overflowY: 'auto'
                    }}>
                        {files.map((file) => (
                            <button
                                key={file.name}
                                onClick={() => {
                                    onFileSelect(file.name);
                                    setIsOpen(false);
                                }}
                                style={{
                                    width: '100%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    padding: '8px 12px',
                                    backgroundColor: selectedFile === file.name ? '#f1f5f9' : 'transparent',
                                    border: 'none',
                                    fontSize: '0.875rem',
                                    color: selectedFile === file.name ? '#667eea' : '#64748b',
                                    cursor: 'pointer',
                                    textAlign: 'left',
                                    transition: 'all 0.15s ease'
                                }}
                                onMouseEnter={(e) => {
                                    if (selectedFile !== file.name) {
                                        e.currentTarget.style.backgroundColor = '#f8fafc';
                                    }
                                }}
                                onMouseLeave={(e) => {
                                    if (selectedFile !== file.name) {
                                        e.currentTarget.style.backgroundColor = 'transparent';
                                    }
                                }}
                            >
                                <FileCode size={14} />
                                <span>{file.name}</span>
                            </button>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};
