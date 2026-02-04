import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

interface ConfirmationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    variant?: 'danger' | 'warning' | 'info';
    isLoading?: boolean;
}

export const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
    isOpen,
    onClose,
    onConfirm,
    title,
    message,
    confirmText = 'Confirm',
    cancelText = 'Cancel',
    variant = 'danger',
    isLoading = false
}) => {
    if (!isOpen) return null;

    const getVariantStyles = () => {
        switch (variant) {
            case 'danger':
                return {
                    icon: <AlertTriangle className="text-red-500" size={24} />,
                    button: 'bg-red-600 hover:bg-red-700 text-white',
                    border: 'border-red-500/20'
                };
            case 'warning':
                return {
                    icon: <AlertTriangle className="text-yellow-500" size={24} />,
                    button: 'bg-yellow-600 hover:bg-yellow-700 text-white',
                    border: 'border-yellow-500/20'
                };
            case 'info':
            default:
                return {
                    icon: <AlertTriangle className="text-blue-500" size={24} />,
                    button: 'bg-blue-600 hover:bg-blue-700 text-white',
                    border: 'border-blue-500/20'
                };
        }
    };

    const styles = getVariantStyles();

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-[2px] animate-in fade-in duration-200">
            <div
                className={`
                    relative w-full max-w-md bg-zinc-900/90 border border-white/10 
                    rounded-xl shadow-2xl backdrop-blur-[2px] 
                    transform transition-all animate-in zoom-in-95 duration-200
                `}
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                    disabled={isLoading}
                >
                    <X size={20} />
                </button>

                <div className="p-6">
                    <div className="flex items-start gap-4">
                        <div className="p-3 bg-white/5 rounded-full shrink-0">
                            {styles.icon}
                        </div>
                        <div className="flex-1">
                            <h3 className="text-lg font-semibold text-white mb-2">
                                {title}
                            </h3>
                            <p className="text-sm text-gray-300 leading-relaxed">
                                {message}
                            </p>
                        </div>
                    </div>

                    <div className="mt-8 flex justify-end gap-3">
                        <button
                            onClick={onClose}
                            disabled={isLoading}
                            className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                        >
                            {cancelText}
                        </button>
                        <button
                            onClick={onConfirm}
                            disabled={isLoading}
                            className={`
                                px-4 py-2 text-sm font-medium rounded-lg transition-all shadow-lg 
                                flex items-center gap-2
                                ${styles.button}
                                ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}
                            `}
                        >
                            {isLoading && (
                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            )}
                            {confirmText}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
