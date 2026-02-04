import React, { useEffect, useRef } from 'react';
import { Terminal as XTerm } from 'xterm';
import { FitAddon } from 'xterm-addon-fit';
import 'xterm/css/xterm.css';
import { WS_URL } from '../../services/api';

interface TerminalProps {
    containerId: string | null;
}

export const Terminal: React.FC<TerminalProps> = ({ containerId }) => {
    const terminalRef = useRef<HTMLDivElement>(null);
    const xtermRef = useRef<XTerm | null>(null);
    const wsRef = useRef<WebSocket | null>(null);
    const fitAddonRef = useRef<FitAddon | null>(null);

    useEffect(() => {
        if (!containerId || !terminalRef.current) return;

        // Initialize xterm
        const term = new XTerm({
            cursorBlink: true,
            theme: {
                background: '#1e1e1e',
                foreground: '#cccccc',
                cursor: '#ffffff',
                cursorAccent: '#000000', // Ensure contrast
            },
            cursorStyle: 'block',
            fontSize: 12,
            fontFamily: 'Menlo, Monaco, "Courier New", monospace',
            convertEol: true, // Important for proper line endings
        });

        const fitAddon = new FitAddon();
        term.loadAddon(fitAddon);
        fitAddonRef.current = fitAddon;

        term.open(terminalRef.current);
        term.focus(); // Ensure terminal has focus

        // Small delay to ensure container is sized
        setTimeout(() => {
            fitAddon.fit();
            term.focus();
        }, 100);

        xtermRef.current = term;

        // Connect WebSocket
        const ws = new WebSocket(`${WS_URL}/runner/ws/terminal/${containerId}`);
        wsRef.current = ws;

        term.onData((data) => {
            if (ws.readyState === WebSocket.OPEN) {
                ws.send(JSON.stringify({ type: 'input', data }));
                term.scrollToBottom(); // Always scroll to bottom on user input
            }
        });

        // Handle resize
        const handleResize = () => {
            fitAddon.fit();
            if (ws.readyState === WebSocket.OPEN) {
                const dims = fitAddon.proposeDimensions();
                if (dims) {
                    ws.send(JSON.stringify({
                        type: 'resize',
                        cols: dims.cols,
                        rows: dims.rows
                    }));
                }
            }
        };

        window.addEventListener('resize', handleResize);

        // Initial resize after connection
        ws.onopen = () => {
            term.write('\r\n\x1b[32mConnected to container terminal\x1b[0m\r\n$ ');
            handleResize();
        };

        ws.onmessage = (event) => {
            // Check if we are currently at the bottom before writing
            const buffer = term.buffer.active;
            const isAtBottom = buffer.viewportY >= buffer.baseY;

            term.write(event.data);

            // If we were at the bottom, stay at the bottom
            if (isAtBottom) {
                term.scrollToBottom();
            }
        };

        return () => {
            window.removeEventListener('resize', handleResize);
            ws.close();
            term.dispose();
        };
    }, [containerId]);

    // Re-fit when container size might change (e.g. toggle)
    useEffect(() => {
        const handleResize = () => fitAddonRef.current?.fit();
        // Observer for the container itself
        if (terminalRef.current) {
            const observer = new ResizeObserver(handleResize);
            observer.observe(terminalRef.current);
            return () => observer.disconnect();
        }
    }, []);

    return <div ref={terminalRef} className="h-full w-full bg-[#1e1e1e] pl-2 pt-2" />;
};
