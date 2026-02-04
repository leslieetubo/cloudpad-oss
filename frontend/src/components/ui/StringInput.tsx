import React from 'react';
import { Tooltip } from './Tooltip';

interface StringInputProps {
    label: string;
    value: string;
    onChange: (value: string) => void;
    required?: boolean;
    description?: string;
    placeholder?: string;
}

export const StringInput: React.FC<StringInputProps> = ({
    label,
    value,
    onChange,
    required = false,
    description,
    placeholder
}) => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                    {label}
                </span>
                {required && <span style={{ color: '#ef4444', fontSize: '0.85rem' }}>*</span>}
                {description && <Tooltip content={description} />}
            </div>

            <div style={{
                display: 'flex',
                alignItems: 'center',
                backgroundColor: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                borderRadius: '4px',
                padding: '8px 12px',
                transition: 'border-color 0.2s'
            }}>
                <input
                    id={`input-${label.toLowerCase().replace(/\s+/g, '-')}`}
                    type="text"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={placeholder}
                    style={{
                        border: 'none',
                        background: 'transparent',
                        width: '100%',
                        fontSize: '0.9rem',
                        color: 'var(--color-text)',
                        outline: 'none'
                    }}
                />
            </div>
        </div>
    );
};
