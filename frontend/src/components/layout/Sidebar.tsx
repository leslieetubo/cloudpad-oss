import React, { useState, useMemo, useEffect } from 'react';
import {
    Search,
    ChevronDown,
    ChevronRight,
    Box as BoxIcon,
    Database,
    Cpu,
    PenTool,
    LayoutTemplate,
    Network,
    HardDrive,
    ShieldCheck,
    Settings,
    Bot,
    TrendingUp,
    AppWindow,
    Wifi,
    Grid,
    Group,
    Upload
} from 'lucide-react';
import { useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { resourceSchemas } from '../../data/resourceSchemas';
import { getIcon } from '../../utils/resourceIcons';
import { awsServiceIcons } from '../../utils/awsServiceIcons';
import KubernetesLogo from '../../assets/icons/kubernetes/logo.svg';

interface SidebarProps {
    width?: number;
    onToggleSidebar?: () => void;
}

const SidebarSection: React.FC<{
    title: string;
    icon?: React.ReactNode;
    children: React.ReactNode;
    defaultOpen?: boolean;
}> = ({ title, icon, children, defaultOpen = true }) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    return (
        <div style={{ borderBottom: '1px solid var(--color-border)' }}>
            <button
                id={`sidebar-category-${title.replace(/\s+/g, '-')}`}
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 16px',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    color: 'var(--color-text)'
                }}
                className="hover:bg-slate-50"
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {icon}
                    <span>{title}</span>
                </div>
                {isOpen ? <ChevronDown size={16} color="#94a3b8" /> : <ChevronRight size={16} color="#94a3b8" />}
            </button>
            {isOpen && (
                <div style={{ padding: '0 4px 16px 4px' }}>
                    {children}
                </div>
            )}
        </div>
    );
};

// Category Mapping
const serviceCategoryMap: Record<string, string> = {
    // Compute
    'EC2': 'Compute', 'LAMBDA': 'Compute', 'ELASTICBEANSTALK': 'Compute', 'APP_RUNNER': 'Compute',
    'LIGHTSAIL': 'Compute', 'BATCH': 'Compute', 'OUTPOSTS': 'Compute', 'SERVERLESSREPO': 'Compute', 'WAVELENGTH': 'Compute',

    // Design
    'Design': 'Design',

    // Containers
    'Region': 'Containers', 'Availability Zone': 'Containers', 'Group': 'Containers',
    'ECS': 'Compute', 'EKS': 'Compute', 'FARGATE': 'Compute', 'ECR': 'Compute', 'APPMESH': 'Compute',

    // Storage
    'S3': 'Storage', 'EFS': 'Storage', 'FSX': 'Storage', 'EBS': 'Storage', 'BACKUP': 'Storage',
    'S3GLACIER': 'Storage', 'STORAGE_GATEWAY': 'Storage', 'DATASYNC': 'Storage', 'TRANSFER': 'Storage',

    // Database
    'DYNAMODB': 'Database', 'RDS': 'Database', 'ELASTICACHE': 'Database', 'REDSHIFT': 'Database',
    'DOCDB': 'Database', 'NEPTUNE': 'Database', 'TIMESTREAM': 'Database', 'KEYSPACES': 'Database',
    'QLDB': 'Database', 'MEMORYDB': 'Database',

    // Network
    'VPC': 'Network', 'ROUTE53': 'Network', 'CLOUDFRONT': 'Network', 'API_GATEWAY': 'Network',
    'ELB': 'Network', 'DIRECTCONNECT': 'Network', 'GLOBALACCELERATOR': 'Network',
    'CLOUDMAP': 'Network', 'TRANSIT_GATEWAY': 'Network', 'VPN': 'Network',

    // Security & Identity
    'IAM': 'Security & Identity', 'KMS': 'Security & Identity', 'COGNITO': 'Security & Identity',
    'WAF': 'Security & Identity', 'SHIELD': 'Security & Identity', 'ACM': 'Security & Identity',
    'SECRETSMANAGER': 'Security & Identity', 'GUARDDUTY': 'Security & Identity', 'INSPECTOR': 'Security & Identity',
    'MACIE': 'Security & Identity', 'ACCESSANALYZER': 'Security & Identity', 'SECURITYHUB': 'Security & Identity',
    'SSO': 'Security & Identity', 'DIRECTORY_SERVICE': 'Security & Identity', 'FMS': 'Security & Identity',
    'RAM': 'Security & Identity', 'SIGNER': 'Security & Identity', 'NETWORK_FIREWALL': 'Security & Identity',
    'DETECTIVE': 'Security & Identity', 'AUDITMANAGER': 'Security & Identity', 'ARTIFACT': 'Security & Identity',
    'ACCOUNT': 'Security & Identity',

    // Tools
    'CLOUDWATCH': 'Tools', 'CLOUDTRAIL': 'Tools', 'CONFIG': 'Tools',
    'AUTOSCALING': 'Tools', 'ORGANIZATIONS': 'Tools', 'SERVICE_CATALOG': 'Tools',
    'SYSTEMS_MANAGER': 'Tools', 'BUDGETS': 'Tools', 'COST_EXPLORER': 'Tools',
    'LICENSE_MANAGER': 'Tools', 'CONTROL_TOWER': 'Tools', 'COMPUTE_OPTIMIZER': 'Tools',
    'TRUSTED_ADVISOR': 'Tools', 'WELLARCHITECTED': 'Tools', 'CUR': 'Tools',
    'CODEBUILD': 'Tools', 'CODEPIPELINE': 'Tools', 'CODECOMMIT': 'Tools',
    'CODEDEPLOY': 'Tools', 'XRAY': 'Tools', 'CLOUD9': 'Tools',
    'CODESTAR': 'Tools', 'CODEIO': 'Tools', 'FIS': 'Tools',

    // Analytics
    'ATHENA': 'Analytics', 'KINESIS': 'Analytics', 'EMR': 'Analytics', 'GLUE': 'Analytics',
    'QUICKSIGHT': 'Analytics', 'MSK': 'Analytics', 'OPENSEARCH': 'Analytics', 'DATA_PIPELINE': 'Analytics',
    'LAKE_FORMATION': 'Analytics', 'KINESIS_FIREHOSE': 'Analytics', 'KINESIS_ANALYTICS': 'Analytics',
    'KINESIS_VIDEO': 'Analytics',

    // Application
    'SQS': 'Application', 'SNS': 'Application', 'STEP_FUNCTIONS': 'Application',
    'EVENTBRIDGE': 'Application', 'APPFLOW': 'Application', 'MQ': 'Application',
    'APPSYNC': 'Application', 'SWF': 'Application',

    // AI
    'SAGEMAKER': 'AI', 'COMPREHEND': 'AI', 'REKOGNITION': 'AI',
    'TRANSLATE': 'AI', 'POLLY': 'AI', 'LEX': 'AI',
    'KENDRA': 'AI', 'BEDROCK': 'AI', 'TEXTRACT': 'AI',
    'TRANSCRIBE': 'AI', 'FORECAST': 'AI', 'PERSONALIZE': 'AI',

    // IoT
    'IOT': 'IoT', 'IOT_CORE': 'IoT', 'IOT_EVENTS': 'IoT', 'IOT_ANALYTICS': 'IoT', 'IOT_GREENGRASS': 'IoT',

    // Other
    'AMPLIFY': 'Application', 'DEVICE_FARM': 'Application', 'PINPOINT': 'Application',
    'LOCATION': 'Application',
    'MediaConvert': 'Application', 'MediaLive': 'Application', 'MediaPackage': 'Application', 'MediaStore': 'Application', 'IVS': 'Application',
};

// Formatting Helper
const formatLabel = (label: string): string => {
    if (!label) return '';
    if (label.includes(' ') && /[A-Z]/.test(label)) return label;
    let formatted = label;
    if (formatted.includes('_') || formatted.includes('-')) {
        formatted = formatted.replace(/^(aws_|amazon_)/, '').split(/[_-]/).map(word => {
            if (['vpc', 'ec2', 's3', 'iam', 'rds', 'sns', 'sqs', 'ebs', 'efs', 'api', 'kms', 'nat', 'acl', 'dns'].includes(word.toLowerCase())) {
                return word.toUpperCase();
            }
            return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
        }).join(' ');
    } else {
        formatted = formatted.charAt(0).toUpperCase() + formatted.slice(1).toLowerCase();
    }
    return formatted;
};

// Get Category Icon
const getCategoryIcon = (category: string) => {
    switch (category) {
        case 'Modules': return <BoxIcon size={18} />;
        case 'Design': return <PenTool size={18} />;
        case 'Containers': return <LayoutTemplate size={18} />;
        case 'Compute': return <Cpu size={18} />;
        case 'Network': return <Network size={18} />;
        case 'Storage': return <HardDrive size={18} />;
        case 'Database': return <Database size={18} />;
        case 'Security & Identity': return <ShieldCheck size={18} />;
        case 'Tools': return <Settings size={18} />;
        case 'AI': return <Bot size={18} />;
        case 'Analytics': return <TrendingUp size={18} />;
        case 'Application': return <AppWindow size={18} />;
        case 'IoT': return <Wifi size={18} />;
        case 'Other': return <Grid size={18} />;
        default: return <BoxIcon size={18} />;
    }
};

// Service Grid Item Component
const ServiceGridItem: React.FC<{
    serviceName: string;
    onClick: () => void;
    provider?: 'aws' | 'kubernetes';
    resources: typeof resourceSchemas[string][];
}> = ({ serviceName, onClick, resources }) => {

    // Determine Icon
    const icon = useMemo(() => {
        if (serviceName === 'Group') return <Group size={24} className="text-blue-600" />;

        const normalizedService = serviceName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        const keysToTry = [`aws-${normalizedService}`, `amazon-${normalizedService}`, normalizedService];

        for (const key of keysToTry) {
            if (awsServiceIcons[key]) return getIcon(key);
        }

        // Fallback
        if (resources.length > 0) {
            const sorted = [...resources].sort((a, b) => a.type.length - b.type.length);
            return getIcon(sorted[0].icon || sorted[0].type);
        }
        return <BoxIcon size={24} className="text-slate-400" />;
    }, [serviceName, resources]);

    // Display Name
    const displayName = useMemo(() => {
        if (serviceName === 'APPMESH') return 'App Mesh';
        if (serviceName === 'API_GATEWAY') return 'API Gateway';
        return serviceName.toLowerCase().split(/[_-]/).map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    }, [serviceName]);

    return (
        <button
            onClick={onClick}
            className="flex flex-col items-center justify-center p-1 rounded-lg bg-white border border-zinc-200 hover:bg-slate-50 hover:border-blue-400 transition-all h-20 w-full gap-1 shadow-sm"
            title={displayName}
        >
            <div className="w-8 h-8 flex items-center justify-center">
                {React.cloneElement(icon as React.ReactElement<any>, { size: 24, className: "text-orange-500" })}
            </div>
            <span className="text-[10px] font-medium text-center text-slate-700 leading-tight truncate w-full">
                {displayName}
            </span>
        </button>
    );
};

export const Sidebar: React.FC<SidebarProps> = ({ width }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [activeService, setActiveService] = useState<{ name: string; resources: typeof resourceSchemas[string][]; icon?: React.ReactNode } | null>(null);

    const [selectedVersion, setSelectedVersion] = useState('5.85.0');
    const [isVersionOpen, setIsVersionOpen] = useState(false);

    // Provider Logic
    const [selectedProvider, setSelectedProvider] = useState<'aws' | 'kubernetes'>('aws');
    const [isProviderOpen, setIsProviderOpen] = useState(false);

    const recentVersions = {
        aws: ['5.85.0', '5.84.0', '5.83.0'],
        kubernetes: ['2.24.0', '2.23.0', '2.22.0']
    };

    // Reset version when provider changes
    useEffect(() => {
        setSelectedVersion(recentVersions[selectedProvider][0]);
    }, [selectedProvider]);

    const onDragStart = (event: React.DragEvent, nodeType: string) => {
        event.dataTransfer.setData('application/reactflow', nodeType);
        event.dataTransfer.effectAllowed = 'move';
    };

    const { projectId } = useParams();

    const handleModuleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file || !projectId) {
            if (!projectId) toast.error("Project ID not found");
            return;
        }

        const formData = new FormData();
        formData.append('file', file);
        formData.append('project_id', projectId);

        try {
            toast.loading('Uploading module...');
            const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';
            const response = await fetch(`${apiUrl}/api/runner/modules/upload`, {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.detail || 'Upload failed');
            }

            toast.dismiss();
            toast.success('Module uploaded and extracted successfully');
        } catch (error) {
            toast.dismiss();
            toast.error(error instanceof Error ? error.message : 'Failed to upload module');
            console.error(error);
        }
        event.target.value = '';
    };

    const groupedData = useMemo(() => {
        const categories: Record<string, Record<string, typeof resourceSchemas[string][]>> = {};

        Object.values(resourceSchemas).forEach(schema => {
            if (
                searchTerm &&
                !schema.label.toLowerCase().includes(searchTerm.toLowerCase()) &&
                !schema.type.toLowerCase().includes(searchTerm.toLowerCase())
            ) {
                return;
            }

            const schemaProvider = schema.provider || 'aws';

            if (schemaProvider !== selectedProvider) {
                return;
            }

            let category = serviceCategoryMap[schema.service] || 'Other';
            if (category === 'Other') {
                if (schema.category === 'Containers') category = 'Containers';
                else if (schema.service?.includes('SECURITY') || schema.service?.includes('IAM')) category = 'Security & Identity';
                else if (schema.service?.includes('DATABASE') || schema.service?.includes('DB')) category = 'Database';
                else if (schema.service?.includes('COMPUTE')) category = 'Compute';
                else if (selectedProvider === 'kubernetes') category = schema.category || 'Other';
            }

            const service = schema.service || 'Other';

            if (!categories[category]) categories[category] = {};
            if (!categories[category][service]) categories[category][service] = [];

            categories[category][service].push(schema);
        });

        // Sort Categories
        const sortedCategories: typeof categories = {};
        const orderedCategoryNames = [
            'Modules', 'Design', 'Containers', 'Compute', 'Network', 'Storage',
            'Database', 'Security & Identity', 'Tools', 'AI', 'Analytics',
            'Application', 'IoT', 'Other'
        ];

        orderedCategoryNames.forEach(cat => {
            if (categories[cat]) {
                sortedCategories[cat] = categories[cat];
                delete categories[cat];
            }
        });

        Object.keys(categories).sort().forEach(cat => {
            sortedCategories[cat] = categories[cat];
        });

        return { sortedCategories };
    }, [searchTerm, selectedProvider]);

    // Back Handler
    const handleBack = () => setActiveService(null);

    return (
        <div id="sidebar-panel" style={{
            width: width ? `${width}px` : '280px',
            height: '100%',
            backgroundColor: 'var(--color-bg)',
            borderRight: '1px solid var(--color-border)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden'
        }}>
            {/* Header / Search / Detail Header */}
            <div className="flex flex-col bg-white border-b border-zinc-200">
                {!activeService ? (
                    /* Main Header */
                    <div className="p-4 space-y-3">
                        {/* Provider Selector Row */}
                        <div className="flex items-center gap-2">
                            {/* Provider Dropdown */}
                            <div className="relative group">
                                <button
                                    onClick={() => setIsProviderOpen(!isProviderOpen)}
                                    className="flex items-center gap-2 px-2.5 py-1.5 bg-zinc-50 border border-zinc-200 rounded-md text-xs font-medium hover:bg-zinc-100 transition-colors"
                                >
                                    {selectedProvider === 'aws' ? (
                                        <img src="https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg" alt="AWS" className="w-4 h-3 object-contain" />
                                    ) : (
                                        <img src={KubernetesLogo} alt="K8s" className="w-3.5 h-3.5 object-contain" />
                                    )}
                                    <span className="capitalize">{selectedProvider}</span>
                                    <ChevronDown size={12} className="text-zinc-400" />
                                </button>
                                {isProviderOpen && (
                                    <>
                                        <div className="fixed inset-0 z-40" onClick={() => setIsProviderOpen(false)} />
                                        <div className="absolute left-0 top-full mt-1 w-40 bg-white border border-zinc-200 rounded-md shadow-lg py-1 z-50">
                                            <button onClick={() => { setSelectedProvider('aws'); setIsProviderOpen(false); }} className="w-full text-left px-3 py-2 text-xs hover:bg-zinc-50 flex items-center gap-2">
                                                <img src="https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg" alt="AWS" className="w-4 h-3 object-contain" /> AWS
                                            </button>
                                            <button onClick={() => { setSelectedProvider('kubernetes'); setIsProviderOpen(false); }} className="w-full text-left px-3 py-2 text-xs hover:bg-zinc-50 flex items-center gap-2">
                                                <img src={KubernetesLogo} alt="K8s" className="w-3.5 h-3.5 object-contain" /> Kubernetes
                                            </button>
                                        </div>
                                    </>
                                )}
                            </div>

                            {/* Simple Version Badge */}
                            <div className="relative">
                                <button onClick={() => setIsVersionOpen(!isVersionOpen)} className="text-xs text-zinc-500 hover:text-zinc-800 flex items-center gap-1">
                                    {selectedVersion} <ChevronDown size={10} />
                                </button>
                                {isVersionOpen && (
                                    <>
                                        <div className="fixed inset-0 z-40" onClick={() => setIsVersionOpen(false)} />
                                        <div className="absolute left-0 top-full mt-1 w-32 bg-white border border-zinc-200 rounded-lg shadow-lg py-1 z-50">
                                            {recentVersions[selectedProvider].map(v => (
                                                <button key={v} onClick={() => { setSelectedVersion(v); setIsVersionOpen(false); }} className="w-full text-left px-3 py-1.5 text-xs hover:bg-zinc-50">{v}</button>
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Search */}
                        <div className="relative">
                            <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-400" />
                            <input
                                type="text"
                                placeholder="Search services..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-8 pr-3 py-2 text-sm bg-zinc-50 border border-zinc-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                            />
                        </div>
                    </div>
                ) : (
                    /* Detail Header */
                    <div className="flex items-center gap-3 p-4 bg-white border-b border-zinc-100 shadow-sm z-10 transition-all animate-in slide-in-from-right-2">
                        <button onClick={handleBack} className="p-1.5 hover:bg-zinc-100 rounded-md transition-colors text-zinc-500">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
                        </button>
                        <div className="flex items-center gap-2">
                            {/* Use icon from active service */}
                            <div className="w-6 h-6 flex items-center justify-center p-0.5 bg-orange-50 rounded text-orange-600">
                                {activeService.icon ? React.cloneElement(activeService.icon as React.ReactElement<any>, { size: 16 }) : <BoxIcon size={16} />}
                            </div>
                            <span className="font-semibold text-zinc-800 text-sm">{activeService.name}</span>
                        </div>
                    </div>
                )}
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto bg-zinc-50/50">
                {!activeService ? (
                    /* MAIN VIEW: Categories + Service Grids */
                    <div className="pb-8">
                        {Object.entries(groupedData.sortedCategories).map(([category, servicesMap]) => {
                            const services = Object.entries(servicesMap);
                            if (services.length === 0 && category !== "Modules") return null;

                            return (
                                <SidebarSection
                                    key={category}
                                    title={category}
                                    icon={getCategoryIcon(category)}
                                >
                                    {category === "Modules" && (<div className="mb-2 px-1"><label className="flex items-center justify-center gap-2 w-full p-2 bg-slate-50 border border-dashed border-slate-300 rounded-md cursor-pointer text-xs font-medium text-slate-600 hover:bg-slate-100 transition-colors"><Upload size={14} /> Import Terraform Module<input type="file" accept=".zip" className="hidden" onChange={handleModuleUpload} /></label></div>)}

                                    {category === "Design" ? (
                                        // Flattened Design Category (Directly Draggable)
                                        <div className="grid grid-cols-4 gap-2 px-1 py-1">
                                            {Object.values(servicesMap).flat().map((resource) => (
                                                <div
                                                    key={resource.type}
                                                    draggable={true}
                                                    onDragStart={(e) => {
                                                        e.dataTransfer.setData('application/reactflow', resource.type);
                                                        e.dataTransfer.effectAllowed = 'move';
                                                    }}
                                                    className="flex flex-col items-center justify-center p-2 rounded-lg border border-slate-200 bg-white hover:border-blue-500 hover:shadow-sm transition-all cursor-grab active:cursor-grabbing group h-20"
                                                >
                                                    <div className="mb-1 text-slate-500 group-hover:text-blue-600 transition-colors">
                                                        {(() => {
                                                            if (resource.type.startsWith('shape') || awsServiceIcons[resource.type] || awsServiceIcons[`aws-${resource.type}`]) {
                                                                return getIcon(resource.type, 24);
                                                            }
                                                            return <BoxIcon size={24} />;
                                                        })()}
                                                    </div>
                                                    <span className="text-[10px] font-medium text-slate-600 text-center leading-tight line-clamp-2 px-1">
                                                        {resource.label}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        // Standard Service Grid
                                        <div className="grid grid-cols-4 gap-2 px-1 py-1">
                                            {services.sort((a, b) => a[0].localeCompare(b[0])).map(([serviceName, resources]) => (
                                                <ServiceGridItem
                                                    key={serviceName}
                                                    serviceName={serviceName}
                                                    resources={resources}

                                                    onClick={() => {
                                                        // Clean display name for header
                                                        let name = serviceName;
                                                        if (name === 'APPMESH') name = 'App Mesh';
                                                        else if (name === 'API_GATEWAY') name = 'API Gateway';
                                                        else name = name.toLowerCase().split(/[_-]/).map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

                                                        // Calculate Icon (Same logic as Grid Item to ensure consistency)
                                                        let serviceIcon: React.ReactNode = <BoxIcon size={24} className="text-slate-400" />;
                                                        if (serviceName === 'Group') {
                                                            serviceIcon = <Group size={24} className="text-blue-600" />;
                                                        } else {
                                                            const normalizedService = serviceName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
                                                            const keysToTry = [`aws-${normalizedService}`, `amazon-${normalizedService}`, normalizedService];
                                                            let found = false;
                                                            for (const key of keysToTry) {
                                                                if (awsServiceIcons[key]) {
                                                                    serviceIcon = getIcon(key);
                                                                    found = true;
                                                                    break;
                                                                }
                                                            }
                                                            if (!found && resources.length > 0) {
                                                                const sorted = [...resources].sort((a, b) => a.type.length - b.type.length);
                                                                serviceIcon = getIcon(sorted[0].icon || sorted[0].type);
                                                            }
                                                        }

                                                        setActiveService({ name, resources, icon: serviceIcon });
                                                    }}
                                                />
                                            ))}
                                        </div>
                                    )}
                                </SidebarSection>
                            );
                        })}
                    </div>
                ) : (
                    /* DETAIL VIEW: Resource List */
                    <div className="py-2 animate-in slide-in-from-right-4 duration-200">
                        {activeService.resources.map(resource => {
                            // Icon Logic: specific resource icon -> service icon -> box fallback


                            // Check if getIcon returned the default BoxIcon (conceptually) or if we want to force inheritance
                            // Actually, let's just check if the specific icon exists in our map. If NOT, use parent.

                            // We don't have direct access to the map's keys here easily without importing it again or checking `awsServiceIcons`.
                            // Heuristic: If it returned a generic Box (hard to tell from component) OR if we just prefer parent icon for AWS.

                            // Stronger Heuristic: If provider is AWS, use the Service Icon for everything in the list 
                            // unless we explicitly know it has a unique icon.
                            // But for now, let's just use the Parent Service Icon as the default if it exists.
                            // And if the specific resource type has a match in `awsServiceIcons`, use that.

                            let finalIcon = activeService.icon; // Default to parent

                            if (resource.type.startsWith('shape_') || awsServiceIcons[resource.type] || awsServiceIcons[`aws-${resource.type}`]) {
                                finalIcon = getIcon(resource.type);
                            }

                            return (
                                <div
                                    key={resource.type}
                                    draggable
                                    onDragStart={(e) => onDragStart(e, resource.type)}
                                    className="flex items-start gap-3 p-3 mx-2 mb-1 bg-white border border-zinc-200 hover:border-blue-400 hover:shadow-md cursor-grab active:cursor-grabbing rounded-lg transition-all group"
                                >
                                    <div className="w-8 h-8 flex-shrink-0 flex items-center justify-center bg-zinc-50 rounded-md border border-zinc-100 group-hover:bg-blue-50 group-hover:border-blue-100 transition-colors">
                                        {/* Larger Icons for List View */}
                                        {finalIcon ?
                                            React.cloneElement(finalIcon as React.ReactElement<any>, { size: 20, className: "text-orange-600" })
                                            : <BoxIcon size={20} className="text-slate-400" />
                                        }
                                    </div>
                                    <div className="flex flex-col min-w-0">
                                        <span className="text-sm font-medium text-zinc-700 group-hover:text-blue-700 truncate">
                                            {formatLabel(resource.label)}
                                        </span>
                                        <span className="text-[10px] font-mono text-zinc-400 truncate">
                                            {resource.type}
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};
