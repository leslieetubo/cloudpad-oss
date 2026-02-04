import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
    File,
    Folder,
    ChevronRight,
    ChevronDown,
    // Maximize2,
    Minimize2,
    Save,
    RefreshCw,
    // Download,
    // Upload,
    // Copy,
    // Check,
    Terminal as TerminalIcon,
    Image as ImageIcon,
    FileCode,
    FileJson,
    FileText,
    FilePlus,
    FolderPlus,
    Trash2,
    Eye,
    EyeOff,
    Edit2
} from 'lucide-react';
import Editor, { type OnMount } from '@monaco-editor/react';
import { Terminal } from 'xterm';
import { FitAddon } from 'xterm-addon-fit';
import 'xterm/css/xterm.css';
import axios from 'axios';
import { API_URL, WS_URL } from '../../services/api';
import { ConfirmationModal } from '../ui/ConfirmationModal';
import { LoadingScreen } from '../ui/LoadingScreen';

interface FileNode {
    name: string;
    path: string;
    type: 'file' | 'directory';
    children?: FileNode[];
}

interface CodeEditorProps {
    code: string;
    onChange: (value: string) => void;
    variant?: 'default' | 'embedded';
    containerId?: string | null;
    readOnly?: boolean;
    isReady?: boolean; // New prop to sync with parent container readiness
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
    code,
    onChange,
    variant = 'default',
    containerId: propContainerId,
    readOnly = false,
    isReady
}) => {
    const [files, setFiles] = useState<FileNode[]>([]);
    const [openFiles, setOpenFiles] = useState<string[]>([]);
    const [activeFile, setActiveFile] = useState<string | null>(null);
    const [fileContents, setFileContents] = useState<Record<string, string>>({});
    const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set());
    const [showHiddenFiles, setShowHiddenFiles] = useState(false); // Added State
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [terminalInstance, setTerminalInstance] = useState<Terminal | null>(null);
    const [internalContainerId, setInternalContainerId] = useState<string | null>(null);
    const [isTerminalOpen, setIsTerminalOpen] = useState(false);
    const [fileContent, setFileContent] = useState<string>('');
    const [isSaving, setIsSaving] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [loadingProgress, setLoadingProgress] = useState(0);

    const editorRef = useRef<any>(null);

    // Sync external code prop to internal state when main.tf is selected
    useEffect(() => {
        if (code && activeFile === 'main.tf' && !readOnly) {
            // Only update if content is different to avoid cursor jumps if possible,
            if (code !== fileContent) {
                setFileContent(code);
            }
        }
    }, [code, activeFile, readOnly]);

    // Ref to track latest content for autosave
    const fileContentRef = React.useRef(fileContent);
    useEffect(() => {
        fileContentRef.current = fileContent;
    }, [fileContent]);

    const containerId = propContainerId || internalContainerId;

    // File creation state
    const [isCreatingFile, setIsCreatingFile] = useState(false);
    const [isCreatingFolder, setIsCreatingFolder] = useState(false);
    const [newItemName, setNewItemName] = useState('');
    const [fileToDelete, setFileToDelete] = useState<string | null>(null);

    // Autosave
    useEffect(() => {
        if (!containerId || !activeFile || readOnly) return;

        const interval = setInterval(async () => {
            if (isSaving) return; // Skip if already saving

            try {
                // Silent save
                await axios.post(`${API_URL}/runner/files/${containerId}/content`, {
                    path: activeFile,
                    content: fileContentRef.current
                });
                // Optional: show a small indicator or just keep it silent
            } catch (error) {
                console.error('Autosave failed:', error);
            }
        }, 30000);

        return () => clearInterval(interval);
    }, [containerId, activeFile, readOnly]); // Re-create interval when file changes

    // Initialize container and fetch files
    useEffect(() => {
        // If isReady is provided and false, we wait.
        if (typeof isReady !== 'undefined' && !isReady) {
            setIsLoading(true); // Keep loading state true while waiting for parent
            return;
        }

        // If containerId is passed via props, we don't need to start one
        if (propContainerId) {
            const load = async () => {
                try {
                    await fetchFiles(propContainerId);
                } finally {
                    setIsLoading(false);
                }
            };
            load();
            return;
        }

        const initContainer = async () => {
            setIsLoading(true);
            setLoadingProgress(10);
            try {
                // Get project ID from URL or context (mock for now)
                const projectId = window.location.pathname.split('/').pop() || 'test-project';

                // Simulate some progress for "Connecting..."
                setLoadingProgress(30);

                // Start container
                const response = await axios.post(`${API_URL}/runner/start`, {
                    project_id: projectId
                });

                setLoadingProgress(60);
                setInternalContainerId(response.data.container_id);

                await fetchFiles(response.data.container_id);
                setLoadingProgress(100);

                // Small delay to let user see 100%
                setTimeout(() => setIsLoading(false), 500);
            } catch (error) {
                console.error('Failed to start container:', error);
                setIsLoading(false); // Stop loading even on error so user sees something
            }
        };

        if (!internalContainerId) {
            initContainer();
        }
    }, [propContainerId, isReady]);

    const fetchFiles = async (cId: string) => {
        try {
            const response = await axios.get(`${API_URL}/runner/files/${cId}`);
            // Backend now returns recursive list. We need to build tree.
            const tree = buildFileTree(response.data);
            setFiles(tree);

            // Select main.tf by default if nothing selected
            // Select main.tf by default if nothing selected
            if (!activeFile) {
                const mainTf = response.data.find((f: any) => f.path === 'main.tf');
                if (mainTf) {
                    // Manually trigger selection logic
                    handleFileClick({ ...mainTf, type: 'file' });
                }
            }
        } catch (error) {
            console.error('Failed to fetch files:', error);
        }
        // Do NOT set isLoading(false) here, let the caller handle it to coordinate with progress bar
    };

    const buildFileTree = (flatFiles: any[]): FileNode[] => {
        const root: FileNode[] = [];
        const map: { [key: string]: FileNode } = {};

        // Sort flat files by path length to ensure parents are processed before children
        // Normalize paths first
        const normalize = (p: string) => p.replace(/^\.\//, '').replace(/^\//, '');

        flatFiles.forEach((file: any) => {
            const cleanPath = normalize(file.path);
            const node: FileNode = { ...file, path: cleanPath, children: [] };
            map[cleanPath] = node;
        });

        // Re-process to build tree
        // We iterate the map values which are already created nodes
        Object.values(map).forEach(node => {
            const parts = node.path.split('/');
            if (parts.length === 1) {
                root.push(node);
            } else {
                const parentPath = parts.slice(0, -1).join('/');
                if (map[parentPath]) {
                    map[parentPath].children?.push(node);
                } else {
                    // Fallback: if parent doesn't exist, put at root
                    root.push(node);
                }
            }
        });

        // Recursive sort: directories first, then alphabetical
        const sortNodes = (nodes: FileNode[]) => {
            nodes.sort((a, b) => {
                if (a.type === b.type) return a.name.localeCompare(b.name);
                return a.type === 'directory' ? -1 : 1;
            });
            nodes.forEach(node => {
                if (node.children) sortNodes(node.children);
            });
        };

        sortNodes(root);
        return root;
    };

    const handleFileClick = async (file: FileNode) => {
        if (file.type === 'directory') {
            const newExpanded = new Set(expandedFolders);
            if (newExpanded.has(file.path)) {
                newExpanded.delete(file.path);
            } else {
                newExpanded.add(file.path);
            }
            setExpandedFolders(newExpanded);
        } else {
            // Add to open files if not present
            if (!openFiles.includes(file.path)) {
                setOpenFiles(prev => [...prev, file.path]);
            }
            setActiveFile(file.path);

            // Check cache or fetch
            if (fileContents[file.path] !== undefined) {
                setFileContent(fileContents[file.path]);
            } else if (containerId) {
                try {
                    const response = await axios.get(`${API_URL}/runner/files/${containerId}/content`, {
                        params: { path: file.path }
                    });
                    const content = response.data.content;
                    setFileContents(prev => ({ ...prev, [file.path]: content }));
                    setFileContent(content);
                } catch (error) {
                    console.error('Failed to read file:', error);
                }
            }
        }
    };

    const handleCloseTab = (e: React.MouseEvent, path: string) => {
        e.stopPropagation();
        const newOpen = openFiles.filter(f => f !== path);
        setOpenFiles(newOpen);

        if (activeFile === path) {
            if (newOpen.length > 0) {
                const last = newOpen[newOpen.length - 1];
                setActiveFile(last);
                setFileContent(fileContents[last] || '');
            } else {
                setActiveFile(null);
                setFileContent('');
            }
        }
        // Optional: clear cache to free memory? 
        // setFileContents(prev => { const n = {...prev}; delete n[path]; return n; });
    };

    const handleDelete = (e: React.MouseEvent, path: string) => {
        e.stopPropagation();
        if (readOnly) return;
        setFileToDelete(path);
    };

    const confirmDelete = async () => {
        if (!containerId || !fileToDelete || readOnly) return;

        try {
            await axios.delete(`${API_URL}/runner/files/${containerId}/item`, {
                params: { path: fileToDelete }
            });
            fetchFiles(containerId);
            if (activeFile === fileToDelete) {
                handleCloseTab({ stopPropagation: () => { } } as any, fileToDelete);
            }
        } catch (error) {
            console.error('Failed to delete item:', error);
        } finally {
            setFileToDelete(null);
        }
    };

    const handleSave = async () => {
        if (!containerId || !activeFile || readOnly) return;

        setIsSaving(true);
        try {
            await axios.post(`${API_URL}/runner/files/${containerId}/content`, {
                path: activeFile,
                content: fileContent
            });
        } catch (error) {
            console.error('Failed to save file:', error);
        } finally {
            setIsSaving(false);
        }
    };

    const handleCreateItem = async () => {
        if (!containerId || !newItemName || readOnly) return;

        try {
            if (isCreatingFile) {
                await axios.post(`${API_URL}/runner/files/${containerId}/content`, {
                    path: newItemName,
                    content: ''
                });
            } else if (isCreatingFolder) {
                await axios.post(`${API_URL}/runner/files/${containerId}/directory`, {
                    path: newItemName
                });
            }

            setNewItemName('');
            setIsCreatingFile(false);
            setIsCreatingFolder(false);
            fetchFiles(containerId);
        } catch (error) {
            console.error('Failed to create item:', error);
        }
    };

    const [stats, setStats] = useState<{ cpu_percent: number; memory_percent: number; memory_usage_mb: number } | null>(null);
    const [statsHistory, setStatsHistory] = useState<{ cpu: number; ram: number; timestamp: number }[]>([]);

    // Connect to stats WebSocket
    useEffect(() => {
        if (!containerId) return;

        const ws = new WebSocket(`${WS_URL}/runner/ws/${containerId}`);

        ws.onmessage = (event) => {
            try {
                const message = JSON.parse(event.data);
                if (message.type === 'stats') {
                    setStats(message.data);
                    setStatsHistory(prev => {
                        const newState = [...prev, {
                            cpu: message.data.cpu_percent,
                            ram: message.data.memory_percent,
                            timestamp: Date.now()
                        }];
                        return newState.slice(-60); // Keep last 60 points (longer history)
                    });
                }
            } catch (e) {
                console.error('Failed to parse stats:', e);
            }
        };

        return () => {
            ws.close();
        };
    }, [containerId]);

    // Detailed Time Series Chart Component
    const TimeSeriesChart = ({
        data,
        color,
        height = 80,
        label,
        value,
        threshold = 80
    }: {
        data: { value: number, timestamp: number }[],
        color: string,
        height?: number,
        label?: string,
        value?: string,
        threshold?: number
    }) => {
        const width = 100; // SVG coordinate space percentage
        const max = 100;
        const plotData = data.length < 2 ? [{ value: 0, timestamp: Date.now() }, ...data] : data;

        const points = plotData.map((d, i) => {
            const x = (i / (plotData.length - 1)) * width;
            const y = height - (Math.min(d.value, max) / max) * height;
            return `${x},${y}`;
        }).join(' ');

        // Format timestamps for X-axis (Start, Middle, End)
        const formatTime = (ts: number) => {
            const date = new Date(ts);
            return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}:${date.getSeconds().toString().padStart(2, '0')}`;
        };

        const startTime = plotData.length > 0 ? formatTime(plotData[0].timestamp) : '';
        const endTime = plotData.length > 0 ? formatTime(plotData[plotData.length - 1].timestamp) : '';

        // Calculate Threshold Y position
        const thresholdY = height - (threshold / max) * height;

        return (
            <div className="flex flex-col gap-2 w-full select-none">
                {/* Header */}
                <div className="flex items-center justify-between px-1">
                    <span className="text-[11px] font-bold text-text-primary tracking-tight">
                        {label}
                    </span>
                    <span className="text-[11px] font-mono font-bold" style={{ color }}>
                        {value}
                    </span>
                </div>

                {/* Chart Container */}
                <div className="relative w-full bg-surface-subtle/50 border border-border/50 rounded p-2" style={{ height: height + 24 }}>
                    <div className="relative w-full h-full">
                        {/* Y-Axis Labels (Absolute positioned on left) */}
                        <div className="absolute left-0 top-0 bottom-6 flex flex-col justify-between text-[9px] text-text-secondary font-mono pointer-events-none z-10 w-6">
                            <span>100</span>
                            <span>50</span>
                            <span>0</span>
                        </div>

                        {/* Main SVG Graph */}
                        <div className="absolute left-7 right-0 top-0 bottom-4">
                            <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" className="overflow-visible">
                                {/* Grid Lines */}
                                <line x1="0" y1="0" x2="100" y2="0" stroke="currentColor" className="text-border/30" strokeWidth="0.5" strokeDasharray="2 2" />
                                <line x1="0" y1={height / 2} x2="100" y2={height / 2} stroke="currentColor" className="text-border/30" strokeWidth="0.5" strokeDasharray="2 2" />
                                <line x1="0" y1={height} x2="100" y2={height} stroke="currentColor" className="text-border/30" strokeWidth="0.5" />

                                {/* Threshold Line (SLA) */}
                                <line
                                    x1="0" y1={thresholdY}
                                    x2="100" y2={thresholdY}
                                    stroke="#ef4444"
                                    strokeWidth="0.5"
                                    strokeDasharray="2 1"
                                    opacity="0.7"
                                />
                                <text x="102" y={thresholdY + 2} fontSize="4" fill="#ef4444" opacity="0.7">SLA</text>

                                {/* Area Fill */}
                                <defs>
                                    <linearGradient id={`chart-grad-${color.replace('#', '')}`} x1="0%" y1="0%" x2="0%" y2="100%">
                                        <stop offset="0%" style={{ stopColor: color, stopOpacity: 0.2 }} />
                                        <stop offset="100%" style={{ stopColor: color, stopOpacity: 0.0 }} />
                                    </linearGradient>
                                </defs>
                                <polygon
                                    fill={`url(#chart-grad-${color.replace('#', '')})`}
                                    points={`0,${height} ${points} ${width},${height}`}
                                />

                                {/* Line Trend */}
                                <polyline
                                    fill="none"
                                    stroke={color}
                                    strokeWidth="1"
                                    points={points}
                                    vectorEffect="non-scaling-stroke"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </div>

                        {/* X-Axis Labels */}
                        <div className="absolute left-7 right-0 bottom-0 flex justify-between text-[9px] text-text-secondary font-mono pt-1 border-t border-border/30">
                            <span>{startTime}</span>
                            <span>{endTime}</span>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [isTerminalReady, setIsTerminalReady] = useState(false);
    const [isDisconnected, setIsDisconnected] = useState(false);

    // Initialize terminal
    useEffect(() => {
        if (!containerId || readOnly) return;

        // Reset states
        setIsTerminalReady(false);
        setIsDisconnected(false);

        const term = new Terminal({
            cursorBlink: true,
            theme: {
                background: '#1e1e1e',
                foreground: '#d4d4d4',
                cursor: '#ffffff',
                selectionBackground: '#264f78',
                black: '#000000',
                red: '#cd3131',
                green: '#0dbc79',
                yellow: '#e5e510',
                blue: '#2472c8',
                magenta: '#bc3fbc',
                cyan: '#11a8cd',
                white: '#e5e5e5',
                brightBlack: '#666666',
                brightRed: '#f14c4c',
                brightGreen: '#23d18b',
                brightYellow: '#f5f543',
                brightBlue: '#3b8eea',
                brightMagenta: '#d670d6',
                brightCyan: '#29b8db',
                brightWhite: '#e5e5e5'
            },
            fontSize: 13,
            fontFamily: 'Menlo, Monaco, "Courier New", monospace',
            allowProposedApi: true
        });

        const fitAddon = new FitAddon();
        term.loadAddon(fitAddon);

        const terminalElement = document.getElementById('terminal');
        if (terminalElement) {
            term.open(terminalElement);

            // Ensure click-to-focus
            terminalElement.addEventListener('click', () => {
                term.focus();
            });

            fitAddon.fit();
            setTerminalInstance(term);

            // Connect WebSocket
            const ws = new WebSocket(`${WS_URL}/runner/ws/terminal/${containerId}`);
            let pingInterval: NodeJS.Timeout;

            ws.onopen = () => {
                setIsDisconnected(false);
                // Start heartbeat (15s to be safe against aggressive proxies)
                pingInterval = setInterval(() => {
                    if (ws.readyState === WebSocket.OPEN) {
                        ws.send(JSON.stringify({ type: 'ping' }));
                    }
                }, 15000);

                // Send initial resize
                const dims = fitAddon.proposeDimensions();
                if (dims) {
                    ws.send(JSON.stringify({
                        type: 'resize',
                        cols: dims.cols,
                        rows: dims.rows
                    }));
                }
            };

            ws.onclose = () => {
                setIsDisconnected(true);
                setIsTerminalReady(false);
            };

            ws.onerror = () => {
                setIsDisconnected(true);
            };

            ws.onmessage = (event) => {
                try {
                    const msg = JSON.parse(event.data);

                    if (msg.type === 'ready') {
                        setIsTerminalReady(true);
                    } else if (msg.type === 'output') {
                        term.write(msg.data);
                    } else if (msg.type === 'pong') {
                        // Alive
                    }
                } catch (e) {
                    // Only write to terminal if it doesn't look like a JSON protocol message
                    // This prevents raw JSON from showing up if the frontend/backend are out of sync
                    if (typeof event.data === 'string' && !event.data.trim().startsWith('{')) {
                        term.write(event.data);
                    }
                }
            };

            term.onData((data) => {
                if (ws.readyState === WebSocket.OPEN) {
                    ws.send(JSON.stringify({ type: 'input', data }));
                }
            });

            // Handle resize
            const handleResize = () => {
                fitAddon.fit();
                const dims = fitAddon.proposeDimensions();
                if (dims && ws.readyState === WebSocket.OPEN) {
                    ws.send(JSON.stringify({
                        type: 'resize',
                        cols: dims.cols,
                        rows: dims.rows
                    }));
                }
            };
            window.addEventListener('resize', handleResize);

            return () => {
                clearInterval(pingInterval);
                ws.close();
                term.dispose();
                window.removeEventListener('resize', handleResize);
                setIsTerminalReady(false);
            };
        }
    }, [containerId, readOnly]);

    const getFileIcon = (filename: string) => {
        const ext = filename.split('.').pop()?.toLowerCase();
        switch (ext) {
            case 'tf': return <FileCode size={14} className="text-purple-400" />;
            case 'tfvars': return <FileCode size={14} className="text-yellow-400" />;
            case 'json': return <FileJson size={14} className="text-yellow-300" />;
            case 'js':
            case 'jsx': return <FileCode size={14} className="text-yellow-300" />;
            case 'ts':
            case 'tsx': return <FileCode size={14} className="text-blue-400" />;
            case 'css': return <FileCode size={14} className="text-blue-300" />;
            case 'html': return <FileCode size={14} className="text-orange-400" />;
            case 'md': return <FileText size={14} className="text-blue-200" />;
            case 'py': return <FileCode size={14} className="text-blue-500" />;
            case 'png':
            case 'jpg':
            case 'jpeg':
            case 'gif': return <ImageIcon size={14} className="text-purple-300" />;
            default: return <File size={14} className="text-gray-400" />;
        }
    };

    const renderTree = (nodes: FileNode[], depth: number = 0) => {
        // Filter nodes based on hidden state
        const filteredNodes = nodes.filter(node =>
            showHiddenFiles || !node.name.startsWith('.')
        );

        if (depth === 0 && filteredNodes.length === 0) {
            return (
                <div className="flex flex-col items-center justify-center p-8 text-center text-text-secondary">
                    <p className="text-xs">No files found</p>
                    {!readOnly && (
                        <button
                            onClick={() => handleMenuAction('new-file')}
                            className="mt-2 text-xs text-primary hover:underline"
                        >
                            Create File
                        </button>
                    )}
                </div>
            );
        }

        return filteredNodes.map(node => (
            <div key={node.path}>
                <div
                    className={`flex items-center gap-2 px-2 py-1 cursor-pointer hover:bg-surface-hover rounded group ${activeFile === node.path ? 'bg-surface-active text-primary' : ''
                        }`}
                    onClick={() => handleFileClick(node)}
                    onContextMenu={(e) => handleContextMenu(e, node)}
                    style={{ paddingLeft: (depth * 12) + 8 }}
                >
                    {node.type === 'directory' ? (
                        expandedFolders.has(node.path) ? (
                            <ChevronDown size={14} className="text-text-secondary" />
                        ) : (
                            <ChevronRight size={14} className="text-text-secondary" />
                        )
                    ) : (
                        <span className="w-3.5" /> // Spacer for alignment
                    )}

                    {node.type === 'directory' ? (
                        <Folder size={14} className="text-blue-400" />
                    ) : (
                        getFileIcon(node.name)
                    )}

                    <span className="flex-1 truncate">{node.name}</span>

                    {!readOnly && (
                        <button
                            onClick={(e) => handleDelete(e, node.path)}
                            className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-500/20 hover:text-red-400 rounded transition-all"
                            title="Delete"
                        >
                            <Trash2 size={12} />
                        </button>
                    )}
                </div>
                {node.type === 'directory' && expandedFolders.has(node.path) && node.children && (
                    <div>{renderTree(node.children, depth + 1)}</div>
                )}
            </div>
        ));
    };

    const containerClasses = variant === 'embedded'
        ? "flex h-full bg-background font-mono text-sm relative"
        : "flex h-full bg-background font-mono text-sm border rounded-lg overflow-hidden shadow-sm relative";

    const [terminalHeight, setTerminalHeight] = useState(192); // Default h-48 (192px)
    const [isResizingTerminal, setIsResizingTerminal] = useState(false);

    const startResizingTerminal = useCallback((e: React.MouseEvent) => {
        e.preventDefault();
        setIsResizingTerminal(true);
    }, []);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!isResizingTerminal) return;
            const newHeight = window.innerHeight - e.clientY;
            // Min height 32px (header), max height 80% of screen
            setTerminalHeight(Math.max(32, Math.min(newHeight, window.innerHeight * 0.8)));
        };

        const handleMouseUp = () => {
            setIsResizingTerminal(false);
            // Trigger fit on terminal when resize ends
            if (terminalInstance) {
                // We need to wait a bit for the layout to update
                setTimeout(() => {
                    // @ts-ignore - fitAddon is not exposed directly but we can trigger a resize event or re-fit if we had access
                    window.dispatchEvent(new Event('resize'));
                    // Re-fit explicitly if possible, otherwise existing resize listener handles it
                }, 50);
            }
        };

        if (isResizingTerminal) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
        }

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isResizingTerminal, terminalInstance]);

    useEffect(() => {
        if (isTerminalOpen && terminalInstance) {
            setTimeout(() => window.dispatchEvent(new Event('resize')), 100);
        }
    }, [terminalHeight, isTerminalOpen, terminalInstance]);

    // Force show editor state
    const [forceShowEditor, setForceShowEditor] = useState(false);
    const [showBypass, setShowBypass] = useState(false);

    // Determine if we should show loading state (logic)
    const shouldShowLoading = !forceShowEditor && (isLoading || (typeof isReady !== 'undefined' && !isReady) || (!readOnly && !isTerminalReady && !isDisconnected));

    // Actual display state with delay
    const [showLoader, setShowLoader] = useState(true);

    useEffect(() => {
        if (shouldShowLoading) {
            setShowLoader(true);
            // Reset bypass state when loading starts
            setShowBypass(false);

            // Show bypass button after 15 seconds of loading
            const timer = setTimeout(() => {
                setShowBypass(true);
            }, 15000);
            return () => clearTimeout(timer);
        } else {
            // Keep loader for a moment to show 100% or transition smoothly
            const timer = setTimeout(() => {
                setShowLoader(false);
            }, 500);
            return () => clearTimeout(timer);
        }
    }, [shouldShowLoading]);

    // Loading status text helper
    const getLoadingText = () => {
        if (loadingProgress < 30) return "Initializing container...";
        if (loadingProgress < 60) return "Starting environment...";
        if (loadingProgress < 90) return "Cloning repository...";
        if (shouldShowLoading) return "Finalizing setup...";
        return "Ready!";
    };

    const [contextMenu, setContextMenu] = useState<{ x: number, y: number, node: FileNode } | null>(null);

    const handleContextMenu = (e: React.MouseEvent, node: FileNode) => {
        e.preventDefault();
        setContextMenu({ x: e.clientX, y: e.clientY, node });
    };

    const handleMenuAction = async (action: 'new-file' | 'new-folder' | 'rename' | 'delete') => {
        if (!contextMenu || !containerId) return;
        const { node } = contextMenu;
        setContextMenu(null);

        try {
            switch (action) {
                case 'new-file': {
                    const name = window.prompt("Enter file name:");
                    if (!name) return;
                    await axios.post(`${API_URL}/runner/files/${containerId}/content`, {
                        path: `${node.path}/${name}`,
                        content: ''
                    });
                    fetchFiles(containerId);
                    break;
                }
                case 'new-folder': {
                    const name = window.prompt("Enter folder name:");
                    if (!name) return;
                    await axios.post(`${API_URL}/runner/files/${containerId}/directory`, {
                        path: `${node.path}/${name}`
                    });
                    fetchFiles(containerId);
                    break;
                }
                case 'rename': {
                    const newName = window.prompt("Enter new name:", node.name);
                    if (!newName || newName === node.name) return;
                    const parentPath = node.path.substring(0, node.path.lastIndexOf('/'));
                    const newPath = parentPath ? `${parentPath}/${newName}` : newName;

                    await axios.post(`${API_URL}/runner/files/${containerId}/move`, {
                        old_path: node.path,
                        new_path: newPath
                    });
                    fetchFiles(containerId);
                    break;
                }
                case 'delete': {
                    if (!window.confirm(`Delete ${node.name}?`)) return;
                    await axios.delete(`${API_URL}/runner/files/${containerId}/item`, {
                        params: { path: node.path }
                    });
                    fetchFiles(containerId);
                    if (activeFile === node.path) {
                        handleCloseTab({ stopPropagation: () => { } } as any, node.path);
                    }
                    break;
                }
            }
        } catch (error) {
            console.error('Context menu action failed:', error);
            // Could add toast here if available context
        }
    };

    const handleEditorDidMount: OnMount = (editor) => {
        editorRef.current = editor;
    };

    const handleEditorChange = (value: string | undefined) => {
        const val = value || '';
        setFileContent(val);
        if (activeFile) {
            setFileContents(prev => ({ ...prev, [activeFile]: val }));
        }
        if (onChange) onChange(val);
    };

    const getLanguageFromPath = (path: string): string => {
        if (path.endsWith('.js') || path.endsWith('.jsx')) return 'javascript';
        if (path.endsWith('.ts') || path.endsWith('.tsx')) return 'typescript';
        if (path.endsWith('.json')) return 'json';
        if (path.endsWith('.html')) return 'html';
        if (path.endsWith('.css')) return 'css';
        if (path.endsWith('.py')) return 'python';
        if (path.endsWith('.tf')) return 'hcl'; // Monaco supports 'hcl' or basic 'shell' if not found
        if (path.endsWith('.md')) return 'markdown';
        return 'plaintext';
    };

    return (
        <div className={containerClasses}>
            {/* Context Menu */}
            {contextMenu && (
                <div
                    className="fixed z-50 bg-white border border-gray-200 rounded-lg shadow-xl py-1 w-40 flex flex-col text-sm text-gray-800"
                    style={{ top: contextMenu.y, left: contextMenu.x }}
                    onMouseLeave={() => setContextMenu(null)}
                >
                    {contextMenu.node.type === 'directory' && (
                        <>
                            <button onClick={() => handleMenuAction('new-file')} className="text-left px-3 py-1.5 hover:bg-gray-100 flex items-center gap-2">
                                <FilePlus size={14} /> New File
                            </button>
                            <button onClick={() => handleMenuAction('new-folder')} className="text-left px-3 py-1.5 hover:bg-gray-100 flex items-center gap-2">
                                <FolderPlus size={14} /> New Folder
                            </button>
                            <div className="h-px bg-gray-100 my-1" />
                        </>
                    )}
                    <button onClick={() => handleMenuAction('rename')} className="text-left px-3 py-1.5 hover:bg-gray-100 flex items-center gap-2">
                        <Edit2 size={14} /> Rename
                    </button>
                    <button onClick={() => handleMenuAction('delete')} className="text-left px-3 py-1.5 hover:bg-red-50 text-red-600 flex items-center gap-2">
                        <Trash2 size={14} /> Delete
                    </button>
                </div>
            )}

            {/* Disconnected Overlay */}
            {isDisconnected && !readOnly && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm z-50">
                    <div className="bg-surface p-6 rounded-lg border border-red-500/30 shadow-xl flex flex-col items-center">
                        <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center mb-4">
                            <RefreshCw className="text-red-500" size={24} />
                        </div>
                        <h3 className="text-lg font-semibold text-text-primary mb-2">Connection Lost</h3>
                        <p className="text-sm text-text-secondary mb-6 text-center max-w-xs">
                            The terminal connection was lost. Please refresh to reconnect.
                        </p>
                        <button
                            onClick={() => window.location.reload()}
                            className="px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded-md text-sm font-medium transition-colors"
                        >
                            Reload Page
                        </button>
                    </div>
                </div>
            )}

            {showLoader && !isDisconnected && (
                <LoadingScreen
                    message={getLoadingText()}
                    progress={loadingProgress}
                    showBypass={showBypass}
                    onBypass={() => setForceShowEditor(true)}
                />
            )}

            {/* File Explorer */}
            <div className="w-64 border-r bg-surface-subtle flex flex-col">
                <div className="p-3 border-b font-semibold text-xs text-text-secondary uppercase tracking-wider flex items-center justify-between">
                    <span>Explorer</span>
                    {!readOnly && (
                        <div className="flex items-center gap-1">
                            <button
                                onClick={() => setShowHiddenFiles(!showHiddenFiles)}
                                className={`p-1 hover:bg-surface-hover rounded ${showHiddenFiles ? 'text-primary bg-primary/10' : 'text-text-secondary'}`}
                                title={showHiddenFiles ? "Hide Hidden Files" : "Show Hidden Files"}
                            >
                                {showHiddenFiles ? <Eye size={14} /> : <EyeOff size={14} />}
                            </button>
                            <button
                                onClick={() => { setIsCreatingFile(true); setIsCreatingFolder(false); }}
                                className="p-1 hover:bg-surface-hover rounded"
                                title="New File"
                            >
                                <FilePlus size={14} />
                            </button>
                            <button
                                onClick={() => { setIsCreatingFolder(true); setIsCreatingFile(false); }}
                                className="p-1 hover:bg-surface-hover rounded"
                                title="New Folder"
                            >
                                <FolderPlus size={14} />
                            </button>
                            <button
                                onClick={() => containerId && fetchFiles(containerId)}
                                className="p-1 hover:bg-surface-hover rounded"
                                title="Refresh"
                            >
                                <RefreshCw size={14} />
                            </button>
                            <button
                                className="p-1 hover:bg-surface-hover rounded"
                                title="Collapse All"
                            >
                                <Minimize2 size={14} />
                            </button>
                        </div>
                    )}
                </div>

                <div className="flex-1 overflow-y-auto p-2">
                    {/* Creation Input */}
                    {(isCreatingFile || isCreatingFolder) && (
                        <div className="flex items-center gap-2 px-2 py-1 mb-2">
                            {isCreatingFile ? <File size={14} /> : <Folder size={14} />}
                            <input
                                autoFocus
                                type="text"
                                value={newItemName}
                                onChange={(e) => setNewItemName(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') handleCreateItem();
                                    if (e.key === 'Escape') {
                                        setIsCreatingFile(false);
                                        setIsCreatingFolder(false);
                                        setNewItemName('');
                                    }
                                }}
                                onBlur={() => {
                                    setIsCreatingFile(false);
                                    setIsCreatingFolder(false);
                                    setNewItemName('');
                                }}
                                className="flex-1 bg-surface border border-primary rounded px-1 text-xs outline-none"
                                placeholder={isCreatingFile ? "filename.ext" : "foldername"}
                            />
                        </div>
                    )}

                    {renderTree(files)}
                </div>

                {/* Container Stats Footer */}
                {stats && (
                    <div className="px-3 py-4 border-t bg-surface-subtle/50 border-border/50 backdrop-blur-[2px]">
                        <div className="flex flex-col gap-4">
                            {/* Graphs */}
                            <div className="flex flex-col gap-6">
                                <TimeSeriesChart
                                    label="Average CPU Consumption"
                                    value={`${stats.cpu_percent.toFixed(1)}%`}
                                    data={statsHistory.map(s => ({ value: s.cpu, timestamp: s.timestamp }))}
                                    color="#3b82f6" // Blue-500
                                    height={60}
                                    threshold={80}
                                />
                                <TimeSeriesChart
                                    label="Memory Usage"
                                    value={`${stats.memory_percent.toFixed(1)}%`}
                                    data={statsHistory.map(s => ({ value: s.ram, timestamp: s.timestamp }))}
                                    color="#8b5cf6" // Violet-500
                                    height={60}
                                    threshold={90}
                                />
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Editor Area */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Tabs/Toolbar */}
                <div className="flex items-center justify-between border-b bg-surface overflow-x-auto min-h-[36px]">
                    <div className="flex items-center">
                        {openFiles.map(file => (
                            <div
                                key={file}
                                className={`
                                flex items-center gap-2 px-3 py-2 text-xs border-r cursor-pointer min-w-[100px] max-w-[200px] h-full group
                                ${activeFile === file ? 'bg-background text-primary font-medium border-t-2 border-t-primary' : 'bg-surface hover:bg-surface-hover text-text-secondary'}
                            `}
                                onClick={() => {
                                    setActiveFile(file);
                                    setFileContent(fileContents[file] || '');
                                }}
                            >
                                {getFileIcon(file)}
                                <span className="truncate flex-1" title={file}>{file.split('/').pop()}</span>
                                <button
                                    onClick={(e) => handleCloseTab(e, file)}
                                    className="p-0.5 hover:bg-surface-active rounded-sm opacity-0 group-hover:opacity-100 hover:text-text-primary"
                                >
                                    <Trash2 size={10} className="transform rotate-45" />
                                    <span className="text-sm leading-none">×</span>
                                </button>
                            </div>
                        ))}
                        {openFiles.length === 0 && (
                            <div className="px-4 py-2 text-xs text-text-secondary italic">No open files</div>
                        )}
                    </div>
                    <div className="flex items-center gap-2 px-2 bg-surface">
                        {isSaving && <span className="text-xs text-text-secondary mr-2">Saving...</span>}
                        <div className="flex items-center gap-2">
                            {/* Stats Display */}

                            {!readOnly && (
                                <>
                                    <button
                                        onClick={handleSave}
                                        className="p-1.5 hover:bg-surface-hover rounded text-text-secondary hover:text-text"
                                        title="Save (Cmd+S)"
                                    >
                                        <Save size={16} />
                                    </button>
                                    <button
                                        onClick={() => setIsTerminalOpen(!isTerminalOpen)}
                                        className={`p-1.5 hover:bg-surface-hover rounded ${isTerminalOpen ? 'text-primary' : 'text-text-secondary'}`}
                                        title="Toggle Terminal"
                                    >
                                        <TerminalIcon size={16} />
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                {/* Monaco Editor */}
                <div className="flex-1 overflow-hidden relative">
                    <Editor
                        height="100%"
                        language={activeFile ? getLanguageFromPath(activeFile) : 'plaintext'}
                        theme="vs-dark"
                        value={fileContent}
                        onChange={handleEditorChange}
                        onMount={handleEditorDidMount}
                        options={{
                            minimap: { enabled: true },
                            automaticLayout: true,
                            readOnly: readOnly,
                            fontSize: 13,
                        }}
                    />
                </div>

                {/* Terminal Pane */}
                {!readOnly && (
                    <div
                        className={`border-t bg-[#1e1e1e] flex flex-col transition-all duration-75 ease-out`}
                        style={{ height: isTerminalOpen ? terminalHeight : 32 }}
                    >
                        {/* Resizer Handle */}
                        <div
                            className="h-1 bg-[#3d3d3d] hover:bg-blue-500 cursor-ns-resize w-full absolute -mt-1 z-10"
                            onMouseDown={startResizingTerminal}
                        />

                        <div className="flex items-center justify-between px-4 py-1 bg-[#2d2d2d] border-b border-[#3d3d3d] shrink-0 h-8 relative">
                            <div
                                className="flex items-center gap-2 cursor-pointer"
                                onClick={() => setIsTerminalOpen(!isTerminalOpen)}
                            >
                                <span className="text-xs font-semibold text-gray-300">TERMINAL</span>
                                {isTerminalOpen ? <ChevronDown size={14} className="text-gray-300" /> : <ChevronRight size={14} className="text-gray-300" />}
                            </div>
                            <button onClick={() => setIsTerminalOpen(false)}>
                                <Minimize2 size={14} className="text-gray-300" />
                            </button>
                        </div>
                        <div
                            id="terminal"
                            className={`flex-1 overflow-hidden p-2 ${!isTerminalOpen ? 'hidden' : ''}`}
                        />
                    </div>
                )}
            </div>
            {/* Delete Confirmation Modal */}
            <ConfirmationModal
                isOpen={!!fileToDelete}
                onClose={() => setFileToDelete(null)}
                onConfirm={confirmDelete}
                title="Delete Item?"
                message={`Are you sure you want to delete "${fileToDelete}"? This action cannot be undone.`}
                confirmText="Delete"
                variant="danger"
            />
        </div >
    );
};
