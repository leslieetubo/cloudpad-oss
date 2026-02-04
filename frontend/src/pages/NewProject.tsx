import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { PROJECT_TEMPLATES, AWS_REGIONS } from '../types/project';
import { projectService } from '../services/api';
import { ArrowLeft, Check, Loader2 } from 'lucide-react';
import { SEO } from '../components/seo/SEO';



export const NewProject: React.FC = () => {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [region, setRegion] = useState('us-east-1');
    const [selectedTemplate, setSelectedTemplate] = useState('blank');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (name.trim().length < 3) {
            setError('Project name must be at least 3 characters');
            return;
        }

        setIsSubmitting(true);

        try {
            // Prepare project data blob
            const projectData = {
                description: description.trim(),
                provider: 'aws',
                region,
                template: selectedTemplate,
                resourceCount: 0,
                estimatedCost: 0,
                nodes: [], // Initial empty state
                edges: [],
                viewport: { x: 0, y: 0, zoom: 1 }
            };

            // Create project via API
            const newProject = await projectService.createProject(name.trim(), projectData);

            // Navigate to project editor
            navigate(`/projects/${newProject.id}`);
        } catch (err: any) {
            console.error('Failed to create project:', err);
            if (err.response && err.response.status === 402) {
                setError('Project limit reached. Self-hosted version does not enforce limits but check config.');
            } else {
                setError('Failed to create project. Please try again.');
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="h-screen overflow-y-auto bg-zinc-50 font-sans text-zinc-950">
            <SEO
                title="New Project"
                description="Create a new infrastructure project."
            />



            {/* Header */}
            <header className="bg-white border-b border-zinc-200 px-8 py-4 flex items-center gap-4 sticky top-0 z-50">
                <Link
                    to="/projects"
                    className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-zinc-900 bg-white border border-zinc-200 rounded-md hover:bg-zinc-50 transition-colors"
                >
                    <ArrowLeft size={16} />
                    Back
                </Link>
                <h1 className="text-lg font-semibold text-zinc-900">
                    Create New Project
                </h1>
            </header>

            {/* Main Content */}
            <main className="max-w-3xl mx-auto py-10 px-8">
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    {/* Project Details */}
                    <div className="bg-white rounded-lg border border-zinc-200 p-6 shadow-sm">
                        <h2 className="text-lg font-semibold text-zinc-900 mb-4">
                            Project Details
                        </h2>

                        <div className="flex flex-col gap-4">
                            {/* Project Name */}
                            <div>
                                <label className="block text-sm font-medium text-zinc-900 mb-2">
                                    Project Name
                                </label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="My AWS Infrastructure"
                                    required
                                    disabled={isSubmitting}
                                    className="w-full px-3 py-2.5 text-sm border border-zinc-200 rounded-md outline-none focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 transition-all bg-white"
                                />
                            </div>

                            {/* Description */}
                            <div>
                                <label className="block text-sm font-medium text-zinc-900 mb-2">
                                    Description
                                </label>
                                <textarea
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder="Describe your project..."
                                    rows={3}
                                    disabled={isSubmitting}
                                    className="w-full px-3 py-2.5 text-sm border border-zinc-200 rounded-md outline-none focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 transition-all resize-y bg-white font-sans"
                                />
                            </div>

                            {/* Region */}
                            <div>
                                <label className="block text-sm font-medium text-zinc-900 mb-2">
                                    AWS Region
                                </label>
                                <select
                                    value={region}
                                    onChange={(e) => setRegion(e.target.value)}
                                    disabled={isSubmitting}
                                    className="w-full px-3 py-2.5 text-sm border border-zinc-200 rounded-md outline-none focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 transition-all bg-white cursor-pointer"
                                >
                                    {AWS_REGIONS.map((r) => (
                                        <option key={r.id} value={r.id}>
                                            {r.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Template Selection */}
                    <div className="bg-white rounded-lg border border-zinc-200 p-6 shadow-sm">
                        <h2 className="text-lg font-semibold text-zinc-900 mb-2">
                            Choose a Template
                        </h2>
                        <p className="text-sm text-zinc-500 mb-4">
                            Start with a pre-configured template or build from scratch
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                            {PROJECT_TEMPLATES.map((template) => (
                                <button
                                    key={template.id}
                                    type="button"
                                    onClick={() => setSelectedTemplate(template.id)}
                                    disabled={isSubmitting}
                                    className={`relative p-4 text-left border rounded-md transition-all ${selectedTemplate === template.id
                                        ? 'bg-zinc-50 border-zinc-900 ring-1 ring-zinc-900'
                                        : 'bg-white border-zinc-200 hover:border-zinc-300'
                                        } ${isSubmitting ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}
                                >
                                    {selectedTemplate === template.id && (
                                        <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-zinc-900 flex items-center justify-center">
                                            <Check size={12} className="text-white" />
                                        </div>
                                    )}
                                    <div className="text-2xl mb-2">{template.icon}</div>
                                    <div className="text-sm font-semibold text-zinc-900 mb-1">
                                        {template.name}
                                    </div>
                                    <div className="text-xs text-zinc-500 leading-snug">
                                        {template.description}
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="p-3 bg-red-50 border border-red-200 rounded-md text-red-600 text-sm">
                            {error}
                        </div>
                    )}

                    {/* Actions */}
                    <div className="flex gap-3 justify-end pt-2">
                        <Link
                            to="/projects"
                            className="px-4 py-2.5 text-sm font-medium text-zinc-900 bg-white border border-zinc-200 rounded-md hover:bg-zinc-50 transition-colors"
                        >
                            Cancel
                        </Link>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="px-4 py-2.5 text-sm font-medium text-white bg-zinc-900 rounded-md hover:bg-zinc-800 disabled:opacity-70 disabled:cursor-not-allowed transition-all flex items-center gap-2"
                        >
                            {isSubmitting && <Loader2 size={16} className="animate-spin" />}
                            {isSubmitting ? 'Creating...' : 'Create Project'}
                        </button>
                    </div>
                </form>
            </main>
        </div>
    );
};
