import React, { useEffect, useState, useRef } from 'react';
import { Activity, Cpu, HardDrive } from 'lucide-react';
import { WS_URL } from '../../services/api';

interface ContainerStatsProps {
    containerId: string | null;
}

interface StatsData {
    cpu_percent: number;
    memory_percent: number;
    memory_usage_mb: number;
}

export const ContainerStats: React.FC<ContainerStatsProps & { variant?: 'default' | 'mini' }> = ({ containerId, variant = 'default' }) => {
    const [stats, setStats] = useState<StatsData | null>(null);
    const [status, setStatus] = useState<'disconnected' | 'connecting' | 'connected'>('disconnected');
    const wsRef = useRef<WebSocket | null>(null);
    const [history, setHistory] = useState<{ cpu: number[], memory: number[] }>({ cpu: [], memory: [] });

    useEffect(() => {
        if (!containerId) return;

        setStatus('connecting');
        const ws = new WebSocket(`${WS_URL}/runner/ws/${containerId}`);
        wsRef.current = ws;

        ws.onopen = () => {
            console.log('WebSocket connected');
            setStatus('connected');
        };

        ws.onmessage = (event) => {
            try {
                const message = JSON.parse(event.data);
                if (message.type === 'stats') {
                    setStats(message.data);
                    setHistory(prev => ({
                        cpu: [...prev.cpu, message.data.cpu_percent].slice(-20),
                        memory: [...prev.memory, message.data.memory_percent].slice(-20)
                    }));
                }
            } catch (e) {
                console.error('Failed to parse stats:', e);
            }
        };

        ws.onerror = (error) => {
            console.error('WebSocket error:', error);
            setStatus('disconnected');
        };

        ws.onclose = (e) => {
            console.log('WebSocket closed:', e.code, e.reason);
            setStatus('disconnected');
        };

        return () => {
            ws.close();
        };
    }, [containerId]);

    if (!containerId) return null;

    if (variant === 'mini') {
        return (
            <div className="p-3 border-t border-border bg-muted/10">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                        <Activity size={10} /> Runner Stats
                    </span>
                    <span className={`w-1.5 h-1.5 rounded-full ${status === 'connected' ? 'bg-green-500' : 'bg-yellow-500'}`} />
                </div>

                {stats ? (
                    <div className="space-y-2">
                        {/* CPU Sparkline-ish */}
                        <div className="space-y-1">
                            <div className="flex justify-between text-[10px] text-muted-foreground">
                                <span>CPU</span>
                                <span>{stats.cpu_percent.toFixed(1)}%</span>
                            </div>
                            <div className="h-6 flex items-end gap-0.5 h-full opacity-80">
                                {history.cpu.map((val, i) => (
                                    <div
                                        key={i}
                                        className="flex-1 bg-blue-500/50 rounded-sm"
                                        style={{ height: `${Math.max(val, 5)}%` }}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Memory Sparkline-ish */}
                        <div className="space-y-1">
                            <div className="flex justify-between text-[10px] text-muted-foreground">
                                <span>RAM</span>
                                <span>{stats.memory_usage_mb.toFixed(0)}MB</span>
                            </div>
                            <div className="h-6 flex items-end gap-0.5 h-full opacity-80">
                                {history.memory.map((val, i) => (
                                    <div
                                        key={i}
                                        className="flex-1 bg-purple-500/50 rounded-sm"
                                        style={{ height: `${Math.max(val, 5)}%` }}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="text-[10px] text-muted-foreground text-center py-2">
                        Connecting...
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className="p-4 border rounded-lg bg-card text-card-foreground shadow-sm space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="font-semibold text-sm flex items-center gap-2">
                    <Activity size={16} /> Container Stats
                </h3>
                <span className={`text-xs px-2 py-0.5 rounded-full ${status === 'connected' ? 'bg-green-500/20 text-green-500' : 'bg-yellow-500/20 text-yellow-500'
                    }`}>
                    {status}
                </span>
            </div>

            {stats && (
                <div className="space-y-3">
                    {/* CPU Usage */}
                    <div className="space-y-1">
                        <div className="flex justify-between text-xs text-muted-foreground">
                            <span className="flex items-center gap-1"><Cpu size={12} /> CPU</span>
                            <span>{stats.cpu_percent}%</span>
                        </div>
                        <div className="h-2 bg-secondary rounded-full overflow-hidden">
                            <div
                                className="h-full bg-blue-500 transition-all duration-500"
                                style={{ width: `${Math.min(stats.cpu_percent, 100)}%` }}
                            />
                        </div>
                    </div>

                    {/* Memory Usage */}
                    <div className="space-y-1">
                        <div className="flex justify-between text-xs text-muted-foreground">
                            <span className="flex items-center gap-1"><HardDrive size={12} /> Memory</span>
                            <span>{stats.memory_usage_mb} MB ({stats.memory_percent}%)</span>
                        </div>
                        <div className="h-2 bg-secondary rounded-full overflow-hidden">
                            <div
                                className="h-full bg-purple-500 transition-all duration-500"
                                style={{ width: `${Math.min(stats.memory_percent, 100)}%` }}
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
