import React, { useState } from 'react';
import { X, Github, Lock, Globe } from 'lucide-react';
import { toast } from 'sonner';
import { API_URL } from '../../services/api';

interface CreateRepoModalProps {
    isOpen: boolean;
    onClose: () => void;
    onCreate: (data: any) => void;
    projectId: string;
}

export const CreateRepoModal: React.FC<CreateRepoModalProps> = ({ isOpen, onClose, onCreate, projectId }) => {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [isPrivate, setIsPrivate] = useState(true);
    const [isLoading, setIsLoading] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const response = await fetch(`${API_URL}/auth/github/repos`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name,
                    description,
                    private: isPrivate,
                    project_id: projectId
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.detail || 'Failed to create repository');
            }

            const data = await response.json();
            onCreate(data); // Pass back the created repo data
            onClose();
        } catch (error) {
            console.error('Error creating repo:', error);
            toast.error(`Failed to create repository: ${error instanceof Error ? error.message : 'Unknown error'}`);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="w-full max-w-md bg-background rounded-lg shadow-xl border border-border overflow-hidden animate-in zoom-in-95 duration-200">
                <div className="flex items-center justify-between px-6 py-4 border-b border-border">
                    <div className="flex items-center gap-2">
                        <Github size={20} />
                        <h2 className="text-lg font-semibold">Create Repository</h2>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-1 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Repository Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g., my-infrastructure"
                            className="w-full px-3 py-2 bg-muted/30 border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Description <span className="text-muted-foreground font-normal">(Optional)</span></label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Brief description of your infrastructure..."
                            className="w-full px-3 py-2 bg-muted/30 border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all min-h-[80px] resize-none"
                        />
                    </div>

                    <div className="space-y-3 pt-2">
                        <label className="text-sm font-medium">Visibility</label>
                        <div className="grid grid-cols-2 gap-3">
                            <button
                                type="button"
                                onClick={() => setIsPrivate(false)}
                                className={`flex flex-col items-center justify-center gap-2 p-3 rounded-lg border transition-all ${!isPrivate
                                    ? 'border-primary bg-primary/5 text-primary'
                                    : 'border-border hover:border-primary/50 hover:bg-muted/50'
                                    }`}
                            >
                                <Globe size={20} />
                                <span className="text-sm font-medium">Public</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setIsPrivate(true)}
                                className={`flex flex-col items-center justify-center gap-2 p-3 rounded-lg border transition-all ${isPrivate
                                    ? 'border-primary bg-primary/5 text-primary'
                                    : 'border-border hover:border-primary/50 hover:bg-muted/50'
                                    }`}
                            >
                                <Lock size={20} />
                                <span className="text-sm font-medium">Private</span>
                            </button>
                        </div>
                    </div>

                    <div className="pt-4">
                        <button
                            type="submit"
                            disabled={isLoading || !name}
                            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {isLoading ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    Creating...
                                </>
                            ) : (
                                <>
                                    <Github size={16} />
                                    Create Repository
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
