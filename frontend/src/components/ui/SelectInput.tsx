import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Tooltip } from './Tooltip';

interface SelectInputProps {
    label: string;
    value: string;
    onChange: (value: string) => void;
    options: string[];
    required?: boolean;
    description?: string;
}

export const SelectInput: React.FC<SelectInputProps> = ({
    label,
    value,
    onChange,
    options,
    required = false,
    description
}) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleSelect = (option: string) => {
        onChange(option);
        setIsOpen(false);
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', position: 'relative' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                    {label}
                </span>
                {required && <span style={{ color: '#ef4444', fontSize: '0.85rem' }}>*</span>}
                {description && <Tooltip content={description} />}
            </div>

            <button
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    backgroundColor: 'var(--color-surface)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '4px',
                    padding: '8px 12px',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    color: 'var(--color-text)',
                    textAlign: 'left'
                }}
            >
                <span>{value || 'Select an option...'}</span>
                <ChevronDown size={16} style={{
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.2s'
                }} />
            </button>
            {isOpen && (
                <div style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    marginTop: '4px',
                    backgroundColor: 'white',
                    border: '1px solid var(--color-border)',
                    borderRadius: '4px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                    maxHeight: '200px',
                    overflowY: 'auto',
                    zIndex: 1000
                }}>
                    {options.map((option) => (
                        <button
                            key={option}
                            onClick={() => handleSelect(option)}
                            style={{
                                width: '100%',
                                padding: '8px 12px',
                                border: 'none',
                                backgroundColor: value === option ? 'var(--color-surface)' : 'transparent',
                                color: 'var(--color-text)',
                                fontSize: '0.9rem',
                                textAlign: 'left',
                                cursor: 'pointer',
                                transition: 'background-color 0.2s'
                            }}
                            onMouseEnter={(e) => {
                                if (value !== option) {
                                    e.currentTarget.style.backgroundColor = 'var(--color-surface)';
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (value !== option) {
                                    e.currentTarget.style.backgroundColor = 'transparent';
                                }
                            }}
                        >
                            {option}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};
