import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';
import { projectService } from '../services/api';
import type { Project as ApiProject } from '../services/api';
import { Plus, Search, Calendar, Layers, MoreVertical, LogOut, Cloud } from 'lucide-react';
import { toast } from 'sonner';
import { SEO } from '../components/seo/SEO';

import { ConfirmationModal } from '../components/ui/ConfirmationModal';
import { OnboardingModal } from '../components/layout/OnboardingModal';

// Interface for the UI display
interface ProjectUI {
    id: string;
    name: string;
    description: string;
    provider: string;
    updatedAt: string;
    resourceCount: number;
    estimatedCost: number;
}

export const ProjectList: React.FC = () => {
    const navigate = useNavigate();
    // Mock user for OSS
    const user = { name: 'Admin', email: 'admin@local' };

    const [projects, setProjects] = useState<ProjectUI[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [activeMenu, setActiveMenu] = useState<string | null>(null);


    const fetchProjects = async () => {
        try {
            const apiProjects = await projectService.getProjects();
            const uiProjects: ProjectUI[] = apiProjects.map((p: ApiProject) => ({
                id: p.id,
                name: p.name,
                description: p.data?.description || '',
                provider: p.data?.provider || 'aws',
                updatedAt: p.updated_at,
                resourceCount: p.data?.resourceCount || 0,
                estimatedCost: p.data?.estimatedCost || 0
            }));
            setProjects(uiProjects);
        } catch (error) {
            console.error('Failed to fetch projects:', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (user) {
            fetchProjects();
        }
    }, [user]);

    // Close menu when clicking outside
    useEffect(() => {
        const handleClickOutside = () => setActiveMenu(null);
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, []);

    const [projectToDelete, setProjectToDelete] = useState<string | null>(null);

    // ...

    const handleDeleteClick = (e: React.MouseEvent, projectId: string) => {
        e.stopPropagation();
        e.preventDefault(); // Prevent navigation
        setProjectToDelete(projectId);
    };

    const handleConfirmDelete = async () => {
        if (projectToDelete) {
            const projectId = projectToDelete;
            try {
                await projectService.deleteProject(projectId);
                setProjects(prev => prev.filter(p => p.id !== projectId));
                setProjectToDelete(null);
                toast.success('Project deleted successfully');
            } catch (error) {
                console.error('Failed to delete project:', error);
                toast.error('Failed to delete project. Please try again.');
            }
        }
    };



    const filteredProjects = projects.filter(project =>
        project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleLogout = () => {
        // No-op for OSS version
        // logout();
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-white flex justify-center items-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-6 h-6 border-2 border-zinc-200 border-t-zinc-950 rounded-full animate-spin" />
                    <div className="text-zinc-500 text-sm">Loading workspace...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="h-screen overflow-y-auto bg-white font-sans text-zinc-950">
            <SEO
                title="Projects"
                description="Manage your cloud infrastructure projects."
            />



            <ConfirmationModal
                isOpen={!!projectToDelete}
                onClose={() => setProjectToDelete(null)}
                onConfirm={handleConfirmDelete}
                title="Delete Project"
                message="Are you sure you want to delete this project? This action cannot be undone and all resources will be lost."
                confirmText="Delete Project"
                variant="danger"
            />

            <OnboardingModal
                onClose={() => { }}
                onStartProject={() => navigate('/projects/new')}
            />

            {/* Header */}
            <header className="border-b border-zinc-200 px-4 md:px-8 h-16 flex justify-between items-center sticky top-0 bg-white/80 backdrop-blur-sm z-50">
                <div className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-lg flex items-center justify-center overflow-hidden">
                        <img src="/favicon.png" alt="CloudPad" className="w-full h-full object-contain" />
                    </div>
                    <span className="text-lg font-semibold tracking-tight hidden sm:inline">CloudPad</span>
                    <span className="text-xs px-2 py-0.5 bg-zinc-100 rounded-full text-zinc-500 font-medium">Beta</span>
                </div>

                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-zinc-100 flex items-center justify-center text-sm font-medium text-zinc-950">
                            {user?.name?.charAt(0) || 'U'}
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="p-2 text-zinc-500 hover:text-zinc-950 transition-colors"
                        title="Sign out"
                    >
                        <LogOut size={18} />
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-[1200px] mx-auto p-6 md:p-12">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight mb-2">Projects</h1>
                        <p className="text-zinc-500 text-base">Manage and deploy your infrastructure.</p>
                    </div>
                    <div className="flex gap-3 w-full md:w-auto">
                        <button
                            onClick={async () => {
                                try {
                                    setIsLoading(true);
                                    const sampleData = {
                                        description: "A sample 3-tier architecture with VPC, EC2, and RDS.",
                                        provider: "aws",
                                        resourceCount: 3,
                                        estimatedCost: 150,
                                        elements: [
                                            { id: '1', type: 'vpc', position: { x: 100, y: 100 }, data: { label: 'VPC' } },
                                            { id: '2', type: 'ec2', position: { x: 300, y: 100 }, data: { label: 'Web Server' } },
                                            { id: '3', type: 'rds', position: { x: 300, y: 300 }, data: { label: 'Database' } }
                                        ]
                                    };
                                    await projectService.createProject("Sample Architecture", sampleData);
                                    await fetchProjects();
                                } catch (error: any) {
                                    console.error("Failed to create sample project:", error);
                                    if (error.response && error.response.status === 402) {
                                        toast.error("Project limit reached in OSS.");
                                    } else {
                                        toast.error("Failed to create sample project.");
                                    }
                                } finally {
                                    setIsLoading(false);
                                }
                            }}
                            className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white text-zinc-950 border border-zinc-200 rounded-lg text-sm font-medium hover:bg-zinc-50 transition-colors"
                        >
                            <Layers size={16} />
                            Load Sample
                        </button>
                        <Link
                            to="/projects/new"
                            className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white text-zinc-950 border border-zinc-200 rounded-lg text-sm font-medium hover:bg-zinc-50 transition-colors"
                        >
                            <Plus size={16} />
                            New Project
                        </Link>
                    </div>
                </div>

                {/* Search */}
                <div className="mb-8 max-w-md relative">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                    <input
                        type="text"
                        placeholder="Search projects..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-3 py-2.5 rounded-lg border border-zinc-200 text-sm outline-none focus:border-zinc-950 focus:ring-1 focus:ring-zinc-950 transition-all bg-white"
                    />
                </div>

                {/* Grid */}
                {filteredProjects.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 px-4 border border-dashed border-zinc-200 rounded-3xl bg-zinc-50/50 relative overflow-hidden">
                        {/* Decorative Background Elements */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-zinc-200/50 rounded-full blur-3xl -z-10"></div>

                        <div className="relative group">
                            <div className="absolute -inset-4 bg-zinc-200/50 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <div className="w-20 h-20 bg-white border border-zinc-200 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-105 transition-all duration-300">
                                <Layers size={40} className="text-zinc-900" strokeWidth={1.5} />
                            </div>
                            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center border-2 border-white shadow-md">
                                <Plus size={16} className="text-white" />
                            </div>
                        </div>

                        <h3 className="text-xl font-bold mt-8 mb-3 text-zinc-900">No projects yet</h3>
                        <p className="text-zinc-500 text-base max-w-sm text-center mb-8 leading-relaxed">
                            Your canvas is empty. Start your first infrastructure project and deploy in minutes.
                        </p>

                        {!searchTerm && (
                            <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
                                <Link
                                    to="/projects/new"
                                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-zinc-900 text-white rounded-xl font-medium shadow-lg shadow-zinc-900/10 hover:bg-zinc-800 hover:scale-[1.02] active:scale-[0.98] transition-all relative overflow-hidden group"
                                >
                                    <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                                    <Plus size={18} />
                                    Create New Project
                                </Link>
                                <button
                                    onClick={async () => {
                                        // Same "Load Sample" logic as header
                                        try {
                                            setIsLoading(true);
                                            const sampleData = {
                                                description: "A sample 3-tier architecture with VPC, EC2, and RDS.",
                                                provider: "aws",
                                                resourceCount: 3,
                                                estimatedCost: 150,
                                                elements: [
                                                    { id: '1', type: 'vpc', position: { x: 100, y: 100 }, data: { label: 'VPC' } },
                                                    { id: '2', type: 'ec2', position: { x: 300, y: 100 }, data: { label: 'Web Server' } },
                                                    { id: '3', type: 'rds', position: { x: 300, y: 300 }, data: { label: 'Database' } }
                                                ]
                                            };
                                            await projectService.createProject("Sample Architecture", sampleData);
                                            await fetchProjects();
                                        } catch (error) {
                                            console.error("Failed to create sample:", error);
                                        } finally {
                                            setIsLoading(false);
                                        }
                                    }}
                                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-white text-zinc-700 border border-zinc-200 rounded-xl font-medium hover:bg-zinc-50 hover:border-zinc-300 transition-all shadow-sm"
                                >
                                    <Cloud size={18} />
                                    Try Sample
                                </button>
                            </div>
                        )}

                        {searchTerm && (
                            <button
                                onClick={() => setSearchTerm('')}
                                className="text-sm text-zinc-900 hover:underline font-medium"
                            >
                                Clear search filters
                            </button>
                        )}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredProjects.map((project) => (
                            <div
                                key={project.id}
                                onClick={() => navigate(`/projects/${project.id}`)}
                                className="bg-white border border-zinc-200 rounded-xl p-6 cursor-pointer transition-all duration-200 relative flex flex-col justify-between min-h-[180px] hover:border-zinc-950 hover:-translate-y-0.5 hover:shadow-lg group"
                            >
                                <div>
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="px-2 py-1 bg-zinc-100 rounded-md text-xs font-semibold text-zinc-950 uppercase tracking-wide">
                                            {project.provider}
                                        </div>
                                        <div className="relative" onClick={(e) => e.stopPropagation()}>
                                            <button
                                                onClick={() => setActiveMenu(activeMenu === project.id ? null : project.id)}
                                                className="p-1 text-zinc-400 hover:text-zinc-950 hover:bg-zinc-100 rounded transition-colors"
                                            >
                                                <MoreVertical size={16} />
                                            </button>

                                            {activeMenu === project.id && (
                                                <div className="absolute top-full right-0 mt-1 bg-white border border-zinc-200 rounded-lg shadow-xl z-10 min-w-[140px] overflow-hidden py-1">
                                                    <button
                                                        onClick={(e) => handleDeleteClick(e, project.id)}
                                                        className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <h3 className="text-lg font-semibold mb-2 text-zinc-950 transition-colors">
                                        {project.name}
                                    </h3>
                                    <p className="text-sm text-zinc-500 leading-relaxed line-clamp-2">
                                        {project.description || 'No description provided.'}
                                    </p>
                                </div>

                                <div className="flex items-center gap-4 mt-6 pt-4 border-t border-zinc-100 text-zinc-500 text-xs">
                                    <div className="flex items-center gap-1.5">
                                        <Layers size={14} />
                                        {project.resourceCount} resources
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <Calendar size={14} />
                                        {new Date(project.updatedAt).toLocaleDateString()}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
};

