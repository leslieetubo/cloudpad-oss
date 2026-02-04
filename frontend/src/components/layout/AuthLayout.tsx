import React from 'react';
import type { ReactNode } from 'react';

interface AuthLayoutProps {
    children: ReactNode;
    title: string;
    subtitle?: string;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({ children, title, subtitle }) => {
    return (
        <div style={{
            minHeight: '100vh',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            backgroundColor: '#ffffff'
        }}>
            {/* Left side - Cover Image */}
            <div style={{
                position: 'relative',
                backgroundColor: '#09090b',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '40px',
                overflow: 'hidden'
            }}>
                {/* Background pattern */}
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: `
                        linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px),
                        linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)
                    `,
                    backgroundSize: '40px 40px',
                    opacity: 0.5
                }} />

                {/* Content */}
                <div style={{
                    position: 'relative',
                    zIndex: 1,
                    maxWidth: '500px',
                    color: 'white'
                }}>
                    <blockquote style={{
                        fontSize: '1.125rem',
                        lineHeight: 1.7,
                        fontWeight: 400,
                        marginBottom: '24px',
                        fontStyle: 'italic'
                    }}>
                        "CloudPad has transformed how we design and deploy infrastructure. The visual approach makes complex architectures simple to understand and modify."
                    </blockquote>
                    <div>
                        <div style={{ fontWeight: 600, marginBottom: '4px' }}>Sofia Davis</div>
                        <div style={{ fontSize: '0.875rem', opacity: 0.7 }}>DevOps Engineer, Acme Inc</div>
                    </div>
                </div>
            </div>

            {/* Right side - Form */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '40px'
            }}>
                <div style={{
                    width: '100%',
                    maxWidth: '400px'
                }}>
                    {/* Logo/Brand */}
                    <div style={{ marginBottom: '48px', textAlign: 'center' }}>
                        <h1 style={{
                            fontSize: '1.5rem',
                            fontWeight: 700,
                            color: '#09090b',
                            marginBottom: '8px'
                        }}>
                            CloudPad
                        </h1>
                    </div>

                    {/* Title */}
                    <div style={{ marginBottom: '32px' }}>
                        <h2 style={{
                            fontSize: '1.5rem',
                            fontWeight: 600,
                            color: '#09090b',
                            marginBottom: '8px',
                            letterSpacing: '-0.025em'
                        }}>
                            {title}
                        </h2>
                        {subtitle && (
                            <p style={{
                                fontSize: '0.875rem',
                                color: '#71717a',
                                margin: 0
                            }}>
                                {subtitle}
                            </p>
                        )}
                    </div>

                    {/* Form Content */}
                    {children}
                </div>
            </div>

            <style>{`
                @media (max-width: 1024px) {
                    div[style*="gridTemplateColumns"] {
                        grid-template-columns: 1fr;
                    }
                    div[style*="gridTemplateColumns"] > div:first-child {
                        display: none;
                    }
                }
            `}</style>
        </div>
    );
};
