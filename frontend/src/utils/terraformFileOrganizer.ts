import type { Node, Edge } from 'reactflow';
import { generateResourceConfig } from './terraformGenerator';

export interface TerraformFile {
  name: string;
  content: string;
}

export const organizeTerraformByFiles = (nodes: Node[], edges: Edge[] = []): TerraformFile[] => {
  const files: TerraformFile[] = [];

  // Provider configuration
  const providerContent = `terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~\u003e 5.0"
    }
  }
}

provider "aws" {
  region = var.aws_region
}
`;
  files.push({ name: 'providers.tf', content: providerContent });

  // Variables
  const variablesContent = `variable "aws_region" {
  description = "AWS region"
  type        = string
  default     = "us-east-1"
}

variable "tags" {
  description = "Common tags for all resources"
  type        = map(string)
  default     = {}
}
`;
  files.push({ name: 'variables.tf', content: variablesContent });

  // Group resources by type for separate files
  const resourcesByType: Record<string, string[]> = {};

  nodes.forEach(node => {
    const config = generateResourceConfig(node, edges, nodes);
    if (!config) return;

    // Determine file name based on resource type
    // e.g. aws-s3-bucket -> s3.tf
    // aws-ec2 -> ec2.tf
    // UPDATED: User requested all resources to be in main.tf
    const filePrefix = 'main';

    /* 
    // Old logic to split files
    if (node.data.type && node.data.type.startsWith('aws-')) {
      const parts = node.data.type.split('-');
      if (parts.length > 1) {
        filePrefix = parts[1]; // e.g. 's3', 'ec2', 'vpc'
      }
    }
    */

    if (!resourcesByType[filePrefix]) {
      resourcesByType[filePrefix] = [];
    }
    resourcesByType[filePrefix].push(config);
  });

  // Create files for each resource type
  Object.entries(resourcesByType).forEach(([prefix, configs]) => {
    files.push({
      name: `${prefix}.tf`,
      content: configs.join('\n\n') + '\n'
    });
  });

  // Outputs
  const outputsContent = `output "resource_ids" {
  description = "IDs of created resources"
  value = {
${nodes.map(node => {
    const resourceType = node.data.type.replace(/-/g, '_');
    const resourceName = node.data.label.toLowerCase().replace(/[^a-z0-9]/g, '_');
    return `    ${resourceName} = ${resourceType}.${resourceName}.id`;
  }).join('\n')}
  }
}
`;

  if (nodes.length > 0) {
    files.push({ name: 'outputs.tf', content: outputsContent });
  }

  // Backend configuration
  const backendContent = `terraform {
  backend "s3" {
    bucket = "terraform-state-bucket"
    key    = "infrastructure/terraform.tfstate"
    region = "us-east-1"
  }
}
`;
  files.push({ name: 'backend.tf', content: backendContent });

  // Locals
  const localsContent = `locals {
  common_tags = {
    Environment = "production"
    ManagedBy   = "Terraform"
  }
}
`;
  files.push({ name: 'locals.tf', content: localsContent });

  // terraform.tfvars
  const tfvarsContent = `aws_region = "us-east-1"

tags = {
  Project = "Infrastructure"
  Team    = "DevOps"
}
`;
  files.push({ name: 'terraform.tfvars', content: tfvarsContent });

  return files;
};
