
export interface ScriptStep {
    id: string;
    routePattern: string; // Regex or glob for route matching e.g. '/projects' or '/project/:id'
    title: string;
    description: string;
    targetSelector?: string;
    actionType?: 'click' | 'input' | 'submit' | 'wait';
    videoSrc: string; // URL for the video clip
    nextStepId?: string; // Pointer to next step
}

// Helper to check if current location matches pattern
export const isRouteMatch = (pattern: string, pathname: string) => {
    if (pattern === '*') return true;
    // Simple exact match or startWith for now
    if (pattern.includes(':')) {
        // loose match for params like /project/:id
        const base = pattern.split('/:')[0];
        return pathname.startsWith(base);
    }
    return pathname === pattern;
};

export const ONBOARDING_SCRIPT: ScriptStep[] = [
    // --- 1. Dashboard ---
    {
        id: 'intro-dashboard',
        routePattern: '/projects',
        title: 'Welcome to CloudPad',
        description: 'Welcome, Commander. This is your Mission Control. Here you can manage all your infrastructure projects.',
        videoSrc: '',
        actionType: 'wait',
        // audioSrc: '/audio/guide/intro-dashboard.mp3', // Example
        nextStepId: 'create-project'
    },
    {
        id: 'create-project',
        routePattern: '/projects',
        title: 'Initialize Project',
        description: 'Start by creating a new project. Click the "New Project" button to begin.',
        videoSrc: '',
        targetSelector: '#new-project-btn',
        actionType: 'click',
        nextStepId: 'project-create-name'
    },

    // --- 2. New Project Page ---
    {
        id: 'project-create-name',
        routePattern: '/projects/new',
        title: 'Project Name',
        description: 'Give your new project a descriptive name.',
        videoSrc: '',
        targetSelector: 'input[name="name"]',
        actionType: 'input',
        nextStepId: 'project-create-submit'
    },
    {
        id: 'project-create-submit',
        routePattern: '/projects/new',
        title: 'Create Project',
        description: 'Click Submit to set up your workspace.',
        videoSrc: '',
        targetSelector: 'button[type="submit"]',
        actionType: 'click',
        nextStepId: 'editor-welcome'
    },

    // --- 3. Editor (Infrastructure Design) ---
    {
        id: 'editor-welcome',
        routePattern: '/projects/:id',
        title: 'Project Editor',
        description: 'This is the visual editor. Use the toolbar on the left to add resources to your infrastructure.',
        videoSrc: '',
        actionType: 'wait',
        nextStepId: 'check-provider'
    },
    {
        id: 'check-provider',
        routePattern: '/projects/:id',
        title: 'Verify Provider',
        description: 'Ensure the AWS provider is selected in the top bar.',
        videoSrc: '',
        targetSelector: '#provider-select-btn',
        actionType: 'wait', // Wait logic allows user to switch if needed, or just proceeds
        nextStepId: 'drag-resource'
    },
    {
        id: 'drag-resource',
        routePattern: '/projects/:id',
        title: 'Add Resource',
        description: 'Drag and drop an AWS S3 Bucket from the Storage section onto the canvas.',
        videoSrc: '',
        targetSelector: '#resource-item-aws-s3-bucket',
        actionType: 'click',
        nextStepId: 'config-resource'
    },
    {
        id: 'config-resource',
        routePattern: '/projects/:id',
        title: 'Configure Resource',
        description: 'Now, configure the bucket. Type a unique name in the properties panel.',
        videoSrc: '',
        targetSelector: '#input-bucket-name',
        actionType: 'input',
        nextStepId: 'check-ai-issues'
    },

    // --- 4. AI & Insights ---
    {
        id: 'check-ai-issues',
        routePattern: '/projects/:id',
        title: 'AI Architecture Analysis',
        description: 'Open the Tools menu to see AI-detected architecture issues and suggestions.',
        videoSrc: '',
        targetSelector: '#tools-menu-trigger',
        actionType: 'click',
        nextStepId: 'view-code'
    },

    // --- 5. Code & Governance ---
    {
        id: 'view-code',
        routePattern: '/projects/:id',
        title: 'Inspect Framework',
        description: 'Every visual change generates infrastructure code automatically. Switch to Code View to see the Terraform.',
        videoSrc: '',
        targetSelector: '#view-tab-code',
        actionType: 'click',
        nextStepId: 'check-cost'
    },
    {
        id: 'check-cost',
        routePattern: '/projects/:id',
        title: 'AI Cost Estimation',
        description: 'CloudPad uses AI to estimate your monthly cloud bill based on your design.',
        videoSrc: '',
        targetSelector: '#view-tab-cost',
        actionType: 'click',
        nextStepId: 'check-governance'
    },
    {
        id: 'check-governance',
        routePattern: '/projects/:id',
        title: 'Security & Governance',
        description: 'Our AI also scans for security vulnerabilities and compliance issues. Open the Governance view.',
        videoSrc: '',
        targetSelector: '#view-tab-governance',
        actionType: 'click',
        nextStepId: 'lifecycle-actions'
    },

    // --- 6. Lifecycle ---
    {
        id: 'lifecycle-actions',
        routePattern: '/projects/:id',
        title: 'Deployment Lifecycle',
        description: 'Use the Terraform Actions menu to Plan, Apply, or Destroy your infrastructure.',
        videoSrc: '',
        targetSelector: '#terraform-actions-trigger',
        actionType: 'wait',
        nextStepId: 'finish'
    },

    {
        id: 'finish',
        routePattern: '*',
        title: 'Guide Complete',
        description: 'You are all set. Explore the panels or invite your team to collaborate in real-time.',
        videoSrc: '',
        actionType: 'wait',
        nextStepId: undefined
    }
];
