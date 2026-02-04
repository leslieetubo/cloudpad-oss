import React, { useState } from 'react';
import { AlertCircle, Info, CheckCircle2, ChevronDown, ChevronUp, Terminal, Sparkles, Lightbulb } from 'lucide-react';

export interface LogEntry {
    id: string;
    type: 'success' | 'error' | 'info';
    title: string;
    message?: string;
    timestamp: number;
}

interface IssuesPanelProps {
    logs: LogEntry[];
    isOpen: boolean;
    onToggle: () => void;
    onClear: () => void;
    issues?: any[]; // AI Analysis Issues
    isAnalyzing?: boolean;
}

export const IssuesPanel: React.FC<IssuesPanelProps> = ({ logs, isOpen, onToggle, onClear, issues = [], isAnalyzing = false }) => {
    const [activeTab, setActiveTab] = useState<'logs' | 'ai'>('ai'); // Default to AI if opened via "Issues" button, but "Issues" button just toggles panel.

    // If issues are passed and logs are empty, maybe default to AI?
    // User wants "clicking issues" to show AI issues.
    // We can default to AI tab if it's the primary use case.

    return (
        <div
            className={`w-full border-t border-border bg-white shadow-lg transition-all duration-300 ease-in-out z-50 flex flex-col
                ${isOpen ? 'h-72' : 'h-9'}
            `}
        >
            {/* Header */}
            <div
                className="flex items-center justify-between px-4 h-9 bg-muted/30 border-b border-border/50"
            >
                <div className="flex items-center gap-4 h-full">
                    <button
                        onClick={onToggle}
                        className="flex items-center gap-2 text-xs font-medium text-foreground hover:text-blue-600 transition-colors mr-2"
                    >
                        {isOpen ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
                        <span>Panel</span>
                    </button>

                    {/* Tabs */}
                    <button
                        onClick={() => setActiveTab('ai')}
                        className={`
                            h-full px-3 text-xs font-medium border-b-2 transition-colors flex items-center gap-2
                            ${activeTab === 'ai' ? 'border-orange-500 text-orange-700 bg-orange-50/50' : 'border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/50'}
                        `}
                    >
                        <Sparkles size={12} className={activeTab === 'ai' ? "text-orange-500" : ""} />
                        AI Analysis
                        {issues.length > 0 && (
                            <span className="px-1.5 py-0.5 rounded-full bg-orange-100 text-[10px] text-orange-700">
                                {issues.length}
                            </span>
                        )}
                    </button>

                    <button
                        onClick={() => setActiveTab('logs')}
                        className={`
                            h-full px-3 text-xs font-medium border-b-2 transition-colors flex items-center gap-2
                            ${activeTab === 'logs' ? 'border-blue-500 text-blue-700 bg-blue-50/50' : 'border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/50'}
                        `}
                    >
                        <Terminal size={12} className={activeTab === 'logs' ? "text-blue-500" : ""} />
                        Output Logs
                        {logs.length > 0 && (
                            <span className="px-1.5 py-0.5 rounded-full bg-muted text-[10px] text-muted-foreground">
                                {logs.length}
                            </span>
                        )}
                    </button>
                </div>

                <div className="flex items-center gap-2">
                    {activeTab === 'logs' && logs.length > 0 && (
                        <button
                            onClick={onClear}
                            className="text-[10px] text-muted-foreground hover:text-foreground px-2 py-0.5 rounded hover:bg-muted/50"
                        >
                            Clear Logs
                        </button>
                    )}
                </div>
            </div>

            {/* Content */}
            {isOpen && (
                <div className="flex-1 overflow-hidden">
                    {activeTab === 'ai' && (
                        <div className="h-full overflow-y-auto p-4 space-y-3 font-sans">
                            {isAnalyzing ? (
                                <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                                    <Sparkles size={24} className="mb-2 animate-pulse text-orange-400" />
                                    <span className="text-xs">Analyzing architecture...</span>
                                </div>
                            ) : issues.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                                    <CheckCircle2 size={24} className="mb-2 opacity-20 text-green-500" />
                                    <span className="text-xs">No issues detailed. Your architecture looks good!</span>
                                </div>
                            ) : (
                                issues.map((issue, idx) => (
                                    <div key={idx} className="flex gap-3 p-3 rounded-lg border border-orange-100 bg-orange-50/30 hover:bg-orange-50/50 transition-colors animate-in fade-in slide-in-from-bottom-2 duration-200">
                                        <div className="mt-0.5 shrink-0">
                                            {issue.severity === 'high' ? (
                                                <AlertCircle size={16} className="text-red-500" />
                                            ) : (
                                                <Lightbulb size={16} className="text-orange-500" />
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center justify-between mb-1">
                                                <h4 className="text-sm font-semibold text-zinc-900">{issue.title}</h4>
                                                <span className={`text-[10px] px-1.5 py-0.5 rounded-full uppercase tracking-wider font-semibold 
                                                    ${issue.severity === 'high' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
                                                    {issue.severity || 'Medium'}
                                                </span>
                                            </div>
                                            <p className="text-xs text-zinc-600 mb-2 leading-relaxed">
                                                {issue.description}
                                            </p>
                                            {issue.suggestion && (
                                                <div className="text-xs bg-white p-2 rounded border border-orange-100/50 text-zinc-700">
                                                    <strong className="text-orange-600">Fix: </strong> {issue.suggestion}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    )}

                    {activeTab === 'logs' && (
                        <div className="h-full overflow-y-auto p-4 space-y-3 font-mono text-sm">
                            {logs.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                                    <Terminal size={24} className="mb-2 opacity-20" />
                                    <span className="text-xs">No output to display</span>
                                </div>
                            ) : (
                                logs.map((log) => (
                                    <div key={log.id} className="flex gap-3 p-2 rounded hover:bg-muted/30 group animate-in fade-in slide-in-from-bottom-2 duration-200">
                                        <div className="mt-0.5 shrink-0">
                                            {log.type === 'success' && <CheckCircle2 size={16} className="text-green-600" />}
                                            {log.type === 'error' && <AlertCircle size={16} className="text-red-600" />}
                                            {log.type === 'info' && <Info size={16} className="text-blue-600" />}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className={`font-semibold ${log.type === 'success' ? 'text-green-700' :
                                                    log.type === 'error' ? 'text-red-700' : 'text-blue-700'
                                                    }`}>
                                                    {log.title}
                                                </span>
                                                <span className="text-[10px] text-muted-foreground">
                                                    {new Date(log.timestamp).toLocaleTimeString()}
                                                </span>
                                            </div>
                                            {log.message && (
                                                <pre className="text-xs text-muted-foreground whitespace-pre-wrap break-words bg-muted/20 p-2 rounded border border-border/50">
                                                    {log.message}
                                                </pre>
                                            )}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};
