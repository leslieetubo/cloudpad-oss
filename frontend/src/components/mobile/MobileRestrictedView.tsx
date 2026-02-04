import React from 'react';
import { Cloud, Monitor } from 'lucide-react';

export const MobileRestrictedView: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full p-8 bg-white text-center">
            <div className="w-16 h-16 bg-zinc-900 rounded-2xl flex items-center justify-center mb-6 shadow-xl">
                <Cloud size={32} color="white" />
            </div>

            <h1 className="text-2xl font-bold text-zinc-900 mb-4">
                Desktop Experience Required
            </h1>

            <p className="text-zinc-500 max-w-xs mb-8 leading-relaxed">
                The CloudPad editor is optimized for larger screens to provide the best infrastructure design experience.
            </p>

            <div className="p-6 bg-zinc-50 rounded-xl border border-zinc-200 w-full max-w-xs">
                <div className="flex flex-col items-center gap-3 text-zinc-600">
                    <Monitor size={24} />
                    <span className="text-sm font-medium">Please open on a desktop or laptop</span>
                </div>
            </div>
        </div>
    );
};
