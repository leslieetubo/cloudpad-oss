export interface ResourceField {
    name: string;
    label: string;
    type: 'string' | 'number' | 'boolean' | 'select' | 'json' | 'map' | 'multiselect';
    required?: boolean;
    defaultValue?: string | number | boolean;
    options?: string[];
    description?: string;
    placeholder?: string;
}

export interface ResourceSchema {
    type: string;
    label: string;
    category: string;
    service: string;
    provider?: 'aws' | 'kubernetes';
    icon: string;
    color: string;
    isContainer?: boolean;
    documentationUrl?: string;
    boto3Url?: string;
    subTypes?: string[];
    examples?: { name: string; code_block: string }[];
    fields: ResourceField[];
    additionalFields?: ResourceField[];
    boto3Fields?: ResourceField[];
}
