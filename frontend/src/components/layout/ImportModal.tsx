import React, { useState } from 'react';
import { X, DownloadCloud, AlertCircle } from 'lucide-react';
import { parseTerraform } from '../../utils/terraformParser';
import { getLayoutedElements } from '../../utils/autoLayout';
import type { Node, Edge } from 'reactflow';

interface ImportModalProps {
    isOpen: boolean;
    onClose: () => void;
    onImport: (nodes: Node[], edges: Edge[]) => void;
}

export const ImportModal: React.FC<ImportModalProps> = ({ isOpen, onClose, onImport }) => {
    const [code, setCode] = useState('');
    const [error, setError] = useState<string | null>(null);

    if (!isOpen) return null;

    const handleImport = () => {
        try {
            setError(null);
            const { nodes, edges } = parseTerraform(code);

            if (nodes.length === 0) {
                setError('No resources found. Please check your Terraform code.');
                return;
            }

            // Apply auto-layout
            const layouted = getLayoutedElements(nodes, edges);

            onImport(layouted.nodes, layouted.edges);
            onClose();
            setCode('');
        } catch (err: any) {
            setError(err.message || 'Failed to parse Terraform code');
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
                <div className="flex items-center justify-between p-4 border-b border-gray-100">
                    <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                        <DownloadCloud className="w-5 h-5 text-blue-600" />
                        Import Terraform
                    </h2>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="p-6 flex-1 overflow-hidden flex flex-col">
                    <p className="text-sm text-gray-500 mb-4">
                        Paste your Terraform code (HCL) below to visualize it. Currently supports basic resource blocks and relationships.
                    </p>

                    {error && (
                        <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-4 flex items-center gap-2">
                            <AlertCircle size={16} />
                            {error}
                        </div>
                    )}

                    <textarea
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        className="w-full flex-1 p-4 font-mono text-sm bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none"
                        placeholder={`resource "aws_vpc" "main" {\n  cidr_block = "10.0.0.0/16"\n}\n\nresource "aws_subnet" "example" {\n  vpc_id = aws_vpc.main.id\n  cidr_block = "10.0.1.0/24"\n}`}
                    />
                </div>

                <div className="p-4 border-t border-gray-100 flex justify-end gap-3 bg-gray-50">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleImport}
                        disabled={!code.trim()}
                        className="px-6 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Import Diagram
                    </button>
                </div>
            </div>
        </div>
    );
};
