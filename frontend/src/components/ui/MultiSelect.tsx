
import { useState, useEffect, useRef } from 'react';
import { X, Check, ChevronDown } from 'lucide-react';

interface MultiSelectProps {
    label?: string;
    value: string[]; // Array of selected strings
    onChange: (value: string[]) => void;
    options: string[];
    placeholder?: string;
    className?: string;
    disabled?: boolean;
}

export function MultiSelect({
    label,
    value = [],
    onChange,
    options = [],
    placeholder = "Select...",
    className = "",
    disabled = false
}: MultiSelectProps) {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    // Close when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const toggleOption = (option: string) => {
        if (value.includes(option)) {
            onChange(value.filter(v => v !== option));
        } else {
            onChange([...value, option]);
        }
    };

    const removeOption = (e: React.MouseEvent, option: string) => {
        e.stopPropagation();
        onChange(value.filter(v => v !== option));
    };

    return (
        <div className={`w-full ${className}`} ref={containerRef}>
            {label && (
                <label className="block text-xs font-medium text-zinc-500 mb-1.5 uppercase tracking-wide">
                    {label}
                </label>
            )}

            <div
                className={`bg-white border text-sm rounded-lg w-full min-h-[38px] transition-all relative
          ${isOpen ? 'border-primary ring-2 ring-primary/10' : 'border-zinc-200 hover:border-zinc-300'}
          ${disabled ? 'opacity-50 cursor-not-allowed bg-zinc-50' : 'cursor-pointer'}
        `}
                onClick={() => !disabled && setIsOpen(!isOpen)}
            >
                <div className="flex flex-wrap gap-1.5 p-1.5 pr-8">
                    {value.length === 0 && (
                        <span className="text-zinc-400 py-0.5 px-1">{placeholder}</span>
                    )}

                    {value.map((item) => (
                        <span
                            key={item}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-zinc-100 text-zinc-700 text-xs font-medium border border-zinc-200"
                        >
                            {item}
                            <button
                                type="button"
                                onClick={(e) => removeOption(e, item)}
                                className="hover:bg-zinc-200 rounded p-0.5 transition-colors"
                                disabled={disabled}
                            >
                                <X size={12} />
                            </button>
                        </span>
                    ))}
                </div>

                <div className="absolute right-2 top-2.5 text-zinc-400 pointer-events-none">
                    <ChevronDown size={14} />
                </div>

                {/* Dropdown */}
                {isOpen && (
                    <div className="absolute z-50 top-full left-0 right-0 mt-1 bg-white border border-zinc-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                        {options.map((option) => {
                            const isSelected = value.includes(option);
                            return (
                                <div
                                    key={option}
                                    className={`flex items-center justify-between px-3 py-2 text-sm cursor-pointer hover:bg-zinc-50 
                    ${isSelected ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-zinc-700'}
                  `}
                                    onClick={() => toggleOption(option)}
                                >
                                    <span>{option}</span>
                                    {isSelected && <Check size={14} className="text-indigo-600" />}
                                </div>
                            );
                        })}
                        {options.length === 0 && (
                            <div className="px-3 py-2 text-sm text-zinc-400">No options available</div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
