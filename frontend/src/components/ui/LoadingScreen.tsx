import React from 'react';
import { Loader2, ArrowRight } from 'lucide-react';

interface LoadingScreenProps {
    message: string;
    progress?: number;
    onBypass?: () => void;
    showBypass?: boolean;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
    message,
    progress,
    onBypass,
    showBypass
}) => {
    // Determine loading state for cleaner text updates
    // eslint-disable-next-line @typescript-eslint/no-unused-vars


    return (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-white">
            <div className="flex flex-col items-center max-w-sm w-full p-6 animate-in fade-in zoom-in-95 duration-500">

                {/* Minimal Spinner */}
                <div className="relative mb-6">
                    <Loader2 className="w-8 h-8 text-black animate-spin" strokeWidth={2.5} />
                </div>

                {/* Status Text - Clean Typography */}
                <h3 className="text-lg font-medium text-zinc-900 mb-2 text-center tracking-tight">
                    {message}
                </h3>

                <p className="text-sm text-zinc-500 mb-8 text-center">
                    Setting up environment...
                </p>

                {/* Minimal Progress Line */}
                {typeof progress === 'number' && (
                    <div className="w-full h-[2px] bg-zinc-100 rounded-full overflow-hidden mb-6">
                        <div
                            className="h-full bg-zinc-900 transition-all duration-500 ease-out"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                )}

                {/* Minimal Bypass Button */}
                {showBypass && onBypass && (
                    <button
                        onClick={onBypass}
                        className="mt-4 flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 transition-colors"
                    >
                        <span>Open Editor</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                )}
            </div>
        </div>
    );
};
