import React from 'react';
import {
    MousePointer2,
    ZoomIn,
    ZoomOut,
    Undo,
    Redo,
    Grid,
    Eye,
    EyeOff,
    Lasso,
    MessageSquare,
    ShieldAlert, // For Security Mode
} from 'lucide-react';

interface CanvasToolbarProps {
    onZoomIn?: () => void;
    onZoomOut?: () => void;
    onFitView?: () => void;
    onUndo?: () => void;
    onRedo?: () => void;
    onToggleMinimap?: () => void;
    isMinimapVisible?: boolean;
    onToggleLasso?: () => void;
    isLassoActive?: boolean;
    onToggleComments?: () => void;
    areCommentsVisible?: boolean;
    isReadOnly?: boolean;
    onToggleSecurity?: () => void; // New
    isSecurityMode?: boolean;      // New
}

export const CanvasToolbar: React.FC<CanvasToolbarProps> = ({
    onZoomIn,
    onZoomOut,
    onFitView,
    onUndo,
    onRedo,
    onToggleMinimap,
    isMinimapVisible,
    onToggleLasso,
    isLassoActive = false,
    onToggleComments,
    areCommentsVisible = true,
    isReadOnly = false,
    onToggleSecurity, // New
    isSecurityMode,   // New
}) => {
    const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
    const modKey = isMac ? '⌘' : 'Ctrl';

    return (
        <div style={{
            position: 'absolute',
            top: '20px',
            left: '20px',
            display: 'flex',
            gap: '12px',
            zIndex: 5
        }}>
            {/* Main Tools */}
            <div style={{
                backgroundColor: 'white',
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                padding: '4px',
                display: 'flex',
                gap: '4px'
            }}>
                <ToolbarButton icon={<MousePointer2 size={18} />} active={!isLassoActive} onClick={onToggleLasso} title="Select Mode" />
                <ToolbarButton icon={<Lasso size={18} />} active={isLassoActive} onClick={onToggleLasso} title="Lasso Selection" />
                <ToolbarButton icon={<ZoomIn size={18} />} onClick={onZoomIn} title={`Zoom In (${modKey}+)`} />
                <ToolbarButton icon={<ZoomOut size={18} />} onClick={onZoomOut} title={`Zoom Out (${modKey}-)`} />
                <ToolbarButton icon={<Undo size={18} />} onClick={onUndo} disabled={isReadOnly} title={`Undo (${modKey}Z)`} />
                <ToolbarButton icon={<Redo size={18} />} onClick={onRedo} disabled={isReadOnly} title={`Redo (${modKey}${isMac ? 'Shift' : ''}Z)`} />
            </div>

            {/* View Options */}
            <div style={{
                backgroundColor: 'white',
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                padding: '4px',
                display: 'flex',
                gap: '4px'
            }}>
                <ToolbarButton icon={<Grid size={18} />} onClick={onFitView} title={`Fit View (${modKey}0)`} />
                <ToolbarButton
                    icon={isMinimapVisible ? <Eye size={18} /> : <EyeOff size={18} />}
                    onClick={onToggleMinimap}
                    active={isMinimapVisible}
                    title="Toggle Minimap"
                />
                {/* Comments Toggle */}
                {onToggleComments && (
                    <ToolbarButton
                        icon={<MessageSquare size={18} />}
                        onClick={onToggleComments}
                        active={areCommentsVisible}
                        title="Toggle Comments"
                    />
                )}
                {/* Security Mode Toggle */}
                {onToggleSecurity && (
                    <div style={{ marginLeft: '4px', borderLeft: '1px solid #e2e8f0', paddingLeft: '4px' }}>
                        <ToolbarButton
                            icon={<ShieldAlert size={18} className={isSecurityMode ? "text-red-500" : ""} />}
                            onClick={onToggleSecurity}
                            active={isSecurityMode}
                            title="Toggle Risk View"
                        />
                    </div>
                )}
            </div>
        </div>
    );
};

const ToolbarButton: React.FC<{ icon: React.ReactNode, active?: boolean, onClick?: () => void, title?: string, disabled?: boolean }> = ({ icon, active, onClick, title, disabled }) => (
    <button
        onClick={onClick}
        title={title}
        disabled={disabled}
        style={{
            padding: '8px',
            borderRadius: '6px',
            color: disabled ? '#d4d4d8' : (active ? 'var(--color-primary)' : 'var(--color-text-secondary)'),
            backgroundColor: active ? 'var(--color-primary-light)' : 'transparent',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s',
            cursor: disabled ? 'not-allowed' : 'pointer',
            border: 'none',
            opacity: disabled ? 0.5 : 1
        }}
        className={disabled ? '' : "hover:bg-slate-100"}
    >
        {icon}
    </button>
);
