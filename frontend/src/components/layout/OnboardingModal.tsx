import React, { useState, useEffect } from 'react';
import { X, ArrowRight, Cloud, Layers, Rocket } from 'lucide-react';

interface OnboardingModalProps {
    onClose: () => void;
    onStartProject: () => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ onClose, onStartProject }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [step, setStep] = useState(1);

    useEffect(() => {
        // Check local storage to see if user has seen onboarding
        const hasSeenOnboarding = localStorage.getItem('cloudpad_has_seen_onboarding');
        if (!hasSeenOnboarding) {
            // Small delay for better UX on load
            const timer = setTimeout(() => setIsOpen(true), 1000);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleClose = () => {
        setIsOpen(false);
        localStorage.setItem('cloudpad_has_seen_onboarding', 'true');
        onClose();
    };

    const handleNext = () => {
        if (step < 3) {
            setStep(step + 1);
        } else {
            handleClose();
            onStartProject();
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="w-full max-w-2xl bg-[#09090b] text-white rounded-2xl shadow-2xl border border-white/10 overflow-hidden relative animate-in slide-in-from-bottom-5 duration-500">
                {/* Background Grid Pattern */}
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
                <div className="absolute inset-0 bg-zinc-950 pointer-events-none"></div>

                {/* Close Button */}
                <button
                    onClick={handleClose}
                    className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-full transition-colors z-10"
                >
                    <X size={20} />
                </button>

                <div className="flex h-[500px]">
                    {/* Left Side - Visuals */}
                    <div className="w-1/2 bg-zinc-900/50 relative flex items-center justify-center p-8 border-r border-zinc-800">
                        <div className="relative z-10 w-full aspect-square max-w-[200px]">
                            {step === 1 && (
                                <div className="animate-in fade-in zoom-in duration-500 flex flex-col items-center justify-center h-full">
                                    <div className="w-24 h-24 bg-zinc-950 border border-zinc-800 rounded-2xl flex items-center justify-center shadow-2xl mb-6 rotate-3">
                                        <Cloud size={48} className="text-white" />
                                    </div>
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-zinc-800/20 rounded-full blur-3xl"></div>
                                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-zinc-800/20 rounded-full blur-3xl"></div>
                                </div>
                            )}
                            {step === 2 && (
                                <div className="animate-in fade-in slide-in-from-right-10 duration-500 flex flex-col items-center justify-center h-full gap-4">
                                    <div className="flex items-center gap-4 w-full">
                                        <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center border border-white/20">
                                            <span className="font-mono font-bold text-lg">1</span>
                                        </div>
                                        <div className="h-1 flex-1 bg-white/10 rounded-full overflow-hidden">
                                            <div className="h-full w-2/3 bg-white animate-pulse"></div>
                                        </div>
                                        <div className="w-12 h-12 bg-white text-black rounded-xl flex items-center justify-center shadow-lg">
                                            <Layers size={24} />
                                        </div>
                                    </div>
                                    <div className="w-full p-3 bg-white/5 rounded-lg border border-white/10 text-xs font-mono text-gray-400">
                                        &gt; terraform init<br />
                                        &gt; Initializing...<br />
                                        <span className="text-white">&gt; Success!</span>
                                    </div>
                                </div>
                            )}
                            {step === 3 && (
                                <div className="animate-in fade-in zoom-in duration-500 flex flex-col items-center justify-center h-full">
                                    <div className="relative">
                                        <div className="absolute inset-0 bg-white blur-3xl opacity-5"></div>
                                        <div className="w-28 h-28 bg-zinc-100/10 border border-white/10 rounded-full flex items-center justify-center shadow-2xl mb-4 animate-bounce">
                                            <Rocket size={48} className="text-white ml-1" />
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Side - Content */}
                    <div className="w-1/2 p-10 flex flex-col justify-between relative z-10">
                        <div className="mt-8">
                            {step === 1 && (
                                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                    <span className="inline-block px-3 py-1 bg-white/10 text-white rounded-full text-xs font-semibold border border-white/10">
                                        Welcome to Cloudpad
                                    </span>
                                    <h2 className="text-3xl font-bold leading-tight">
                                        Infrastructure as Code, <span className="text-zinc-400">reimagined.</span>
                                    </h2>
                                    <p className="text-zinc-400 leading-relaxed">
                                        Stop wrestling with config files. Build, visualize, and deploy your cloud infrastructure diagrams in minutes, not days.
                                    </p>
                                </div>
                            )}
                            {step === 2 && (
                                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                    <span className="inline-block px-3 py-1 bg-white/10 text-white rounded-full text-xs font-semibold border border-white/10">
                                        How it Works
                                    </span>
                                    <h2 className="text-3xl font-bold">
                                        Visual to Code.<br />Instantly.
                                    </h2>
                                    <ul className="space-y-3 mt-4">
                                        <li className="flex items-center gap-3 text-zinc-300">
                                            <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold">1</div>
                                            Drag & drop resources
                                        </li>
                                        <li className="flex items-center gap-3 text-zinc-300">
                                            <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold">2</div>
                                            We generate the Terraform
                                        </li>
                                        <li className="flex items-center gap-3 text-zinc-300">
                                            <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold">3</div>
                                            Deploy with one click
                                        </li>
                                    </ul>
                                </div>
                            )}
                            {step === 3 && (
                                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                    <span className="inline-block px-3 py-1 bg-white/10 text-white rounded-full text-xs font-semibold border border-white/10">
                                        Ready to Launch
                                    </span>
                                    <h2 className="text-3xl font-bold">
                                        Let's build something amazing.
                                    </h2>
                                    <p className="text-zinc-400 leading-relaxed">
                                        Your playground is ready. Start your first project and experience the future of cloud engineering.
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Navigation */}
                        <div className="flex items-center justify-between mt-auto pt-8">
                            <div className="flex gap-2">
                                {[1, 2, 3].map((i) => (
                                    <div
                                        key={i}
                                        className={`h-1.5 rounded-full transition-all duration-300 ${i === step ? 'w-8 bg-white' : 'w-2 bg-white/20'
                                            }`}
                                    />
                                ))}
                            </div>
                            <button
                                onClick={handleNext}
                                className="group flex items-center gap-2 px-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-all hover:scale-105 active:scale-95"
                            >
                                {step === 3 ? 'Start Building' : 'Next'}
                                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
