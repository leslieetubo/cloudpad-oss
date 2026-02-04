export interface Project {
    id: string;
    name: string;
    description: string;
    provider: 'aws' | 'azure' | 'gcp';
    region: string;
    template: string;
    resourceCount: number;
    estimatedCost: number;
    createdAt: string;
    updatedAt: string;
}

export const PROJECT_TEMPLATES = [
    {
        id: 'blank',
        name: 'Blank Project',
        description: 'Start from scratch with an empty canvas',
        icon: '📄',
        resources: []
    },
    {
        id: 'web-app',
        name: 'Web Application',
        description: 'EC2, Load Balancer, RDS, and S3 for a web app',
        icon: '🌐',
        resources: ['EC2', 'ALB', 'RDS', 'S3']
    },
    {
        id: 'serverless',
        name: 'Serverless API',
        description: 'Lambda, API Gateway, and DynamoDB',
        icon: '⚡',
        resources: ['Lambda', 'API Gateway', 'DynamoDB']
    },
    {
        id: 'data-pipeline',
        name: 'Data Pipeline',
        description: 'S3, Lambda, Glue, and Athena for data processing',
        icon: '📊',
        resources: ['S3', 'Lambda', 'Glue', 'Athena']
    },
    {
        id: 'container-app',
        name: 'Container Application',
        description: 'ECS, ECR, and Application Load Balancer',
        icon: '🐳',
        resources: ['ECS', 'ECR', 'ALB']
    }
];

export const AWS_REGIONS = [
    { id: 'us-east-1', name: 'US East (N. Virginia)' },
    { id: 'us-east-2', name: 'US East (Ohio)' },
    { id: 'us-west-1', name: 'US West (N. California)' },
    { id: 'us-west-2', name: 'US West (Oregon)' },
    { id: 'eu-west-1', name: 'Europe (Ireland)' },
    { id: 'eu-central-1', name: 'Europe (Frankfurt)' },
    { id: 'ap-southeast-1', name: 'Asia Pacific (Singapore)' },
    { id: 'ap-northeast-1', name: 'Asia Pacific (Tokyo)' }
];
