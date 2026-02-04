import React from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { Tooltip } from './Tooltip';

interface NumberInputProps {
    label: string;
    value: number;
    onChange: (value: number) => void;
    required?: boolean;
    description?: string;
    min?: number;
    max?: number;
}

export const NumberInput: React.FC<NumberInputProps> = ({
    label,
    value,
    onChange,
    required = false,
    description,
    min,
    max
}) => {
    const handleIncrement = () => {
        const newValue = value + 1;
        if (max === undefined || newValue <= max) {
            onChange(newValue);
        }
    };

    const handleDecrement = () => {
        const newValue = value - 1;
        if (min === undefined || newValue >= min) {
            onChange(newValue);
        }
    };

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
                overflow: 'hidden'
            }}>
                <input
                    type="number"
                    value={value}
                    onChange={(e) => onChange(Number(e.target.value))}
                    min={min}
                    max={max}
                    style={{
                        border: 'none',
                        background: 'transparent',
                        width: '100%',
                        fontSize: '0.9rem',
                        color: 'var(--color-text)',
                        outline: 'none',
                        padding: '8px 12px'
                    }}
                />
                <div style={{ display: 'flex', flexDirection: 'column', borderLeft: '1px solid var(--color-border)' }}>
                    <button
                        onClick={handleIncrement}
                        disabled={max !== undefined && value >= max}
                        style={{
                            padding: '2px 8px',
                            backgroundColor: 'transparent',
                            border: 'none',
                            cursor: 'pointer',
                            color: 'var(--color-text-secondary)',
                            borderBottom: '1px solid var(--color-border)'
                        }}
                    >
                        <ChevronUp size={14} />
                    </button>
                    <button
                        onClick={handleDecrement}
                        disabled={min !== undefined && value <= min}
                        style={{
                            padding: '2px 8px',
                            backgroundColor: 'transparent',
                            border: 'none',
                            cursor: 'pointer',
                            color: 'var(--color-text-secondary)'
                        }}
                    >
                        <ChevronDown size={14} />
                    </button>
                </div>
            </div>
        </div>
    );
};
