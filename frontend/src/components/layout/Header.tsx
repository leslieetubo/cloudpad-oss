import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
    Code, PanelRightClose, PanelRight,
    PencilLine, ChevronRight, HelpCircle
} from 'lucide-react';
import { toast } from 'sonner';
import { useReactFlow } from 'reactflow';
import { downloadCodeZip } from '../../utils/zipGenerator';
import { authService, projectService } from '../../services/api';
import type { User as ApiUser } from '../../services/api';
import { MyProjectsModal } from '../projects/MyProjectsModal';
import { NewCanvasModal } from '../projects/NewCanvasModal';
import { UserProfileModal } from './UserProfileModal';


interface HeaderProps {
    activeView: 'design' | 'code';
    onViewChange: (view: 'design' | 'code') => void;
    onToggleProperties?: () => void;
    isPropertiesPanelCollapsed?: boolean;
    showCollaboration?: boolean;
    onExportImage?: () => void;
    onRoomChange?: (roomId: string) => void;
    onShowTutorial?: () => void;
    onUpgrade?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
    activeView,
    onViewChange,
    onToggleProperties,
    isPropertiesPanelCollapsed,
    onShowTutorial
}) => {
    const { id: projectId } = useParams<{ id: string }>();

    const { getNodes, getEdges, setNodes, setEdges } = useReactFlow();

    const [currentUser, setCurrentUser] = useState<ApiUser | null>(null);
    const [isProjectsModalOpen, setIsProjectsModalOpen] = useState(false);
    const [isNewCanvasModalOpen, setIsNewCanvasModalOpen] = useState(false);
    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

    const [projectName, setProjectName] = useState('New Project');
    const [isEditingName, setIsEditingName] = useState(false);
    const [tempName, setTempName] = useState('');

    useEffect(() => {
        const fetchProject = async () => {
            if (projectId) {
                try {
                    const project = await projectService.getProject(projectId);
                    if (project && project.name) {
                        setProjectName(project.name);
                    }
                } catch (error) {
                    console.error('Failed to fetch project:', error);
                }
            }
        };
        fetchProject();
    }, [projectId]);

    useEffect(() => {
        const fetchUser = async () => {
            const user = await authService.getCurrentUser();
            setCurrentUser(user);
        };
        fetchUser();
    }, []);

    const handleSaveProject = async () => {
        const flowData = {
            nodes: getNodes(),
            edges: getEdges(),
            viewport: { x: 0, y: 0, zoom: 1 },
        };

        try {
            const blob = new Blob([JSON.stringify(flowData, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${projectName}.cloudpad`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        } catch (error) {
            toast.error('Failed to save project');
        }
    };

    const handleNameClick = () => {
        setTempName(projectName);
        setIsEditingName(true);
    };

    const handleNameSave = async () => {
        if (!tempName.trim() || tempName === projectName) {
            setIsEditingName(false);
            return;
        }
        try {
            setProjectName(tempName);
            setIsEditingName(false);
            if (projectId) {
                await projectService.updateProject(projectId, tempName);
            }
        } catch (error) {
            setProjectName(projectName);
            toast.error('Failed to update project name');
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') handleNameSave();
        else if (e.key === 'Escape') setIsEditingName(false);
    };

    const handleLoadProject = () => setIsProjectsModalOpen(true);

    const handleProjectSelect = (project: any) => {
        if (project.data?.nodes) setNodes(project.data.nodes);
        if (project.data?.edges) setEdges(project.data.edges);
        setIsProjectsModalOpen(false);
    };

    const handleCreateCanvas = async (name: string, description: string) => {
        try {
            const flowData = {
                description,
                provider: 'aws',
                region: 'us-east-1',
                template: 'blank',
                resourceCount: 0,
                estimatedCost: 0,
                nodes: [],
                edges: [],
                viewport: { x: 0, y: 0, zoom: 1 },
            };
            const result = await projectService.createProject(name, flowData);
            window.location.href = `/projects/${result.id}`;
        } catch (error) {
            toast.error('Failed to create canvas');
        }
    };

    const handleDownloadCode = () => {
        const nodes = getNodes();
        downloadCodeZip(nodes);
    };



    return (
        <>
            <header className="h-16 border-b border-border bg-background flex items-center justify-between px-4 gap-4 sticky top-0 z-50">
                <div className="flex items-center gap-4">
                    <Link to="/projects" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                        <div className="flex items-center justify-center w-8 h-8 rounded bg-gray-900 text-white font-bold">
                            CP
                        </div>
                    </Link>
                    <div className="h-8 w-px bg-border/60 mx-1" />
                    <div className="flex flex-col justify-center">
                        <div className="flex items-center gap-2 text-[11px] text-muted-foreground font-medium">
                            <span>Cloudpad OSS</span>
                            <ChevronRight size={10} />
                            <span className="bg-green-100 text-green-700 px-1.5 py-0.5 rounded-md text-[10px] font-semibold">Local</span>
                        </div>
                        {isEditingName ? (
                            <input
                                type="text"
                                value={tempName}
                                onChange={(e) => setTempName(e.target.value)}
                                onBlur={handleNameSave}
                                onKeyDown={handleKeyDown}
                                autoFocus
                                className="text-sm font-bold text-foreground leading-tight bg-transparent border-b border-primary outline-none min-w-[200px]"
                            />
                        ) : (
                            <div
                                onClick={handleNameClick}
                                className="text-sm font-bold text-foreground leading-tight hover:bg-muted/50 px-1 -ml-1 rounded cursor-pointer transition-colors"
                            >
                                {projectName}
                            </div>
                        )}
                    </div>
                </div>

                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className="flex items-center p-1 bg-muted/40 rounded-lg border border-border/40">
                        {/* Simplified Tabs */}
                        <button onClick={() => onViewChange('design')} className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${activeView === 'design' ? 'bg-white text-black shadow-sm ring-1 ring-black/5' : 'text-muted-foreground'}`}>
                            <PencilLine size={16} /> Design
                        </button>
                        <button onClick={() => onViewChange('code')} className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${activeView === 'code' ? 'bg-white text-black shadow-sm ring-1 ring-black/5' : 'text-muted-foreground'}`}>
                            <Code size={16} /> Code
                        </button>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <button onClick={onShowTutorial} className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors px-2">
                        <HelpCircle size={18} /> Help
                    </button>
                    <button onClick={onToggleProperties} className="p-1.5 hover:bg-muted rounded-md transition-colors text-muted-foreground">
                        {isPropertiesPanelCollapsed ? <PanelRight size={20} /> : <PanelRightClose size={20} />}
                    </button>
                    <div className="h-6 w-px bg-border/60" />

                    <div className="flex items-center gap-2">
                        <button onClick={handleSaveProject} className="text-sm font-medium text-zinc-600 hover:text-black transition-colors px-2 py-1.5 rounded-md hover:bg-zinc-100">
                            Save
                        </button>
                        <button onClick={handleLoadProject} className="text-sm font-medium text-zinc-600 hover:text-black transition-colors px-2 py-1.5 rounded-md hover:bg-zinc-100">
                            Load
                        </button>
                        <button onClick={handleDownloadCode} className="text-sm font-medium text-zinc-600 hover:text-black transition-colors px-2 py-1.5 rounded-md hover:bg-zinc-100">
                            Export Code
                        </button>
                        <div onClick={() => setIsProfileModalOpen(true)} className="w-8 h-8 rounded-full bg-zinc-200 flex items-center justify-center cursor-pointer text-xs font-semibold hover:bg-zinc-300 ml-2">
                            {currentUser?.name?.charAt(0) || 'U'}
                        </div>
                    </div>
                </div>
            </header>

            <MyProjectsModal isOpen={isProjectsModalOpen} onClose={() => setIsProjectsModalOpen(false)} onLoadProject={handleProjectSelect} />
            <NewCanvasModal isOpen={isNewCanvasModalOpen} onClose={() => setIsNewCanvasModalOpen(false)} onCreateCanvas={handleCreateCanvas} />
            <UserProfileModal isOpen={isProfileModalOpen} onClose={() => setIsProfileModalOpen(false)} />
        </>
    );
};
