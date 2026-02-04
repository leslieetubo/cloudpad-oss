
import React, { useState } from 'react';
import { Info } from 'lucide-react';

interface TooltipProps {
    content: string;
}

export const Tooltip: React.FC<TooltipProps> = ({ content }) => {
    const [isVisible, setIsVisible] = useState(false);

    return (
        <div
            style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}
            onMouseEnter={() => setIsVisible(true)}
            onMouseLeave={() => setIsVisible(false)}
        >
            <Info
                size={14}
                className="text-zinc-500 hover:text-zinc-300 cursor-help transition-colors"
                style={{ marginLeft: '4px' }}
            />

            {isVisible && (
                <div style={{
                    position: 'absolute',
                    bottom: '100%',
                    left: '-8px', // Align closer to the start instead of center to prevent left overflow
                    // transform: 'translateX(-50%)', // REMOVED centering
                    marginBottom: '8px',
                    padding: '8px 12px',
                    // Modern Glassmorphism
                    backgroundColor: 'rgba(24, 24, 27, 0.95)', // Zinc 950 alpha
                    backdropFilter: 'blur(8px)',
                    color: '#e4e4e7', // Zinc 200
                    fontSize: '11px', // Reduced font size
                    lineHeight: '1.4',
                    borderRadius: '8px',
                    whiteSpace: 'normal',
                    width: 'max-content',
                    maxWidth: '280px', // Wider
                    maxHeight: '200px', // Prevent too tall
                    overflowY: 'auto', // Scroll if long
                    zIndex: 100,
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.4), 0 4px 6px -2px rgba(0, 0, 0, 0.2)',
                    border: '1px solid rgba(255, 255, 255, 0.1)', // Subtle border
                    pointerEvents: 'auto', // Allow scrolling
                }}>
                    <div style={{ paddingRight: '4px' }}>
                        {content}
                    </div>
                    {/* Arrow */}
                    <div style={{
                        position: 'absolute',
                        top: '100%',
                        left: '15px', // Align arrow with icon position manually
                        // transform: 'translateX(-50%)',
                        borderWidth: '5px',
                        borderStyle: 'solid',
                        borderColor: 'rgba(24, 24, 27, 0.95) transparent transparent transparent'
                    }} />
                </div>
            )}
        </div>
    );
};
