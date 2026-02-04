import React, { useState } from 'react';
import { Lock, Globe, Key, Rocket, Terminal, Trash2, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '../ui/Dialog';
import { Button } from '../ui/Button';

interface CredentialsModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: (credentials: { accessKeyId: string; secretAccessKey: string; region: string }) => void;
    isLoading: boolean;
    title?: string;
    confirmText?: string;
    mode?: 'deploy' | 'drift' | 'plan' | 'destroy';
}

export const CredentialsModal: React.FC<CredentialsModalProps> = ({
    isOpen,
    onClose,
    onConfirm,
    isLoading,
    title,
    confirmText,
    mode = 'deploy'
}) => {
    const [accessKeyId, setAccessKeyId] = useState('');
    const [secretAccessKey, setSecretAccessKey] = useState('');
    const [region, setRegion] = useState('us-east-1');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onConfirm({ accessKeyId, secretAccessKey, region });
    };

    const getModeConfig = () => {
        switch (mode) {
            case 'destroy':
                return {
                    icon: <Trash2 className="w-5 h-5 text-destructive" />,
                    title: 'Destroy Infrastructure',
                    description: 'Enter credentials to confirm destruction of all resources.',
                    confirmBtnVariant: 'destructive' as const,
                    defaultConfirmText: 'Destroy Resources'
                };
            case 'drift':
                return {
                    icon: <ShieldCheck className="w-5 h-5 text-orange-500" />,
                    title: 'Check Drift',
                    description: 'Verify if your infrastructure matches the configuration.',
                    confirmBtnVariant: 'default' as const, // Orange isn't a standard variant, stick to default or custom class
                    defaultConfirmText: 'Run Check'
                };
            case 'plan':
                return {
                    icon: <Terminal className="w-5 h-5 text-primary" />,
                    title: 'Execute Plan',
                    description: 'Preview changes before applying them.',
                    confirmBtnVariant: 'default' as const,
                    defaultConfirmText: 'Run Plan'
                };
            default: // deploy
                return {
                    icon: <Rocket className="w-5 h-5 text-primary" />,
                    title: 'Deploy Infrastructure',
                    description: 'Enter your AWS credentials to proceed provided securely for this session.',
                    confirmBtnVariant: 'default' as const,
                    defaultConfirmText: 'Deploy Now'
                };
        }
    };

    const config = getModeConfig();
    const displayTitle = title || config.title;
    const displayConfirmText = confirmText || config.defaultConfirmText;

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="sm:max-w-md" onClose={onClose}>
                <DialogHeader>
                    <div className="flex items-center gap-2 mb-2 justify-center sm:justify-start">
                        {config.icon}
                        <DialogTitle>{displayTitle}</DialogTitle>
                    </div>
                    <DialogDescription>
                        {config.description}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4 py-4">
                    <div className="bg-blue-50/50 dark:bg-blue-900/10 text-blue-700 dark:text-blue-300 p-3 rounded-lg text-sm border border-blue-100 dark:border-blue-900/20">
                        Credentials are used securely for this session only.
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 flex items-center gap-2">
                            <Key size={14} /> AWS Access Key ID
                        </label>
                        <input
                            type="text"
                            value={accessKeyId}
                            onChange={(e) => setAccessKeyId(e.target.value)}
                            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                            placeholder="AKIA..."
                            required
                            disabled={isLoading}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 flex items-center gap-2">
                            <Lock size={14} /> AWS Secret Access Key
                        </label>
                        <input
                            type="password"
                            value={secretAccessKey}
                            onChange={(e) => setSecretAccessKey(e.target.value)}
                            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                            placeholder="wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"
                            required
                            disabled={isLoading}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 flex items-center gap-2">
                            <Globe size={14} /> Region
                        </label>
                        <select
                            value={region}
                            onChange={(e) => setRegion(e.target.value)}
                            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                            disabled={isLoading}
                        >
                            <option value="us-east-1">us-east-1 (N. Virginia)</option>
                            <option value="us-east-2">us-east-2 (Ohio)</option>
                            <option value="us-west-1">us-west-1 (N. California)</option>
                            <option value="us-west-2">us-west-2 (Oregon)</option>
                            <option value="eu-west-1">eu-west-1 (Ireland)</option>
                            <option value="eu-central-1">eu-central-1 (Frankfurt)</option>
                        </select>
                    </div>

                    <DialogFooter>
                        <Button type="button" variant="ghost" onClick={onClose} disabled={isLoading}>
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            variant={config.confirmBtnVariant}
                            isLoading={isLoading}
                            leftIcon={!isLoading && <CheckCircle2 size={16} />}
                        >
                            {displayConfirmText}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
};
