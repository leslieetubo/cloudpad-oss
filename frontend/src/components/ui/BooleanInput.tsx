import React from 'react';
import { Tooltip } from './Tooltip';

interface BooleanInputProps {
    label: string;
    value: boolean;
    onChange: (value: boolean) => void;
    required?: boolean;
    description?: string;
}

export const BooleanInput: React.FC<BooleanInputProps> = ({
    label,
    value,
    onChange,
    required = false,
    description
}) => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                            {label}
                        </span>
                        {required && <span style={{ color: '#ef4444', fontSize: '0.85rem' }}>*</span>}
                        {description && <Tooltip content={description} />}
                    </div>
                </div>
                <button
                    onClick={() => onChange(!value)}
                    style={{
                        position: 'relative',
                        width: '44px',
                        height: '24px',
                        backgroundColor: value ? 'var(--color-primary)' : '#cbd5e1',
                        borderRadius: '12px',
                        border: 'none',
                        cursor: 'pointer',
                        transition: 'background-color 0.2s',
                        padding: 0
                    }}
                >
                    <div style={{
                        position: 'absolute',
                        top: '2px',
                        left: value ? '22px' : '2px',
                        width: '20px',
                        height: '20px',
                        backgroundColor: 'white',
                        borderRadius: '50%',
                        transition: 'left 0.2s',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.2)'
                    }} />
                </button>
            </div>
        </div>
    );
};
