import React from 'react';

const AnimatedBackground = () => (
    <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        zIndex: 0,
        opacity: 0.4
    }}>
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                </pattern>
                <linearGradient id="fade" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="rgba(9,9,11,0)" />
                    <stop offset="50%" stopColor="rgba(9,9,11,1)" />
                </linearGradient>
            </defs>

            {/* Animated Lines */}
            <g className="animated-lines">
                {Array.from({ length: 5 }).map((_, i) => (
                    <path
                        key={i}
                        d={`M -100 ${100 + i * 150} Q 400 ${50 + i * 150} 800 ${150 + i * 150} T 1600 ${100 + i * 150}`}
                        fill="none"
                        stroke="rgba(255,255,255,0.15)"
                        strokeWidth="1.5"
                        style={{
                            animation: `float 20s infinite linear`,
                            animationDelay: `${i * -4}s`,
                            opacity: 0.6
                        }}
                    />
                ))}
            </g>

            <rect width="100%" height="100%" fill="url(#grid)" />
            <rect width="100%" height="100%" fill="url(#fade)" />
        </svg>
        <style>{`
      @keyframes float {
        0% { transform: translateX(0) translateY(0); }
        50% { transform: translateX(-20px) translateY(10px); }
        100% { transform: translateX(0) translateY(0); }
      }
    `}</style>
    </div>
);

export const TestimonialSide: React.FC = () => {
    return (
        <div style={{
            position: 'relative',
            backgroundColor: '#09090b',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '64px',
            color: 'white',
            overflow: 'hidden'
        }}>
            <AnimatedBackground />

            <div style={{ position: 'relative', zIndex: 1, maxWidth: '480px', textAlign: 'center' }}>
                <div style={{
                    marginBottom: '32px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    border: '1px solid rgba(255,255,255,0.1)'
                }}>
                    <span style={{ fontSize: '1.5rem' }}>❝</span>
                </div>

                <blockquote style={{
                    fontSize: '1.75rem',
                    lineHeight: '1.4',
                    fontWeight: 500,
                    margin: '0 0 32px 0',
                    letterSpacing: '-0.02em',
                    color: '#ffffff'
                }}>
                    "CloudPad has completely transformed how we visualize and deploy our infrastructure. It's the missing link between design and code."
                </blockquote>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                    <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>Alex Rivera</div>
                    <div style={{ fontSize: '0.95rem', color: '#a1a1aa' }}>CTO at TechFlow</div>
                </div>
            </div>

            <div style={{
                position: 'absolute',
                bottom: '40px',
                left: '0',
                width: '100%',
                display: 'flex',
                justifyContent: 'center',
                gap: '8px',
                zIndex: 1
            }}>
                <div style={{ width: '24px', height: '4px', backgroundColor: 'white', borderRadius: '2px' }} />
                <div style={{ width: '8px', height: '4px', backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: '2px' }} />
                <div style={{ width: '8px', height: '4px', backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: '2px' }} />
            </div>
        </div>
    );
};
