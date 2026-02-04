import React, { useState, useEffect } from 'react';
import { X, Play } from 'lucide-react';
import { toast } from 'sonner';

// Basic Script Step interface - matching the global one
export interface GuideStep {
    id: string;
    routePattern: string;
    title: string;
    description: string;
    targetSelector?: string; // CSS Selector to highlight
    actionType?: 'click' | 'input' | 'submit' | 'wait';
    videoSrc?: string; // URL for the step's specific video segment
    nextStepId?: string | null;
}

interface InteractiveGuideProps {
    steps: GuideStep[];
    currentStepId: string | null;
    onStepChange: (stepId: string) => void;
    onComplete: () => void;
    onClose: () => void;
}

export const InteractiveGuide: React.FC<InteractiveGuideProps> = ({ steps, currentStepId, onStepChange, onComplete, onClose }) => {

    const currentStepIndex = steps.findIndex(s => s.id === currentStepId);
    const currentStep = steps[currentStepIndex];

    const [isSpeaking, setIsSpeaking] = useState(false);
    const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(null);

    // Filter voice on mount
    useEffect(() => {
        const loadVoices = () => {
            const voices = window.speechSynthesis.getVoices();
            // Try to find a female, English voice
            // 'Google US English' is often female-sounding or 'Samantha'
            let selected = voices.find(v => v.name.includes('Google US English') || v.name.includes('Samantha'));
            if (!selected) selected = voices.find(v => v.lang.startsWith('en') && v.name.includes('Female'));
            if (!selected) selected = voices.find(v => v.lang.startsWith('en')); // Fallback
            setVoice(selected || null);
        };

        loadVoices();
        window.speechSynthesis.onvoiceschanged = loadVoices;
    }, []);

    // Check Route
    const location = window.location.pathname;
    const isRouteMatch = (pattern: string, path: string) => {
        // Normalize matching (ignore trailing slash)
        const cleanPath = path.endsWith('/') && path.length > 1 ? path.slice(0, -1) : path;
        const cleanPattern = pattern.endsWith('/') && pattern.length > 1 ? pattern.slice(0, -1) : pattern;

        if (cleanPattern === '*') return true;
        if (cleanPattern.includes(':')) {
            const base = cleanPattern.split('/:')[0];
            return cleanPath.startsWith(base);
        }
        return cleanPath === cleanPattern;
    };

    const isCorrectRoute = currentStep ? isRouteMatch(currentStep.routePattern, location) : false;

    console.log('[InteractiveGuide] Check', {
        currentStep: currentStep?.id,
        routePattern: currentStep?.routePattern,
        currentPath: location,
        isMatch: isCorrectRoute
    });

    // Audio Controls State
    const [isMuted, setIsMuted] = useState(false);
    // Fixed volume at 40% per requirement
    const volume = 0.4;

    // Auto-Open UI Logic
    useEffect(() => {
        if (!currentStep || !isCorrectRoute) return;

        const attemptAutoOpen = () => {
            // "Drag Resource" -> Ensure Storage category is open
            if (currentStep.id === 'drag-resource') {
                const storageHeader = document.getElementById('sidebar-category-Storage');
                // For toggle, we would need to know state. Assuming correct default state for now to avoid toggle wars.
                if (storageHeader) {
                    // console.log('Target category found:', storageHeader.id);
                }
            }

            // "AI Issues" -> Open Tools Menu
            if (currentStep.id === 'check-ai-issues') {
                const menuTrigger = document.getElementById('tools-menu-trigger');
                // Check if menu is already open by looking for the dropdown content
                // The dropdown render logic in LifecycleToolbar is: {showToolsMenu && ( ... )}
                // We can't easily see the React state, but we can look for the dropdown element if it has a unique ID or class
                // Or we can just click the trigger if we assume it starts closed when we arrive at this step.
                // Better: Check if the 'tools-issues-btn' is visible. If not, click trigger.
                const issuesBtn = document.getElementById('tools-issues-btn');

                if (menuTrigger && !issuesBtn) {
                    menuTrigger.click();
                }
            }
        };

        // Poll for elements to appear (e.g. after animation or load)
        const intervalId = setInterval(attemptAutoOpen, 500);

        // Try immediately
        attemptAutoOpen();

        // Clear after 3 seconds to stop annoying clicks
        const timeoutId = setTimeout(() => clearInterval(intervalId), 3000);

        return () => {
            clearInterval(intervalId);
            clearTimeout(timeoutId);
        };
    }, [currentStepId, isCorrectRoute]);

    // Audio Playback (File or TTS)
    useEffect(() => {
        if (!currentStep || !isCorrectRoute) return;

        if (isMuted) {
            console.log('[InteractiveGuide] Muted, skipping audio.');
            return;
        }

        let audio: HTMLAudioElement | null = null;
        let utterance: SpeechSynthesisUtterance | null = null;
        let playTimeout: NodeJS.Timeout | null = null;

        const handleComplete = () => {
            setIsSpeaking(false);
            if (currentStep.actionType === 'wait') {
                setTimeout(() => {
                    if (currentStep.nextStepId) onStepChange(currentStep.nextStepId);
                    else onComplete();
                }, 1000);
            }
        };

        const playTTS = () => {
            if (!window.speechSynthesis) {
                console.error('[InteractiveGuide] SpeechSynthesis API not supported.');
                return;
            }

            // Stop any previous speech safely
            window.speechSynthesis.cancel();

            if (isMuted) return;

            console.log('[InteractiveGuide] Preparing TTS:', currentStep.description);
            utterance = new SpeechSynthesisUtterance(currentStep.description);

            if (voice) utterance.voice = voice;
            utterance.rate = 1.1;
            utterance.pitch = 1.1;
            utterance.volume = volume;

            utterance.onstart = () => setIsSpeaking(true);
            utterance.onend = handleComplete;
            utterance.onerror = (e) => {
                // Ignore standard interruption errors
                if (e.error === 'canceled' || e.error === 'interrupted') {
                    setIsSpeaking(false);
                    return;
                }
                console.error('[InteractiveGuide] TTS Error:', e.error, e);
                setIsSpeaking(false);
            };

            // Small delay to ensure cancel completes
            playTimeout = setTimeout(() => {
                console.log('[InteractiveGuide] Speaking now...');
                window.speechSynthesis.speak(utterance!);
            }, 50);
        }

        // Check for 'audioSrc' property (dynamically added)
        const step = currentStep as any;
        if (step.audioSrc) {
            console.log('[InteractiveGuide] Attempting Audio File:', step.audioSrc);
            audio = new Audio(step.audioSrc);
            audio.volume = volume;
            audio.onplay = () => setIsSpeaking(true);
            audio.onended = handleComplete;

            // Critical: If audio fails (404, format, etc.), fallback to TTS
            audio.onerror = () => {
                console.warn('[InteractiveGuide] Audio file failed, falling back to TTS');
                playTTS();
            };

            audio.play().catch(e => {
                console.error("[InteractiveGuide] Audio playback exception:", e);
                // Fallback to TTS if play prevented (autoplay policy) or other immediate error
                playTTS();
            });
        }
        else {
            playTTS();
        }

        return () => {
            if (playTimeout) clearTimeout(playTimeout);
            if (audio) {
                audio.pause();
                audio = null;
            }
            if (utterance) {
                window.speechSynthesis.cancel();
            }
        };
    }, [currentStepId, isCorrectRoute, voice, isMuted, volume]);


    // Spotlight State
    const [spotlightRect, setSpotlightRect] = useState<DOMRect | null>(null);

    // Update Spotlight Position
    useEffect(() => {
        if (!currentStep?.targetSelector) {
            setSpotlightRect(null);
            return;
        }

        const updateRect = () => {
            const el = document.querySelector(currentStep.targetSelector!);
            if (el) {
                setSpotlightRect(el.getBoundingClientRect());
            }
        };

        updateRect();
        window.addEventListener('resize', updateRect);
        window.addEventListener('scroll', updateRect, true); // Capture scroll on any element

        return () => {
            window.removeEventListener('resize', updateRect);
            window.removeEventListener('scroll', updateRect, true);
        };
    }, [currentStep, isCorrectRoute]);

    // Action Listener & Drag Detection
    useEffect(() => {
        if (!currentStep || !currentStep.targetSelector || !isCorrectRoute) return;

        let element: Element | null = null;
        let pollInterval: NodeJS.Timeout;

        const handleAction = (event?: Event) => {
            // Special handling for Input steps: Require Enter key
            if (currentStep.actionType === 'input' && event && event instanceof KeyboardEvent) {
                if (event.key !== 'Enter') return;
            }

            console.log('Objective Complete');

            if (currentStep.nextStepId) {
                onStepChange(currentStep.nextStepId);
                toast.success("Step Complete", {
                    description: "Moving to next step...",
                    style: { background: '#2563eb', color: 'white' }
                });
            } else {
                onComplete();
                toast.success("Guide Completed");
            }
        };

        const attachListener = () => {
            element = document.querySelector(currentStep.targetSelector!);
            if (element) {
                const isDragStep = currentStep.id.includes('drag');
                let eventType = 'click';

                if (isDragStep) eventType = 'dragend';
                else if (currentStep.actionType === 'input') eventType = 'keydown'; // Listen for keydown on inputs
                else if (currentStep.actionType === 'wait') eventType = 'wait-manual'; // Should not attach listener really, handled by timer or manual button

                if (eventType !== 'wait-manual') {
                    element.addEventListener(eventType, handleAction);
                    element.classList.add('guide-highlight');
                }

                // SIMULATED HUMAN INTERACTION
                // 1. Scroll into view
                element.scrollIntoView({ behavior: 'smooth', block: 'center' });

                // 2. Specific Logic for S3 / Sidebar
                if (currentStep.id === 'drag-resource') {
                    // Highlight the node specifically (in addition to guide-highlight)
                    element.classList.add('ring-2', 'ring-blue-500', 'bg-blue-50');

                    // Ensure parent category is visible/open if we could check. 
                    // For now, simulating focus.
                }

                // Stop polling once attached
                if (pollInterval) clearInterval(pollInterval);
            }
        };

        // Try immediately
        attachListener();

        // Check intermittently if not found (e.g., async Sidebar load)
        if (!element) {
            pollInterval = setInterval(attachListener, 500);
        }

        return () => {
            if (pollInterval) clearInterval(pollInterval);
            if (element) {
                const isDragStep = currentStep.id.includes('drag');
                let eventType = 'click';
                if (isDragStep) eventType = 'dragend';
                else if (currentStep.actionType === 'input') eventType = 'keydown';

                element.removeEventListener(eventType, handleAction);
                element.classList.remove('guide-highlight');
            }
        };
    }, [currentStepId, isCorrectRoute]);


    if (!currentStep || !isCorrectRoute) return null;

    const isWaitingForAction = currentStep.actionType !== 'wait';

    return (
        <>
            {/* Spotlight Overlay (Only when speaking, per user request) */}
            {isSpeaking && spotlightRect && (
                <div
                    className="fixed z-40 transition-all duration-300 pointer-events-none"
                    style={{
                        top: spotlightRect.top,
                        left: spotlightRect.left,
                        width: spotlightRect.width,
                        height: spotlightRect.height,
                        boxShadow: '0 0 0 9999px rgba(255, 255, 255, 0.85)', // White "Glass" Shade
                        borderRadius: '6px'
                    }}
                />
            )}

            <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-3 pointer-events-auto font-sans">
                {/* Action Card (only when waiting) */}
                {isWaitingForAction && (
                    <div className="bg-white/80 backdrop-blur-md p-5 rounded-2xl shadow-xl border border-white/50 w-80 animate-in slide-in-from-right fade-in duration-500">
                        <h3 className="font-semibold text-slate-800 text-base mb-1.5">{currentStep.title}</h3>
                        <p className="text-sm text-slate-600 leading-relaxed">{currentStep.description}</p>
                        {currentStep.actionType === 'input' ? (
                            <div className="mt-4 flex items-center gap-2 text-xs font-medium text-blue-600">
                                <span className="p-1 px-2 border border-blue-200 rounded bg-blue-50 text-blue-700 font-mono">ENTER</span>
                                Press Enter to continue
                            </div>
                        ) : (
                            <div className="mt-4 flex items-center gap-2 text-xs font-medium text-blue-600">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                                </span>
                                Awaiting input...
                            </div>
                        )}
                    </div>
                )}

                {/* Modern Comms Hub */}
                <div className="relative group">
                    {/* Controls */}
                    <div className="absolute -top-8 right-0 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        {/* Mute Toggle */}
                        <button
                            onClick={() => setIsMuted(!isMuted)}
                            className="bg-white text-slate-400 p-1.5 rounded-full shadow-sm hover:text-slate-800 transition-all"
                            title={isMuted ? "Unmute" : "Mute"}
                        >
                            {isMuted ? <span className="font-bold text-xs px-0.5">🔇</span> : <span className="font-bold text-xs px-0.5">🔊</span>}
                        </button>
                        {/* Skip Step */}
                        <button
                            onClick={() => {
                                window.speechSynthesis.cancel();
                                if (currentStep.nextStepId) onStepChange(currentStep.nextStepId);
                                else onComplete();
                            }}
                            className="bg-white text-slate-400 p-1.5 rounded-full shadow-sm hover:text-blue-500 transition-all"
                            title="Skip Step"
                        >
                            <span className="font-bold text-xs px-0.5">⏭</span>
                        </button>
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="bg-white text-slate-400 p-1.5 rounded-full shadow-sm hover:text-red-500 transition-all"
                        >
                            <X size={14} />
                        </button>
                    </div>

                    <div className={`relative flex items-center gap-4 bg-white/90 backdrop-blur-xl p-4 pr-6 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/60 transition-all ${isWaitingForAction ? 'ring-2 ring-blue-100' : ''}`}>

                        {/* Visualizer (Mini) */}
                        <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center relative overflow-hidden">
                            {(isSpeaking && !isMuted) ? (
                                <div className="flex gap-0.5 items-center h-4">
                                    <span className="w-1 bg-blue-500 rounded-full animate-[music-bar_1s_ease-in-out_infinite]" style={{ animationDelay: '0ms' }} />
                                    <span className="w-1 bg-blue-400 rounded-full animate-[music-bar_1s_ease-in-out_infinite]" style={{ animationDelay: '200ms' }} />
                                    <span className="w-1 bg-indigo-500 rounded-full animate-[music-bar_1s_ease-in-out_infinite]" style={{ animationDelay: '100ms' }} />
                                    <span className="w-1 bg-sky-400 rounded-full animate-[music-bar_1s_ease-in-out_infinite]" style={{ animationDelay: '300ms' }} />
                                </div>
                            ) : (
                                <Play size={16} className="text-slate-400 ml-0.5" />
                            )}
                        </div>

                        <div className="flex flex-col">
                            <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">Guide</span>
                            <span className="text-sm font-semibold text-slate-800 w-32 truncate">{currentStep.title}</span>
                        </div>

                        {/* Progress Ring / Step Counter */}
                        <div className="absolute top-0 right-0 -mt-1 -mr-1 h-5 w-5 bg-slate-900 text-white text-[10px] font-bold flex items-center justify-center rounded-full shadow-sm">
                            {currentStepIndex + 1}
                        </div>
                    </div>
                </div>

                {/* Global style for animations */}
                <style>{`
                    @keyframes music-bar {
                        0%, 100% { height: 4px; }
                        50% { height: 16px; }
                    }
                    .guide-highlight {
                        border: 2px solid #3b82f6;
                        box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.3);
                        border-radius: 6px;
                        transition: all 0.3s ease;
                        z-index: 50;
                        position: relative;
                    }
                `}</style>
            </div>
        </>
    );
};
