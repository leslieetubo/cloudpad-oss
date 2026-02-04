import type { ResourceSchema } from './resourceTypes';

export const kubernetesSchemas: Record<string, ResourceSchema> = {
    // --- Workloads ---
    'kubernetes-pod': {
        type: 'kubernetes-pod',
        provider: 'kubernetes',
        label: 'Pod',
        category: 'Containers',
        service: 'Workloads',
        icon: 'kubernetes-pod',
        color: '#326ce5',
        fields: [
            { name: 'metadata', label: 'Metadata', type: 'map', required: true },
            { name: 'spec', label: 'Spec', type: 'json', required: true }
        ]
    },
    'kubernetes-deployment': {
        type: 'kubernetes-deployment',
        provider: 'kubernetes',
        label: 'Deployment',
        category: 'Containers',
        service: 'Workloads',
        icon: 'kubernetes-deployment',
        color: '#326ce5',
        fields: [
            { name: 'metadata', label: 'Metadata', type: 'map', required: true },
            { name: 'spec', label: 'Spec', type: 'json', required: true }
        ]
    },
    'kubernetes-daemonset': {
        type: 'kubernetes-daemonset',
        provider: 'kubernetes',
        label: 'DaemonSet',
        category: 'Containers',
        service: 'Workloads',
        icon: 'kubernetes-daemonset',
        color: '#326ce5',
        fields: [
            { name: 'metadata', label: 'Metadata', type: 'map', required: true },
            { name: 'spec', label: 'Spec', type: 'json', required: true }
        ]
    },
    'kubernetes-statefulset': {
        type: 'kubernetes-statefulset',
        provider: 'kubernetes',
        label: 'StatefulSet',
        category: 'Containers',
        service: 'Workloads',
        icon: 'kubernetes-statefulset',
        color: '#326ce5',
        fields: [
            { name: 'metadata', label: 'Metadata', type: 'map', required: true },
            { name: 'spec', label: 'Spec', type: 'json', required: true }
        ]
    },
    'kubernetes-job': {
        type: 'kubernetes-job',
        provider: 'kubernetes',
        label: 'Job',
        category: 'Containers',
        service: 'Workloads',
        icon: 'kubernetes-job',
        color: '#326ce5',
        fields: [
            { name: 'metadata', label: 'Metadata', type: 'map', required: true },
            { name: 'spec', label: 'Spec', type: 'json', required: true }
        ]
    },
    'kubernetes-cron-job': {
        type: 'kubernetes-cron-job',
        provider: 'kubernetes',
        label: 'CronJob',
        category: 'Containers',
        service: 'Workloads',
        icon: 'kubernetes-cron-job',
        color: '#326ce5',
        fields: [
            { name: 'metadata', label: 'Metadata', type: 'map', required: true },
            { name: 'spec', label: 'Spec', type: 'json', required: true }
        ]
    },

    // --- Network ---
    'kubernetes-service': {
        type: 'kubernetes-service',
        provider: 'kubernetes',
        label: 'Service',
        category: 'Network',
        service: 'Network',
        icon: 'kubernetes-service',
        color: '#326ce5',
        fields: [
            { name: 'metadata', label: 'Metadata', type: 'map', required: true },
            { name: 'spec', label: 'Spec', type: 'json', required: true }
        ]
    },
    'kubernetes-ingress': {
        type: 'kubernetes-ingress',
        provider: 'kubernetes',
        label: 'Ingress',
        category: 'Network',
        service: 'Network',
        icon: 'kubernetes-ingress',
        color: '#326ce5',
        fields: [
            { name: 'metadata', label: 'Metadata', type: 'map', required: true },
            { name: 'spec', label: 'Spec', type: 'json', required: true }
        ]
    },
    'kubernetes-network-policy': {
        type: 'kubernetes-network-policy',
        provider: 'kubernetes',
        label: 'Network Policy',
        category: 'Network',
        service: 'Network',
        icon: 'kubernetes-network-policy', // Assumes mapped in resourceIcons
        color: '#326ce5',
        fields: [
            { name: 'metadata', label: 'Metadata', type: 'map', required: true },
            { name: 'spec', label: 'Spec', type: 'json', required: true }
        ]
    },

    // --- Configuration ---
    'kubernetes-config-map': {
        type: 'kubernetes-config-map',
        provider: 'kubernetes',
        label: 'ConfigMap',
        category: 'Configuration',
        service: 'Configuration',
        icon: 'kubernetes-config-map',
        color: '#326ce5',
        fields: [
            { name: 'metadata', label: 'Metadata', type: 'map', required: true },
            { name: 'data', label: 'Data', type: 'map', required: false }
        ]
    },
    'kubernetes-secret': {
        type: 'kubernetes-secret',
        provider: 'kubernetes',
        label: 'Secret',
        category: 'Configuration',
        service: 'Configuration',
        icon: 'kubernetes-secret',
        color: '#326ce5',
        fields: [
            { name: 'metadata', label: 'Metadata', type: 'map', required: true },
            { name: 'data', label: 'Data', type: 'map', required: false },
            { name: 'type', label: 'Type', type: 'string', required: false }
        ]
    },
    'kubernetes-hpa': {
        type: 'kubernetes-hpa',
        provider: 'kubernetes',
        label: 'HPA',
        category: 'Configuration',
        service: 'Configuration',
        icon: 'kubernetes-hpa',
        color: '#326ce5',
        fields: [
            { name: 'metadata', label: 'Metadata', type: 'map', required: true },
            { name: 'spec', label: 'Spec', type: 'json', required: true }
        ]
    },
    'kubernetes-limit-range': {
        type: 'kubernetes-limit-range',
        provider: 'kubernetes',
        label: 'Limit Range',
        category: 'Configuration',
        service: 'Configuration',
        icon: 'kubernetes-limit-range',
        color: '#326ce5',
        fields: [
            { name: 'metadata', label: 'Metadata', type: 'map', required: true },
            { name: 'spec', label: 'Spec', type: 'json', required: true }
        ]
    },
    'kubernetes-resource-quota': {
        type: 'kubernetes-resource-quota',
        provider: 'kubernetes',
        label: 'Resource Quota',
        category: 'Configuration',
        service: 'Configuration',
        icon: 'kubernetes-resource-quota',
        color: '#326ce5',
        fields: [
            { name: 'metadata', label: 'Metadata', type: 'map', required: true },
            { name: 'spec', label: 'Spec', type: 'json', required: true }
        ]
    },


    // --- Storage ---
    'kubernetes-pvc': {
        type: 'kubernetes-pvc',
        provider: 'kubernetes',
        label: 'PVC',
        category: 'Storage',
        service: 'Storage',
        icon: 'kubernetes-pvc',
        color: '#326ce5',
        fields: [
            { name: 'metadata', label: 'Metadata', type: 'map', required: true },
            { name: 'spec', label: 'Spec', type: 'json', required: true }
        ]
    },
    'kubernetes-pv': {
        type: 'kubernetes-pv',
        provider: 'kubernetes',
        label: 'Persistent Volume',
        category: 'Storage',
        service: 'Storage',
        icon: 'kubernetes-pv',
        color: '#326ce5',
        fields: [
            { name: 'metadata', label: 'Metadata', type: 'map', required: true },
            { name: 'spec', label: 'Spec', type: 'json', required: true }
        ]
    },
    'kubernetes-storage-class': {
        type: 'kubernetes-storage-class',
        provider: 'kubernetes',
        label: 'Storage Class',
        category: 'Storage',
        service: 'Storage',
        icon: 'kubernetes-storage-class',
        color: '#326ce5',
        fields: [
            { name: 'metadata', label: 'Metadata', type: 'map', required: true },
            { name: 'storage_provisioner', label: 'Provisioner', type: 'string', required: true }
        ]
    },

    // --- RBAC ---
    'kubernetes-service-account': {
        type: 'kubernetes-service-account',
        provider: 'kubernetes',
        label: 'Service Account',
        category: 'RBAC',
        service: 'RBAC',
        icon: 'kubernetes-service-account',
        color: '#326ce5',
        fields: [
            { name: 'metadata', label: 'Metadata', type: 'map', required: true }
        ]
    },
    'kubernetes-role': {
        type: 'kubernetes-role',
        provider: 'kubernetes',
        label: 'Role',
        category: 'RBAC',
        service: 'RBAC',
        icon: 'kubernetes-role',
        color: '#326ce5',
        fields: [
            { name: 'metadata', label: 'Metadata', type: 'map', required: true },
            { name: 'rule', label: 'Rules', type: 'json', required: true }
        ]
    },
    'kubernetes-role-binding': {
        type: 'kubernetes-role-binding',
        provider: 'kubernetes',
        label: 'Role Binding',
        category: 'RBAC',
        service: 'RBAC',
        icon: 'kubernetes-role-binding',
        color: '#326ce5',
        fields: [
            { name: 'metadata', label: 'Metadata', type: 'map', required: true },
            { name: 'role_ref', label: 'Role Ref', type: 'map', required: true },
            { name: 'subject', label: 'Subjects', type: 'json', required: true }
        ]
    },
    'kubernetes-cluster-role': {
        type: 'kubernetes-cluster-role',
        provider: 'kubernetes',
        label: 'Cluster Role',
        category: 'RBAC',
        service: 'RBAC',
        icon: 'kubernetes-cluster-role',
        color: '#326ce5',
        fields: [
            { name: 'metadata', label: 'Metadata', type: 'map', required: true },
            { name: 'rule', label: 'Rules', type: 'json', required: true }
        ]
    },
    'kubernetes-cluster-role-binding': {
        type: 'kubernetes-cluster-role-binding',
        provider: 'kubernetes',
        label: 'Cluster Role Binding',
        category: 'RBAC',
        service: 'RBAC',
        icon: 'kubernetes-cluster-role-binding',
        color: '#326ce5',
        fields: [
            { name: 'metadata', label: 'Metadata', type: 'map', required: true },
            { name: 'role_ref', label: 'Role Ref', type: 'map', required: true },
            { name: 'subject', label: 'Subjects', type: 'json', required: true }
        ]
    },

    // --- Cluster ---
    'kubernetes-namespace': {
        type: 'kubernetes-namespace',
        provider: 'kubernetes',
        label: 'Namespace',
        category: 'Cluster',
        service: 'Cluster',
        icon: 'kubernetes-namespace',
        color: '#326ce5',
        fields: [
            { name: 'metadata', label: 'Metadata', type: 'map', required: true }
        ]
    },
    'kubernetes-node': {
        type: 'kubernetes-node', // Typically a data source, but user often visualizes it
        provider: 'kubernetes',
        label: 'Node',
        category: 'Cluster',
        service: 'Cluster',
        icon: 'kubernetes-node',
        color: '#326ce5',
        fields: [
            { name: 'metadata', label: 'Metadata', type: 'map', required: true }
        ]
    }
};
