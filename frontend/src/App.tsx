import { useState, useEffect, useCallback, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { PropertiesPanel } from './components/layout/PropertiesPanel';
import { CodeEditor } from './components/layout/CodeEditor';
import { FlowCanvas } from './components/flow/FlowCanvas';
import { type Node, applyNodeChanges, applyEdgeChanges } from 'reactflow';
import 'reactflow/dist/style.css';
import { PanelLeftClose, PanelLeft, PanelRight } from 'lucide-react';

import { Resizer } from './components/ui/Resizer';
import { parseTerraform } from './utils/terraformParser';
import { generateTerraform } from './utils/terraformGenerator';
// import { updateNodeReferences } from './utils/updateReferences';
import { useCollaborativeFlow } from './hooks/useCollaborativeFlow';
import { LifecycleToolbar } from './components/layout/LifecycleToolbar';
import { IssuesPanel, type LogEntry } from './components/layout/IssuesPanel';
import { projectService, api } from './services/api';

import { SEO } from './components/seo/SEO';

// Main App Component for Desktop/OSS Version
export default function App() {
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [shouldZoomToNode, setShouldZoomToNode] = useState(false);
  const [activeView, setActiveView] = useState<'design' | 'code'>('design');
  const [sidebarWidth, setSidebarWidth] = useState(300);
  const [propertiesPanelWidth, setPropertiesPanelWidth] = useState(360);
  const [isResizing, setIsResizing] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isPropertiesPanelCollapsed, setIsPropertiesPanelCollapsed] = useState(false);
  const [isMinimapVisible, setIsMinimapVisible] = useState(false);

  // Issues Panel State
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isIssuesPanelOpen, setIsIssuesPanelOpen] = useState(false);

  const addLog = useCallback((type: 'success' | 'error' | 'info', title: string, message?: string) => {
    const newLog: LogEntry = {
      id: crypto.randomUUID(),
      type,
      title,
      message,
      timestamp: Date.now()
    };
    setLogs(prev => [newLog, ...prev]);
    if (type === 'error') {
      setIsIssuesPanelOpen(true);
    }
  }, []);

  const { nodes, edges, updateNodes, updateEdges } = useCollaborativeFlow();
  const [terraformCode, setTerraformCode] = useState('');
  const [containerId, setContainerId] = useState<string | null>(null);
  const [currentProject, setCurrentProject] = useState<any | null>(null);
  const location = useLocation();
  const runnerStartedRef = useRef(false);
  const lastChangeSource = useRef<'user' | 'code' | 'graph'>('user');

  // Auto-start runner
  useEffect(() => {
    const pathParts = location.pathname.split('/');
    if (pathParts[1] === 'projects' && pathParts[2]) {
      const projectId = pathParts[2];

      projectService.getProject(projectId)
        .then(data => {
          console.log('Loaded project:', data);
          setCurrentProject(data);
        })
        .catch(err => {
          console.error('Failed to load project:', err);
          // Fallback
          setCurrentProject({
            id: projectId,
            name: projectId,
            owner_id: 0,
            data: {},
            is_public: false
          });
        });

      if (runnerStartedRef.current || containerId) return;
      runnerStartedRef.current = true;

      console.log('Auto-starting runner for project:', projectId);
      api.post('/runner/start', {
        project_id: projectId
      })
        .then(res => res.data)
        .then(data => {
          console.log('Runner started successfully:', data);
          setContainerId(data.container_id);
          addLog('info', 'Runner Started', `Container ID: ${data.container_id}`);
        })
        .catch(err => {
          console.error('Failed to auto-start runner:', err);
          addLog('error', 'Runner Failed to Start', String(err));
          runnerStartedRef.current = false;
        });
    }
  }, [location.pathname, addLog]);

  const onNodesChange = useCallback((changes: any) => {
    if (lastChangeSource.current === 'code') return;
    lastChangeSource.current = 'graph';
    const newNodes = applyNodeChanges(changes, nodes);
    updateNodes(newNodes);
  }, [nodes, updateNodes]);

  const onEdgesChange = useCallback((changes: any) => {
    const newEdges = applyEdgeChanges(changes, edges);
    updateEdges(newEdges);
  }, [edges, updateEdges]);

  const [isMainTfLoaded, setIsMainTfLoaded] = useState(false);
  const [isContainerReady, setIsContainerReady] = useState(false);

  // Poll for container readiness
  useEffect(() => {
    if (!containerId || isContainerReady) return;
    const pollReady = async () => {
      try {
        const response = await api.get(`/runner/files/${containerId}?path=.ready`);
        if (response.status === 200) {
          setIsContainerReady(true);
          addLog('success', 'Container Ready', 'Environment ready.');
        }
      } catch (error) { }
    };
    const interval = setInterval(pollReady, 1000);
    return () => clearInterval(interval);
  }, [containerId, isContainerReady, addLog]);

  // Fetch initial main.tf
  useEffect(() => {
    if (containerId && isContainerReady && !isMainTfLoaded) {
      api.get(`/runner/files/${containerId}/content?path=main.tf`)
        .then(res => res.data)
        .then(data => {
          setTerraformCode(data.content);
          setIsMainTfLoaded(true);
        })
        .catch(() => {
          setIsMainTfLoaded(true);
        });
    }
  }, [containerId, isContainerReady, isMainTfLoaded]);

  // Graph -> Code Sync
  useEffect(() => {
    if (lastChangeSource.current === 'code' || !isMainTfLoaded) return;

    try {
      const generatedFiles = generateTerraform(nodes, edges);
      const generatedMainTf = generatedFiles['main.tf'] || '';

      setTerraformCode(prevCode => {
        const startMarker = '# --- GENERATED BY CLOUDPAD START ---';
        const endMarker = '# --- GENERATED BY CLOUDPAD END ---';
        let newCode = prevCode || '';
        let updatedContent = '';

        if (newCode.includes(startMarker) && newCode.includes(endMarker)) {
          const startIndex = newCode.indexOf(startMarker);
          const endIndex = newCode.indexOf(endMarker) + endMarker.length;
          updatedContent = `${newCode.substring(0, startIndex)}${startMarker}\n${generatedMainTf}\n${endMarker}${newCode.substring(endIndex)}`;
        } else {
          updatedContent = `${newCode ? newCode + '\n\n' : ''}${startMarker}\n${generatedMainTf}\n${endMarker}`;
        }
        if (updatedContent !== prevCode) return updatedContent;
        return prevCode;
      });

      // Save auxiliary files logic removed for brevity in OSS initial cleanup
      // ... (add back if needed)
    } catch (e) { console.error(e); }
  }, [nodes, edges, isMainTfLoaded]);

  // Code -> Graph Sync
  useEffect(() => {
    if (lastChangeSource.current === 'graph' || !terraformCode) return;

    const timeout = setTimeout(() => {
      if (lastChangeSource.current === 'graph') {
        lastChangeSource.current = 'user';
        return;
      }
      lastChangeSource.current = 'code';
      try {
        const { nodes: newNodes } = parseTerraform(terraformCode);
        // Simple sync: replace/merge logic could be improved
        updateNodes(newNodes);
      } catch (e) { }
    }, 1000);
    return () => clearTimeout(timeout);
  }, [terraformCode]);

  // Save main.tf
  useEffect(() => {
    if (containerId && terraformCode) {
      const timeout = setTimeout(() => {
        api.post(`/runner/files/${containerId}/content`, {
          path: 'main.tf',
          content: terraformCode
        }).catch(() => { });
      }, 2000);
      return () => clearTimeout(timeout);
    }
  }, [containerId, terraformCode]);

  const handleResizeStart = () => setIsResizing(true);
  const handleResizeEnd = () => setIsResizing(false);
  const toggleSidebar = () => setIsSidebarCollapsed(!isSidebarCollapsed);

  const handleUpdateNode = (nodeId: string, data: any) => {
    updateNodes(nodes.map(node => node.id === nodeId ? { ...node, data: { ...node.data, ...data } } : node));
  };

  // Basic Reorder Helper for Properties Panel
  const handleReorderNodes = (newNodes: Node[]) => {
    updateNodes(newNodes);
  }

  return (
    <div className="flex flex-col h-full relative">
      <SEO title="Project Editor - Cloudpad OSS" description="Edit your infrastructure." />

      <Header
        activeView={activeView}
        onViewChange={setActiveView}
        onToggleProperties={() => setIsPropertiesPanelCollapsed(!isPropertiesPanelCollapsed)}
        isPropertiesPanelCollapsed={isPropertiesPanelCollapsed}
        showCollaboration={false}
      />

      {activeView === 'code' && (
        <div className="flex-1 overflow-hidden bg-gray-50 h-full">
          <CodeEditor
            code={terraformCode}
            onChange={setTerraformCode}
            containerId={containerId}
            readOnly={false}
            isReady={isContainerReady}
          />
        </div>
      )}

      {activeView === 'design' && (
        <div className="flex flex-1 overflow-hidden h-full">
          {!isSidebarCollapsed && (
            <>
              <Sidebar width={sidebarWidth} onToggleSidebar={toggleSidebar} />
              <Resizer direction="left" onResize={(w) => setSidebarWidth(Math.max(200, Math.min(w, 500)))} onResizeStart={handleResizeStart} onResizeEnd={handleResizeEnd} />
            </>
          )}

          <div className="flex-1 relative border-r border-gray-200" style={{ pointerEvents: isResizing ? 'none' : 'auto' }}>
            <button onClick={toggleSidebar} className="absolute left-4 bottom-4 z-10 p-2 bg-white border border-gray-200 rounded-md shadow-sm">
              {isSidebarCollapsed ? <PanelLeft size={18} /> : <PanelLeftClose size={18} />}
            </button>

            {isPropertiesPanelCollapsed && (
              <div className="absolute right-4 top-4 z-10">
                <LifecycleToolbar nodes={nodes} edges={edges} project={currentProject} onAddLog={addLog} containerId={containerId} onImport={() => { }} />
                <button onClick={() => setIsPropertiesPanelCollapsed(false)} className="ml-2 p-1.5 bg-white border rounded-md"><PanelRight size={18} /></button>
              </div>
            )}

            <FlowCanvas
              isVisible={true}
              onNodeSelect={setSelectedNode}
              nodes={nodes}
              edges={edges}
              setNodes={updateNodes}
              setEdges={updateEdges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              isMinimapVisible={isMinimapVisible}
              onToggleMinimap={() => setIsMinimapVisible(!isMinimapVisible)}
              selectedNode={selectedNode}
              shouldZoomToNode={shouldZoomToNode}
              onZoomComplete={() => setShouldZoomToNode(false)}
            />
          </div>

          {!isPropertiesPanelCollapsed && (
            <>
              <Resizer direction="right" onResize={(w) => setPropertiesPanelWidth(Math.max(250, Math.min(w, 800)))} onResizeStart={handleResizeStart} onResizeEnd={handleResizeEnd} />
              <PropertiesPanel
                selectedNode={selectedNode}
                nodes={nodes}
                edges={edges}
                width={propertiesPanelWidth}
                terraformCode={terraformCode}
                onTerraformCodeChange={setTerraformCode}
                onNodeSelect={(node) => { setSelectedNode(node); if (node) setShouldZoomToNode(true); }}
                onUpdateNode={handleUpdateNode}
                onDeleteNode={(nodeId) => updateNodes(nodes.filter(n => n.id !== nodeId))}
                onReorderNodes={handleReorderNodes}
                project={currentProject}
                onAddLog={addLog}
                containerId={containerId}
                onImport={() => { }}
              />
            </>
          )}
        </div>
      )}

      <IssuesPanel logs={logs} issues={[]} isOpen={isIssuesPanelOpen} onToggle={() => setIsIssuesPanelOpen(!isIssuesPanelOpen)} onClear={() => setLogs([])} />
    </div>
  );
}
