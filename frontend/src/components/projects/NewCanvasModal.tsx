import React, { useState } from 'react';
import { X, Plus, FolderPlus } from 'lucide-react';

interface NewCanvasModalProps {
    isOpen: boolean;
    onClose: () => void;
    onCreateCanvas: (name: string, description: string) => void;
}

export const NewCanvasModal: React.FC<NewCanvasModalProps> = ({
    isOpen,
    onClose,
    onCreateCanvas,
}) => {
    const [canvasName, setCanvasName] = useState('');
    const [description, setDescription] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (canvasName.trim()) {
            onCreateCanvas(canvasName, description);
            setCanvasName('');
            setDescription('');
            onClose();
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200 border border-zinc-200">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-100">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-zinc-100 flex items-center justify-center text-zinc-900 border border-zinc-200">
                            <FolderPlus size={20} />
                        </div>
                        <div>
                            <h2 className="text-lg font-semibold text-zinc-900">
                                New Project
                            </h2>
                            <p className="text-sm text-zinc-500">
                                Create a new infrastructure project
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-zinc-400 hover:text-zinc-600 transition-colors p-1 rounded-md hover:bg-zinc-100"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6">
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-zinc-700 mb-1.5">
                            Project Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            value={canvasName}
                            onChange={(e) => setCanvasName(e.target.value)}
                            placeholder="e.g., Production Infrastructure"
                            required
                            className="w-full px-3 py-2 border border-zinc-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent transition-all placeholder:text-zinc-400"
                            autoFocus
                        />
                    </div>

                    <div className="mb-6">
                        <label className="block text-sm font-medium text-zinc-700 mb-1.5">
                            Description <span className="text-zinc-400 font-normal">(Optional)</span>
                        </label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Brief description of your infrastructure..."
                            rows={3}
                            className="w-full px-3 py-2 border border-zinc-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent transition-all placeholder:text-zinc-400 resize-none"
                        />
                    </div>

                    <div className="flex gap-3 justify-end">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 border border-zinc-200 bg-white text-zinc-700 rounded-lg text-sm font-medium hover:bg-zinc-50 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-zinc-900 text-white rounded-lg text-sm font-medium hover:bg-zinc-800 transition-colors flex items-center gap-2 shadow-sm"
                        >
                            <Plus size={16} />
                            Create Project
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
