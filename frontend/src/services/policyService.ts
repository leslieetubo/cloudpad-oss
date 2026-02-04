export class PolicyService {
    async getPolicies(_projectId: string) {
        // Return mock data for now
        return [
            {
                id: '1',
                name: 'ec2-check-tags.yml',
                type: 'custodian',
                content: `policies:
  - name: ec2-check-tags
    resource: aws.ec2
    filters:
      - "tag:Environment": absent`,
            },
        ];
    }

    async savePolicy(_projectId: string, policy: any) {
        console.log('Saving policy', policy);
        return { success: true };
    }

    async runPolicy(_projectId: string, policyContent: string) {
        console.log('Running policy', policyContent);
        return {
            success: true,
            output: '[INFO] Policy execution started...'
        };
    }
}

export const policyService = new PolicyService();
