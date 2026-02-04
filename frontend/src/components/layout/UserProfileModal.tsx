import React, { useState, useEffect } from 'react';
import { X, User, Settings } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { authService, projectService, type Project } from '../../services/api';

interface UserProfileModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({ isOpen, onClose }) => {
    const [user, setUser] = useState<any>(null);
    const location = useLocation();
    const [activeTab, setActiveTab] = useState<'profile' | 'settings' | 'project'>('profile');

    // Settings State
    const [iacProvider, setIacProvider] = useState<'terraform' | 'opentofu'>('terraform');
    const [terraformVersion, setTerraformVersion] = useState('1.5.7');

    const [isSavingSettings, setIsSavingSettings] = useState(false);

    // Project State
    const [currentProject, setCurrentProject] = useState<Project | null>(null);

    useEffect(() => {
        if (isOpen) {
            authService.getCurrentUser().then(setUser);

            const pathParts = location.pathname.split('/');
            if (pathParts[1] === 'projects' && pathParts[2]) {
                const projectId = pathParts[2];
                projectService.getProject(projectId)
                    .then(project => {
                        setCurrentProject(project);
                        if (project.data?.iacProvider) setIacProvider(project.data.iacProvider);
                        if (project.data?.iacVersion) setTerraformVersion(project.data.iacVersion);
                    })
                    .catch(console.error);
            } else {
                setCurrentProject(null);
            }
        }
    }, [isOpen, location.pathname]);

    const handleSaveSettings = async () => {
        if (!currentProject) return;

        setIsSavingSettings(true);

        try {
            await projectService.installIaC(currentProject.id, iacProvider, terraformVersion);

            const updatedData = {
                ...currentProject.data,
                iacProvider,
                iacVersion: terraformVersion
            };
            await projectService.updateProject(currentProject.id, undefined, updatedData);

        } catch (error: any) {
            console.error('Failed to save settings:', error);
        } finally {
            setIsSavingSettings(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="w-full max-w-md bg-background rounded-lg shadow-xl border border-border overflow-hidden animate-in zoom-in-95 duration-200">
                <div className="flex items-center justify-between px-6 py-4 border-b border-border">
                    <h2 className="text-lg font-semibold">Settings</h2>
                    <button onClick={onClose} className="p-1 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"><X size={20} /></button>
                </div>

                <div className="flex border-b border-border">
                    <button onClick={() => setActiveTab('profile')} className={`flex-1 px-4 py-3 text-sm font-medium transition-colors border-b-2 ${activeTab === 'profile' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground'}`}>
                        <div className="flex items-center justify-center gap-2"><User size={16} /><span>Profile</span></div>
                    </button>
                    <button onClick={() => setActiveTab('settings')} className={`flex-1 px-4 py-3 text-sm font-medium transition-colors border-b-2 ${activeTab === 'settings' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground'}`}>
                        <div className="flex items-center justify-center gap-2"><Settings size={16} /><span>IaC</span></div>
                    </button>
                </div>

                <div className="p-6 min-h-[300px]">
                    {activeTab === 'profile' ? (
                        <div className="space-y-6">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center overflow-hidden border-2 border-border">
                                    {(user as any)?.avatar ? (
                                        <img src={(user as any).avatar} alt={user?.name} className="w-full h-full object-cover" />
                                    ) : (
                                        <User size={32} className="text-muted-foreground" />
                                    )}
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold">{user?.name || 'Local User'}</h3>
                                    <p className="text-sm text-muted-foreground">Admin</p>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Email Address</label>
                                <input type="email" value={user?.email || ''} readOnly className="w-full px-3 py-2 bg-muted/30 border border-border rounded-md text-sm text-muted-foreground" />
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {!currentProject ? (
                                <div className="text-center py-8 text-muted-foreground">
                                    <p>Open a project to configure IaC settings.</p>
                                </div>
                            ) : (
                                <>
                                    <div className="space-y-3">
                                        <label className="text-sm font-medium">IaC Provider</label>
                                        <div className="grid grid-cols-2 gap-3">
                                            <button onClick={() => setIacProvider('terraform')} className={`flex items-center justify-center gap-2 p-2 rounded-md border text-sm ${iacProvider === 'terraform' ? 'bg-primary/10 border-primary text-primary' : 'bg-background'}`}>Terraform</button>
                                            <button onClick={() => setIacProvider('opentofu')} className={`flex items-center justify-center gap-2 p-2 rounded-md border text-sm ${iacProvider === 'opentofu' ? 'bg-primary/10 border-primary text-primary' : 'bg-background'}`}>OpenTofu</button>
                                        </div>
                                    </div>
                                    <button onClick={handleSaveSettings} disabled={isSavingSettings} className="w-full bg-black text-white px-4 py-2 rounded-md text-sm font-medium disabled:opacity-50">
                                        {isSavingSettings ? 'Installing...' : 'Save Settings'}
                                    </button>
                                </>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
