import { useEffect } from 'react';

interface KeyboardShortcutsProps {
    onUndo?: () => void;
    onRedo?: () => void;
    onDelete?: () => void;
    onZoomIn?: () => void;
    onZoomOut?: () => void;
    onFitView?: () => void;
    onEscape?: () => void;
    onShowHelp?: () => void;
    disabled?: boolean;
}

export const KeyboardShortcuts: React.FC<KeyboardShortcutsProps> = ({
    onUndo,
    onRedo,
    onDelete,
    onZoomIn,
    onZoomOut,
    onFitView,
    onEscape,
    onShowHelp,
    disabled = false
}) => {
    useEffect(() => {
        if (disabled) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            // Don't trigger shortcuts when typing in input fields
            const target = event.target as HTMLElement;
            if (
                target.tagName === 'INPUT' ||
                target.tagName === 'TEXTAREA' ||
                target.isContentEditable
            ) {
                // Allow Escape even in input fields
                if (event.key === 'Escape' && onEscape) {
                    onEscape();
                }
                return;
            }

            const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
            const modKey = isMac ? event.metaKey : event.ctrlKey;

            // Undo: Ctrl/Cmd + Z
            if (modKey && event.key === 'z' && !event.shiftKey && onUndo) {
                event.preventDefault();
                onUndo();
                return;
            }

            // Redo: Ctrl/Cmd + Shift + Z or Ctrl/Cmd + Y
            if (
                (modKey && event.key === 'z' && event.shiftKey) ||
                (modKey && event.key === 'y')
            ) {
                if (onRedo) {
                    event.preventDefault();
                    onRedo();
                }
                return;
            }

            // Delete: Delete or Backspace
            if ((event.key === 'Delete' || event.key === 'Backspace') && onDelete) {
                event.preventDefault();
                onDelete();
                return;
            }

            // Zoom In: Ctrl/Cmd + +
            if (modKey && (event.key === '+' || event.key === '=') && onZoomIn) {
                event.preventDefault();
                onZoomIn();
                return;
            }

            // Zoom Out: Ctrl/Cmd + -
            if (modKey && event.key === '-' && onZoomOut) {
                event.preventDefault();
                onZoomOut();
                return;
            }

            // Fit View: Ctrl/Cmd + 0
            if (modKey && event.key === '0' && onFitView) {
                event.preventDefault();
                onFitView();
                return;
            }

            // Escape: Close overlay / Deselect
            if (event.key === 'Escape' && onEscape) {
                onEscape();
                return;
            }

            // Show Help: ?
            if (event.key === '?' && onShowHelp) {
                event.preventDefault();
                onShowHelp();
                return;
            }
        };

        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [onUndo, onRedo, onDelete, onZoomIn, onZoomOut, onFitView, onEscape, onShowHelp, disabled]);

    return null; // This component doesn't render anything
};
