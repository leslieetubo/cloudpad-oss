import React, { useEffect, useState } from 'react';
import { X, Folder, Clock, Trash2, Crown } from 'lucide-react';
import { projectService, authService } from '../../services/api';
import type { Project, User as ApiUser } from '../../services/api';


interface MyProjectsModalProps {
    isOpen: boolean;
    onClose: () => void;
    onLoadProject: (project: Project) => void;
}

export const MyProjectsModal: React.FC<MyProjectsModalProps> = ({
    isOpen,
    onClose,
    onLoadProject,
}) => {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(false);
    const [currentUser, setCurrentUser] = useState<ApiUser | null>(null);


    useEffect(() => {
        if (isOpen) {
            loadProjects();
            loadUser();
        }
    }, [isOpen]);

    const loadUser = async () => {
        const user = await authService.getCurrentUser();
        setCurrentUser(user);
    };

    const loadProjects = async () => {
        setLoading(true);
        try {
            const data = await projectService.getProjects();
            setProjects(data);
        } catch (error) {
            console.error('Failed to load projects:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (e: React.MouseEvent, id: string) => {
        e.stopPropagation();
        if (!confirm('Are you sure you want to delete this project?')) return;

        try {
            await projectService.deleteProject(id);
            setProjects(projects.filter(p => p.id !== id));
        } catch (error) {
            console.error('Failed to delete project:', error);
        }
    };



    const isOwner = (project: Project) => {
        return currentUser && project.owner_id === currentUser.id;
    };

    if (!isOpen) return null;

    return (
        <>
            <div style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 1000,
            }}>
                <div style={{
                    backgroundColor: 'white',
                    borderRadius: '12px',
                    width: '600px',
                    maxHeight: '80vh',
                    display: 'flex',
                    flexDirection: 'column',
                    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                }}>
                    <div style={{
                        padding: '20px',
                        borderBottom: '1px solid #e4e4e7',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                    }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: 600, margin: 0 }}>My Projects</h2>
                        <button
                            onClick={onClose}
                            style={{
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer',
                                color: '#71717a',
                                padding: '4px',
                                borderRadius: '4px',
                            }}
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <div style={{
                        padding: '20px',
                        overflowY: 'auto',
                        flex: 1,
                    }}>
                        {loading ? (
                            <div style={{ textAlign: 'center', padding: '40px', color: '#71717a' }}>
                                Loading projects...
                            </div>
                        ) : projects.length === 0 ? (
                            <div style={{ textAlign: 'center', padding: '40px', color: '#71717a' }}>
                                No projects found. Create one to get started!
                            </div>
                        ) : (
                            <div style={{ display: 'grid', gap: '12px' }}>
                                {projects.map((project) => (
                                    <div
                                        key={project.id}
                                        onClick={() => onLoadProject(project)}
                                        style={{
                                            border: '1px solid #e4e4e7',
                                            borderRadius: '8px',
                                            padding: '16px',
                                            cursor: 'pointer',
                                            transition: 'all 0.2s',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                        }}
                                        onMouseEnter={(e) => e.currentTarget.style.borderColor = '#3b82f6'}
                                        onMouseLeave={(e) => e.currentTarget.style.borderColor = '#e4e4e7'}
                                    >
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
                                            <div style={{
                                                backgroundColor: '#eff6ff',
                                                padding: '10px',
                                                borderRadius: '8px',
                                                color: '#3b82f6',
                                            }}>
                                                <Folder size={20} />
                                            </div>
                                            <div style={{ flex: 1 }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                                                    <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 500 }}>
                                                        {project.name}
                                                    </h3>
                                                    {isOwner(project) && (
                                                        <div style={{
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            gap: '4px',
                                                            padding: '2px 6px',
                                                            borderRadius: '4px',
                                                            backgroundColor: '#fef3c7',
                                                            color: '#f59e0b',
                                                            fontSize: '0.75rem',
                                                            fontWeight: 500,
                                                        }}>
                                                            <Crown size={12} />
                                                            Owner
                                                        </div>
                                                    )}
                                                    {!isOwner(project) && (
                                                        <div style={{
                                                            padding: '2px 6px',
                                                            borderRadius: '4px',
                                                            backgroundColor: '#e0e7ff',
                                                            color: '#6366f1',
                                                            fontSize: '0.75rem',
                                                            fontWeight: 500,
                                                        }}>
                                                            Shared
                                                        </div>
                                                    )}
                                                </div>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#71717a', fontSize: '0.875rem' }}>
                                                    <Clock size={14} />
                                                    <span>{new Date(project.updated_at).toLocaleDateString()}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div style={{ display: 'flex', gap: '4px' }}>

                                            {isOwner(project) && (
                                                <button
                                                    onClick={(e) => handleDelete(e, project.id)}
                                                    style={{
                                                        background: 'none',
                                                        border: 'none',
                                                        cursor: 'pointer',
                                                        color: '#ef4444',
                                                        padding: '8px',
                                                        borderRadius: '4px',
                                                        opacity: 0.6,
                                                        transition: 'opacity 0.2s',
                                                    }}
                                                    onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                                                    onMouseLeave={(e) => e.currentTarget.style.opacity = '0.6'}
                                                    title="Delete project"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>


        </>
    );
};
