import React, { useState, useEffect } from 'react';
import { X, ChevronRight } from 'lucide-react';

interface Step {
    targetId?: string;
    title: string;
    content: string;
    position?: 'left' | 'right' | 'top' | 'bottom' | 'center';
    view?: 'design' | 'code' | 'cost';
}

const steps: Step[] = [
    {
        title: 'Welcome to Cloudpad Beta',
        content: 'Design, price, and export your AWS serverless architectures visually. Completely free during beta.',
        position: 'center',
        view: 'design'
    },
    {
        targetId: 'sidebar-panel',
        title: 'Resource Library',
        content: 'Drag and drop AWS resources from here onto the canvas. You can also import existing Terraform modules.',
        position: 'right',
        view: 'design'
    },
    {
        targetId: 'canvas-area',
        title: 'Infinite Canvas',
        content: 'This is your workspace. Connect nodes to define relationships. Use the toolbar below for controls.',
        position: 'center',
        view: 'design'
    },
    {
        targetId: 'issues-trigger',
        title: 'AI Analysis & Logs',
        content: 'Open the Issues panel to get real-time AI analysis and view deployment logs/outputs.',
        position: 'top',
        view: 'design'
    },
    {
        targetId: 'terraform-actions-trigger',
        title: 'Terraform Lifecycle',
        content: 'Plan, Validate, Apply, and Destroy your infrastructure directly from the editor.',
        position: 'top',
        view: 'design'
    },
    {
        targetId: 'properties-panel',
        title: 'Properties Panel',
        content: 'Select any resource to configure its properties, tags, and advanced settings here.',
        position: 'left',
        view: 'design'
    },
    {
        targetId: 'view-switcher',
        title: 'Switch Views',
        content: 'Toggle between the visual Design, the generated Terraform Code, and the Cost estimation view.',
        position: 'bottom',
        view: 'design'
    },
    {
        title: 'Code View',
        content: 'Review and edit the generated Terraform code. Changes here sync back to the visual design (Smart Merge).',
        position: 'center',
        view: 'code'
    },
    {
        title: 'Cost Estimation',
        content: 'Get real-time cost estimates for your infrastructure based on AWS pricing.',
        position: 'center',
        view: 'cost'
    }
];

interface TutorialOverlayProps {
    isOpen: boolean;
    onClose: () => void;
    onViewChange: (view: 'design' | 'code' | 'cost') => void;
}

export const TutorialOverlay: React.FC<TutorialOverlayProps> = ({ isOpen, onClose, onViewChange }) => {
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const [targetRect, setTargetRect] = useState<DOMRect | null>(null);

    const currentStep = steps[currentStepIndex];

    // Handle View Switching
    useEffect(() => {
        if (isOpen && currentStep.view) {
            onViewChange(currentStep.view);
        }
    }, [currentStepIndex, isOpen, currentStep.view, onViewChange]);

    useEffect(() => {
        if (!isOpen) return;

        const updatePosition = () => {
            if (currentStep.targetId) {
                const element = document.getElementById(currentStep.targetId);
                if (element) {
                    setTargetRect(element.getBoundingClientRect());
                } else {
                    // Fallback if element not found (e.g. panel collapsed)
                    setTargetRect(null);
                }
            } else {
                setTargetRect(null);
            }
        };

        updatePosition();
        window.addEventListener('resize', updatePosition);
        // Small delay to allow layout shifts
        const timeout = setTimeout(updatePosition, 100);

        return () => {
            window.removeEventListener('resize', updatePosition);
            clearTimeout(timeout);
        };
    }, [currentStepIndex, isOpen, currentStep.targetId]);

    if (!isOpen) return null;

    const handleNext = () => {
        if (currentStepIndex < steps.length - 1) {
            setCurrentStepIndex(prev => prev + 1);
        } else {
            onClose();
            setCurrentStepIndex(0);
            onViewChange('design'); // Reset to design view
        }
    };

    const handlePrev = () => {
        if (currentStepIndex > 0) {
            setCurrentStepIndex(prev => prev - 1);
        }
    };

    const handleSkip = () => {
        onClose();
        setCurrentStepIndex(0);
        onViewChange('design'); // Reset to design view
    };

    // Calculate tooltip position with clamping
    let tooltipStyle: React.CSSProperties = {};
    const tooltipWidth = 448; // max-w-md is 28rem = 448px
    const tooltipHeight = 200; // Approximate height
    const gap = 20;

    if (currentStep.position === 'center' || !targetRect) {
        tooltipStyle = {
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
        };
    } else if (targetRect) {
        let top = 0;
        let left = 0;
        // let transform = ''; // Unused

        switch (currentStep.position) {
            case 'right':
                top = targetRect.top + targetRect.height / 2;
                left = targetRect.right + gap;
                // transform = 'translateY(-50%)';
                break;
            case 'left':
                top = targetRect.top + targetRect.height / 2;
                left = targetRect.left - tooltipWidth - gap;
                // transform = 'translateY(-50%)';
                break;
            case 'bottom':
                top = targetRect.bottom + gap;
                left = targetRect.left + targetRect.width / 2;
                // transform = 'translateX(-50%)';
                break;
            case 'top':
                top = targetRect.top - tooltipHeight - gap;
                left = targetRect.left + targetRect.width / 2;
                // transform = 'translateX(-50%)';
                break;
        }

        // Clamp to viewport
        const padding = 20;
        if (left < padding) left = padding;
        if (left + tooltipWidth > window.innerWidth - padding) left = window.innerWidth - tooltipWidth - padding;
        if (top < padding) top = padding;
        if (top + tooltipHeight > window.innerHeight - padding) top = window.innerHeight - tooltipHeight - padding;

        tooltipStyle = {
            top,
            left,
        };

        // Re-apply centering logic with clamping
        if (currentStep.position === 'bottom' || currentStep.position === 'top') {
            // Center horizontally relative to target
            let centeredLeft = targetRect.left + targetRect.width / 2 - tooltipWidth / 2;
            // Clamp
            if (centeredLeft < padding) centeredLeft = padding;
            if (centeredLeft + tooltipWidth > window.innerWidth - padding) centeredLeft = window.innerWidth - tooltipWidth - padding;
            tooltipStyle.left = centeredLeft;

            if (currentStep.position === 'bottom') tooltipStyle.top = targetRect.bottom + gap;
            if (currentStep.position === 'top') tooltipStyle.top = targetRect.top - gap - tooltipHeight;

            // Ensure top is a number before comparing
            if (typeof tooltipStyle.top === 'number' && tooltipStyle.top < padding) {
                tooltipStyle.top = padding;
            }
        } else {
            // Center vertically relative to target
            let centeredTop = targetRect.top + targetRect.height / 2 - tooltipHeight / 2;
            // Clamp
            if (centeredTop < padding) centeredTop = padding;
            if (centeredTop + tooltipHeight > window.innerHeight - padding) centeredTop = window.innerHeight - tooltipHeight - padding;
            tooltipStyle.top = centeredTop;

            if (currentStep.position === 'right') tooltipStyle.left = targetRect.right + gap;
            if (currentStep.position === 'left') tooltipStyle.left = targetRect.left - gap - tooltipWidth;
        }
    }

    return (
        <div className="fixed inset-0 z-[100] overflow-hidden">
            {/* Backdrop with hole using clip-path or mixed-blend-mode or just SVG mask */}
            {/* Simple approach: 4 divs around the target? Or SVG mask which is smoother */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <defs>
                    <mask id="spotlight-mask">
                        <rect x="0" y="0" width="100%" height="100%" fill="white" />
                        {targetRect && (
                            <rect
                                x={targetRect.left}
                                y={targetRect.top}
                                width={targetRect.width}
                                height={targetRect.height}
                                rx="8"
                                fill="black"
                                className="transition-all duration-300 ease-in-out"
                            />
                        )}
                    </mask>
                </defs>
                <rect
                    x="0"
                    y="0"
                    width="100%"
                    height="100%"
                    fill="rgba(0, 0, 0, 0.6)"
                    mask="url(#spotlight-mask)"
                    className="transition-all duration-300"
                />
                {/* Highlight border */}
                {targetRect && (
                    <rect
                        x={targetRect.left - 4}
                        y={targetRect.top - 4}
                        width={targetRect.width + 8}
                        height={targetRect.height + 8}
                        rx="12"
                        fill="none"
                        stroke="white"
                        strokeWidth="2"
                        strokeDasharray="8 4"
                        className="transition-all duration-300 ease-in-out animate-pulse"
                    />
                )}
            </svg>

            {/* Tooltip Card */}
            <div
                className="absolute bg-white p-6 rounded-xl shadow-2xl max-w-md w-full transition-all duration-300 ease-in-out"
                style={tooltipStyle}
            >
                <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-gray-900">{currentStep.title}</h3>
                    <button onClick={handleSkip} className="text-gray-400 hover:text-gray-600">
                        <X size={20} />
                    </button>
                </div>

                <p className="text-gray-600 mb-6 leading-relaxed">
                    {currentStep.content}
                </p>

                <div className="flex items-center justify-between">
                    <div className="flex gap-1">
                        {steps.map((_, idx) => (
                            <div
                                key={idx}
                                className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentStepIndex ? 'w-6 bg-blue-600' : 'w-1.5 bg-gray-200'
                                    }`}
                            />
                        ))}
                    </div>

                    <div className="flex gap-3">
                        {currentStepIndex > 0 && (
                            <button
                                onClick={handlePrev}
                                className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                            >
                                Back
                            </button>
                        )}
                        <button
                            onClick={handleNext}
                            className="flex items-center gap-2 px-5 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
                        >
                            {currentStepIndex === steps.length - 1 ? 'Get Started' : 'Next'}
                            {currentStepIndex < steps.length - 1 && <ChevronRight size={16} />}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
