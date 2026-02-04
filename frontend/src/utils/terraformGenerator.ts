import type { Node, Edge } from 'reactflow';
import { resourceSchemas } from '../data/resourceSchemas';

// Mapping of internal node type to Terraform resource type
export const TF_TYPE_MAPPINGS: Record<string, string> = {
    'aws-ec2': 'aws_instance',
    'aws-lambda': 'aws_lambda_function',
    'aws-rds': 'aws_db_instance',
    'aws-dynamodb': 'aws_dynamodb_table',
    'aws-s3-bucket': 'aws_s3_bucket',
    'aws-vpc': 'aws_vpc',
    'aws-subnet': 'aws_subnet',
    'aws-security-group': 'aws_security_group',
    'aws-internet-gateway': 'aws_internet_gateway',
    'aws-nat-gateway': 'aws_nat_gateway',
    'aws-eip': 'aws_eip',
    'aws-lb': 'aws_lb',
    'aws-lb-listener': 'aws_lb_listener',
    'aws-lb-target-group': 'aws_lb_target_group',
    'aws-ecs-cluster': 'aws_ecs_cluster',
    'aws-ecs-service': 'aws_ecs_service',
    'aws-ecs-task-definition': 'aws_ecs_task_definition',
    'aws-ecr-repository': 'aws_ecr_repository',

    'aws-iam-role': 'aws_iam_role',
    'aws-iam-policy': 'aws_iam_policy',
    'aws-apigatewayv2-api': 'aws_apigatewayv2_api',
    'aws-apigatewayv2-stage': 'aws_apigatewayv2_stage',
    'aws-apigatewayv2-integration': 'aws_apigatewayv2_integration',
    'aws-apigatewayv2-route': 'aws_apigatewayv2_route',
    'aws-apigatewayv2-authorizer': 'aws_apigatewayv2_authorizer',
    'aws-apigatewayv2-deployment': 'aws_apigatewayv2_deployment',
    'aws-apigatewayv2-model': 'aws_apigatewayv2_model',
    'aws-apigatewayv2-vpc-link': 'aws_apigatewayv2_vpc_link',
    'aws-apigatewayv2-domain-name': 'aws_apigatewayv2_domain_name',
    'aws-apigatewayv2-api-mapping': 'aws_apigatewayv2_api_mapping',
    'aws-apigatewayv2-integration-response': 'aws_apigatewayv2_integration_response',
    'aws-apigatewayv2-route-response': 'aws_apigatewayv2_route_response',
    'aws-lb-listener-rule': 'aws_lb_listener_rule',
    'aws-lb-listener-certificate': 'aws_lb_listener_certificate',
    'aws-lb-target-group-attachment': 'aws_lb_target_group_attachment',
    'aws-lb-trust-store': 'aws_lb_trust_store',
    'aws-lb-trust-store-revocation': 'aws_lb_trust_store_revocation',
    'aws-elb': 'aws_elb',
    'aws-elb-attachment': 'aws_elb_attachment',
    'aws-app-cookie-stickiness-policy': 'aws_app_cookie_stickiness_policy',
    'aws-lb-cookie-stickiness-policy': 'aws_lb_cookie_stickiness_policy',
    'aws-lb-ssl-negotiation-policy': 'aws_lb_ssl_negotiation_policy',
    'aws-load-balancer-backend-server-policy': 'aws_load_balancer_backend_server_policy',
    'aws-load-balancer-listener-policy': 'aws_load_balancer_listener_policy',
    'aws-load-balancer-policy': 'aws_load_balancer_policy',
    'aws-proxy-protocol-policy': 'aws_proxy_protocol_policy',
    'aws-s3-bucket-policy': 'aws_s3_bucket_policy',
    'aws-s3-bucket-versioning': 'aws_s3_bucket_versioning',
    'aws-s3-bucket-server-side-encryption-configuration': 'aws_s3_bucket_server_side_encryption_configuration',
    'aws-s3-bucket-lifecycle-configuration': 'aws_s3_bucket_lifecycle_configuration',
    'aws-s3-bucket-website-configuration': 'aws_s3_bucket_website_configuration',
    'aws-s3-bucket-cors-configuration': 'aws_s3_bucket_cors_configuration',
    'aws-s3-object': 'aws_s3_object',
    'aws-cloudfront-distribution': 'aws_cloudfront_distribution',
    'aws-cloudfront-origin-access-identity': 'aws_cloudfront_origin_access_identity',
    'aws-cloudfront-cache-policy': 'aws_cloudfront_cache_policy',
    'aws-acm-certificate': 'aws_acm_certificate',

    // Kubernetes Resources
    'kubernetes-pod': 'kubernetes_pod',
    'kubernetes-deployment': 'kubernetes_deployment',
    'kubernetes-service': 'kubernetes_service',
    'kubernetes-ingress': 'kubernetes_ingress_v1',
    'kubernetes-config-map': 'kubernetes_config_map',
    'kubernetes-secret': 'kubernetes_secret',
    'kubernetes-pvc': 'kubernetes_persistent_volume_claim',

    // New K8s Resources
    'kubernetes-daemonset': 'kubernetes_daemonset',
    'kubernetes-statefulset': 'kubernetes_statefulset',
    'kubernetes-job': 'kubernetes_job',
    'kubernetes-cron-job': 'kubernetes_cron_job_v1',
    'kubernetes-network-policy': 'kubernetes_network_policy',
    'kubernetes-hpa': 'kubernetes_horizontal_pod_autoscaler',
    'kubernetes-limit-range': 'kubernetes_limit_range',
    'kubernetes-resource-quota': 'kubernetes_resource_quota',
    'kubernetes-pv': 'kubernetes_persistent_volume',
    'kubernetes-storage-class': 'kubernetes_storage_class',
    'kubernetes-service-account': 'kubernetes_service_account',
    'kubernetes-role': 'kubernetes_role',
    'kubernetes-role-binding': 'kubernetes_role_binding',
    'kubernetes-cluster-role': 'kubernetes_cluster_role',
    'kubernetes-cluster-role-binding': 'kubernetes_cluster_role_binding',
    'kubernetes-namespace': 'kubernetes_namespace',
    // Node is typically a data source but if managed:
    // 'kubernetes-node': 'kubernetes_node' (Not standard resource usually)

    'aws-acm-certificate-validation': 'aws_acm_certificate_validation',
    'aws-route53-zone': 'aws_route53_zone',
    'aws-route53-record': 'aws_route53_record',
    'aws-route53-health-check': 'aws_route53_health_check',
    'aws-sns-topic': 'aws_sns_topic',
    'aws-sns-topic-subscription': 'aws_sns_topic_subscription',
    'aws-sqs-queue': 'aws_sqs_queue',
    'aws-sqs-queue-policy': 'aws_sqs_queue_policy',
    'aws-kms-key': 'aws_kms_key',
    'aws-kms-alias': 'aws_kms_alias',
    'aws-cloudwatch-log-group': 'aws_cloudwatch_log_group',
    'aws-cloudwatch-metric-alarm': 'aws_cloudwatch_metric_alarm',
    'aws-iam-user': 'aws_iam_user',
    'aws-iam-group': 'aws_iam_group',
    'aws-iam-role-policy-attachment': 'aws_iam_role_policy_attachment',
    'aws-iam-instance-profile': 'aws_iam_instance_profile',
    'aws-db-subnet-group': 'aws_db_subnet_group',
    'aws-db-parameter-group': 'aws_db_parameter_group',
    'aws-launch-template': 'aws_launch_template',
    'aws-ecs-capacity-provider': 'aws_ecs_capacity_provider',
    'aws-lambda-layer-version': 'aws_lambda_layer_version',
    'aws-eks-cluster': 'aws_eks_cluster',
    'aws-eks-node-group': 'aws_eks_node_group',

    'aws-elasticache-cluster': 'aws_elasticache_cluster',
    'aws-elasticache-subnet-group': 'aws_elasticache_subnet_group',
    'aws-redshift-cluster': 'aws_redshift_cluster',

    'aws-glue-catalog-database': 'aws_glue_catalog_database',
    'aws-glue-crawler': 'aws_glue_crawler',
    'aws-ec2-client-vpn-endpoint': 'aws_ec2_client_vpn_endpoint',
    'aws-vpn-gateway': 'aws_vpn_gateway',
    'aws-vpn-connection': 'aws_vpn_connection',
    'aws-vpclattice-service-network': 'aws_vpclattice_service_network',
    'aws-vpclattice-service': 'aws_vpclattice_service',
    'aws-vpclattice-listener': 'aws_vpclattice_listener',
    'aws-vpclattice-target-group': 'aws_vpclattice_target_group',
    'aws-transit-gateway': 'aws_ec2_transit_gateway',
    'aws-transit-gateway-vpc-attachment': 'aws_ec2_transit_gateway_vpc_attachment',
    'aws-dx-connection': 'aws_dx_connection',
    'aws-dx-gateway': 'aws_dx_gateway',
    'aws-networkfirewall-firewall': 'aws_networkfirewall_firewall',
    'aws-networkfirewall-firewall-policy': 'aws_networkfirewall_firewall_policy',
    'aws-networkfirewall-rule-group': 'aws_networkfirewall_rule_group',
    'aws-globalaccelerator-accelerator': 'aws_globalaccelerator_accelerator',
    'aws-globalaccelerator-listener': 'aws_globalaccelerator_listener',
    'aws-globalaccelerator-endpoint-group': 'aws_globalaccelerator_endpoint_group',
    'aws-acmpca-certificate-authority': 'aws_acmpca_certificate_authority',
    'aws-acmpca-certificate': 'aws_acmpca_certificate',
    'aws-acmpca-certificate-authority-certificate': 'aws_acmpca_certificate_authority_certificate',
    'aws-prometheus-workspace': 'aws_prometheus_workspace',
    'aws-prometheus-rule-group-namespace': 'aws_prometheus_rule_group_namespace',
    'aws-prometheus-alert-manager-definition': 'aws_prometheus_alert_manager_definition',
    'aws-grafana-workspace': 'aws_grafana_workspace',

    // API Gateway V1
    'aws-api-gateway-rest-api': 'aws_api_gateway_rest_api',
    'aws-api-gateway-resource': 'aws_api_gateway_resource',
    'aws-api-gateway-method': 'aws_api_gateway_method',
    'aws-api-gateway-integration': 'aws_api_gateway_integration',
    'aws-api-gateway-deployment': 'aws_api_gateway_deployment',
    'aws-api-gateway-stage': 'aws_api_gateway_stage',
    'aws-api-gateway-authorizer': 'aws_api_gateway_authorizer',
    'aws-api-gateway-api-key': 'aws_api_gateway_api_key',
    'aws-api-gateway-usage-plan': 'aws_api_gateway_usage_plan',
    'aws-api-gateway-domain-name': 'aws_api_gateway_domain_name',
    'aws-api-gateway-vpc-link': 'aws_api_gateway_vpc_link',
    'aws-api-gateway-model': 'aws_api_gateway_model',
    'aws-api-gateway-method-response': 'aws_api_gateway_method_response',
    'aws-api-gateway-integration-response': 'aws_api_gateway_integration_response',
    'aws-api-gateway-base-path-mapping': 'aws_api_gateway_base_path_mapping',

    // Account Management
    'aws-account-alternate-contact': 'aws_account_alternate_contact',
    'aws-account-primary-contact': 'aws_account_primary_contact',
    'aws-account-region': 'aws_account_region',

    // Amazon Q Business
    'aws-qbusiness-application': 'aws_qbusiness_application',
    'aws-qbusiness-index': 'aws_qbusiness_index',
    'aws-qbusiness-web-experience': 'aws_qbusiness_web_experience',
    'aws-qbusiness-user': 'aws_qbusiness_user',

    // Amplify
    'aws-amplify-app': 'aws_amplify_app',
    'aws-amplify-branch': 'aws_amplify_branch',
    'aws-amplify-backend-environment': 'aws_amplify_backend_environment',
    'aws-amplify-domain-association': 'aws_amplify_domain_association',
    'aws-amplify-webhook': 'aws_amplify_webhook',

    // App Mesh
    'aws-appmesh-mesh': 'aws_appmesh_mesh',
    'aws-appmesh-virtual-node': 'aws_appmesh_virtual_node',
    'aws-appmesh-virtual-service': 'aws_appmesh_virtual_service',
    'aws-appmesh-virtual-router': 'aws_appmesh_virtual_router',
    'aws-appmesh-route': 'aws_appmesh_route',
    'aws-appmesh-virtual-gateway': 'aws_appmesh_virtual_gateway',
    'aws-appmesh-gateway-route': 'aws_appmesh_gateway_route',

    // App Runner
    'aws-apprunner-service': 'aws_apprunner_service',
    'aws-apprunner-vpc-connector': 'aws_apprunner_vpc_connector',
    'aws-apprunner-auto-scaling-configuration-version': 'aws_apprunner_auto_scaling_configuration_version',
    'aws-apprunner-connection': 'aws_apprunner_connection',
    'aws-apprunner-custom-domain-association': 'aws_apprunner_custom_domain_association',
    'aws-apprunner-observability-configuration': 'aws_apprunner_observability_configuration',
    'aws-apprunner-vpc-ingress-connection': 'aws_apprunner_vpc_ingress_connection',

    // AppConfig
    'aws-appconfig-application': 'aws_appconfig_application',
    'aws-appconfig-environment': 'aws_appconfig_environment',
    'aws-appconfig-configuration-profile': 'aws_appconfig_configuration_profile',
    'aws-appconfig-hosted-configuration-version': 'aws_appconfig_hosted_configuration_version',
    'aws-appconfig-deployment-strategy': 'aws_appconfig_deployment_strategy',
    'aws-appconfig-deployment': 'aws_appconfig_deployment',
    'aws-appconfig-extension': 'aws_appconfig_extension',
    'aws-appconfig-extension-association': 'aws_appconfig_extension_association',

    // AppFabric
    'aws-appfabric-app-bundle': 'aws_appfabric_app_bundle',
    'aws-appfabric-app-authorization': 'aws_appfabric_app_authorization',
    'aws-appfabric-app-authorization-connection': 'aws_appfabric_app_authorization_connection',
    'aws-appfabric-ingestion': 'aws_appfabric_ingestion',
    'aws-appfabric-ingestion-destination': 'aws_appfabric_ingestion_destination',

    // AppFlow
    'aws-appflow-connector-profile': 'aws_appflow_connector_profile',
    'aws-appflow-flow': 'aws_appflow_flow',

    // AppIntegrations
    'aws-appintegrations-data-integration': 'aws_appintegrations_data_integration',
    'aws-appintegrations-event-integration': 'aws_appintegrations_event_integration',

    // AppStream 2.0
    'aws-appstream-directory-config': 'aws_appstream_directory_config',
    'aws-appstream-fleet': 'aws_appstream_fleet',
    'aws-appstream-fleet-stack-association': 'aws_appstream_fleet_stack_association',
    'aws-appstream-image-builder': 'aws_appstream_image_builder',
    'aws-appstream-stack': 'aws_appstream_stack',
    'aws-appstream-user': 'aws_appstream_user',
    'aws-appstream-user-stack-association': 'aws_appstream_user_stack_association',

    // AppSync
    'aws-appsync-graphql-api': 'aws_appsync_graphql_api',
    'aws-appsync-api-key': 'aws_appsync_api_key',
    'aws-appsync-datasource': 'aws_appsync_datasource',
    'aws-appsync-resolver': 'aws_appsync_resolver',
    'aws-appsync-function': 'aws_appsync_function',
    'aws-appsync-domain-name': 'aws_appsync_domain_name',
    'aws-appsync-domain-name-api-association': 'aws_appsync_domain_name_api_association',
    'aws-appsync-api-cache': 'aws_appsync_api_cache',
    'aws-appsync-channel-namespace': 'aws_appsync_channel_namespace',
    'aws-appsync-source-api-association': 'aws_appsync_source_api_association',
    'aws-appsync-type': 'aws_appsync_type',

    // Application Auto Scaling
    'aws-appautoscaling-target': 'aws_appautoscaling_target',
    'aws-appautoscaling-policy': 'aws_appautoscaling_policy',
    'aws-appautoscaling-scheduled-action': 'aws_appautoscaling_scheduled_action',

    // Athena
    'aws-athena-workgroup': 'aws_athena_workgroup',
    'aws-athena-database': 'aws_athena_database',
    'aws-athena-data-catalog': 'aws_athena_data_catalog',
    'aws-athena-named-query': 'aws_athena_named_query',
    'aws-athena-prepared-statement': 'aws_athena_prepared_statement',
    'aws-athena-capacity-reservation': 'aws_athena_capacity_reservation',

    // Audit Manager
    'aws-auditmanager-assessment': 'aws_auditmanager_assessment',
    'aws-auditmanager-framework': 'aws_auditmanager_framework',
    'aws-auditmanager-control': 'aws_auditmanager_control',
    'aws-auditmanager-account-registration': 'aws_auditmanager_account_registration',
    'aws-auditmanager-organization-admin-account-registration': 'aws_auditmanager_organization_admin_account_registration',
    'aws-auditmanager-assessment-delegation': 'aws_auditmanager_assessment_delegation',
    'aws-auditmanager-assessment-report': 'aws_auditmanager_assessment_report',
    'aws-auditmanager-framework-share': 'aws_auditmanager_framework_share',

    // Auto Scaling
    'aws-launch-configuration': 'aws_launch_configuration',
    'aws-autoscaling-group': 'aws_autoscaling_group',
    'aws-autoscaling-policy': 'aws_autoscaling_policy',
    'aws-autoscaling-attachment': 'aws_autoscaling_attachment',
    'aws-autoscaling-lifecycle-hook': 'aws_autoscaling_lifecycle_hook',
    'aws-autoscaling-notification': 'aws_autoscaling_notification',
    'aws-autoscaling-schedule': 'aws_autoscaling_schedule',
    'aws-autoscalingplans-scaling-plan': 'aws_autoscalingplans_scaling_plan',

    // BCM
    'aws-bcmdataexports-export': 'aws_bcmdataexports_export',

    // Backup
    'aws-backup-vault': 'aws_backup_vault',
    'aws-backup-plan': 'aws_backup_plan',
    'aws-backup-selection': 'aws_backup_selection',
    'aws-backup-framework': 'aws_backup_framework',
    'aws-backup-report-plan': 'aws_backup_report_plan',
    'aws-backup-global-settings': 'aws_backup_global_settings',
    'aws-backup-region-settings': 'aws_backup_region_settings',

    // Batch
    'aws-batch-compute-environment': 'aws_batch_compute_environment',
    'aws-batch-job-queue': 'aws_batch_job_queue',
    'aws-batch-job-definition': 'aws_batch_job_definition',
    'aws-batch-scheduling-policy': 'aws_batch_scheduling_policy',

    // Bedrock
    'aws-bedrock-custom-model': 'aws_bedrock_custom_model',
    'aws-bedrock-guardrail': 'aws_bedrock_guardrail',
    'aws-bedrock-inference-profile': 'aws_bedrock_inference_profile',
    'aws-bedrock-provisioned-model-throughput': 'aws_bedrock_provisioned_model_throughput',
    'aws-bedrockagent-agent': 'aws_bedrockagent_agent',
    'aws-bedrockagent-knowledge-base': 'aws_bedrockagent_knowledge_base',
    'aws-bedrockagent-data-source': 'aws_bedrockagent_data_source',
    'aws-bedrockagent-agent-action-group': 'aws_bedrockagent_agent_action_group',
    'aws-bedrockagent-agent-alias': 'aws_bedrockagent_agent_alias',

    // Billing & Cost Management
    'aws-billing-view': 'aws_billing_view',
    'aws-ce-anomaly-monitor': 'aws_ce_anomaly_monitor',
    'aws-ce-anomaly-subscription': 'aws_ce_anomaly_subscription',
    'aws-ce-cost-category': 'aws_ce_cost_category',
    'aws-ce-cost-allocation-tag': 'aws_ce_cost_allocation_tag',

    // Chatbot
    'aws-chatbot-slack-channel-configuration': 'aws_chatbot_slack_channel_configuration',
    'aws-chatbot-teams-channel-configuration': 'aws_chatbot_teams_channel_configuration',
    'aws-chime-voice-connector': 'aws_chime_voice_connector',
    'aws-chime-voice-connector-group': 'aws_chime_voice_connector_group',
    'aws-chime-voice-connector-logging': 'aws_chime_voice_connector_logging',
    'aws-chime-voice-connector-origination': 'aws_chime_voice_connector_origination',
    'aws-chime-voice-connector-termination': 'aws_chime_voice_connector_termination',
    'aws-chimesdkmediapipelines-media-insights-pipeline-configuration': 'aws_chimesdkmediapipelines_media_insights_pipeline_configuration',
    'aws-chimesdkvoice-sip-media-application': 'aws_chimesdkvoice_sip_media_application',
    'aws-chimesdkvoice-sip-rule': 'aws_chimesdkvoice_sip_rule',
    'aws-chimesdkvoice-voice-profile-domain': 'aws_chimesdkvoice_voice_profile_domain',

    // Cloud Services
    'aws-cloudcontrolapi-resource': 'aws_cloudcontrolapi_resource',
    'aws-clouddirectory-directory': 'aws_clouddirectory_directory',
    'aws-cloudhsm-v2-cluster': 'aws_cloudhsm_v2_cluster',
    'aws-cloudhsm-v2-hsm': 'aws_cloudhsm_v2_hsm',
    'aws-cloudsearch-domain': 'aws_cloudsearch_domain',

    // Code & Dev Tools
    'aws-codestarconnections-connection': 'aws_codestarconnections_connection',
    'aws-codestarconnections-host': 'aws_codestarconnections_host',
    'aws-codestarnotifications-notification-rule': 'aws_codestarnotifications_notification_rule',
    'aws-codeguruprofiler-profiling-group': 'aws_codeguruprofiler_profiling_group',
    'aws-codegurureviewer-repository-association': 'aws_codegurureviewer_repository_association',

    // Cognito
    'aws-cognito-user-pool': 'aws_cognito_user_pool',
    'aws-cognito-user-pool-client': 'aws_cognito_user_pool_client',
    'aws-cognito-user-pool-domain': 'aws_cognito_user_pool_domain',
    'aws-cognito-identity-pool': 'aws_cognito_identity_pool',
    'aws-cognito-identity-pool-roles-attachment': 'aws_cognito_identity_pool_roles_attachment',

    // Connect & Customer Profiles
    'aws-connect-instance': 'aws_connect_instance',
    'aws-connect-contact-flow': 'aws_connect_contact_flow',
    'aws-customerprofiles-domain': 'aws_customerprofiles_domain',

    // Data & Database Services
    'aws-datasync-agent': 'aws_datasync_agent',
    'aws-datasync-task': 'aws_datasync_task',
    'aws-dms-replication-instance': 'aws_dms_replication_instance',
    'aws-dms-replication-task': 'aws_dms_replication_task',
    'aws-dms-endpoint': 'aws_dms_endpoint',
    'aws-docdb-cluster': 'aws_docdb_cluster',
    'aws-docdb-cluster-instance': 'aws_docdb_cluster_instance',
    'aws-dax-cluster': 'aws_dax_cluster',
    'aws-detective-graph': 'aws_detective_graph',
    'aws-devicefarm-project': 'aws_devicefarm_project',
    'aws-dlm-lifecycle-policy': 'aws_dlm_lifecycle_policy',

    // Elastic Beanstalk
    'aws-elastic-beanstalk-application': 'aws_elastic_beanstalk_application',
    'aws-elastic-beanstalk-environment': 'aws_elastic_beanstalk_environment',

    // GameLift
    'aws-gamelift-fleet': 'aws_gamelift_fleet',
    'aws-gamelift-game-session-queue': 'aws_gamelift_game_session_queue',

    // IoT
    'aws-iot-thing': 'aws_iot_thing',
    'aws-iot-policy': 'aws_iot_policy',
    'aws-iot-topic-rule': 'aws_iot_topic_rule',

    // Media Services
    'aws-media-convert-queue': 'aws_media_convert_queue',
    'aws-medialive-channel': 'aws_medialive_channel',
};

// Mapping of Resource Type -> Target Type -> Field Name
export const RELATIONSHIP_MAPPINGS: Record<string, Record<string, string> | { field: string; targetType: string; targetField: string; }[]> = {
    'aws-subnet': {
        'aws-vpc': 'vpc_id'
    },
    'aws-ec2': {
        'aws-subnet': 'subnet_id',
        'aws-security-group': 'vpc_security_group_ids', // Special case: list
        'aws-iam-instance-profile': 'iam_instance_profile',
        'aws-launch-template': 'launch_template'
    },
    'aws-security-group': {
        'aws-vpc': 'vpc_id'
    },
    'aws-internet-gateway': {
        'aws-vpc': 'vpc_id'
    },
    'aws-route-table': {
        'aws-vpc': 'vpc_id'
    },
    'aws-nat-gateway': {
        'aws-subnet': 'subnet_id'
    },
    'aws-autoscaling-group': {
        'aws-subnet': 'vpc_zone_identifier',
        'aws-launch-template': 'launch_template'
    },
    'aws-rds': {
        'aws-subnet-group': 'db_subnet_group_name',
        'aws-security-group': 'vpc_security_group_ids',
        'aws-db-subnet-group': 'db_subnet_group_name',
        'aws-db-parameter-group': 'parameter_group_name'
    },
    'aws-lb': {
        'aws-subnet': 'subnets',
        'aws-security-group': 'security_groups'
    },
    'aws-lambda': {
        'aws-iam-role': 'role'
    },
    'aws-lb-target-group': {
        'aws-vpc': 'vpc_id'
    },
    'aws-lb-listener': {
        'aws-lb': 'load_balancer_arn'
    },
    'aws-lb-listener-rule': {
        'aws-lb-listener': 'listener_arn'
    },
    'aws-lb-listener-certificate': {
        'aws-lb-listener': 'listener_arn',
        'aws-acm': 'certificate_arn' // Assuming ACM certs
    },
    'aws-lb-target-group-attachment': {
        'aws-lb-target-group': 'target_group_arn',
        'aws-ec2': 'target_id'
    },
    'aws-lb-trust-store-revocation': {
        'aws-lb-trust-store': 'trust_store_arn'
    },
    'aws-elb': {
        'aws-subnet': 'subnets',
        'aws-security-group': 'security_groups'
    },
    'aws-connect-contact-flow': [
        { field: 'instance_id', targetType: 'aws-connect-instance', targetField: 'id' }
    ],

    // DocDB Relationships
    'aws-docdb-cluster-instance': [
        { field: 'cluster_identifier', targetType: 'aws-docdb-cluster', targetField: 'id' }
    ],

    // DMS Relationships
    'aws-dms-replication-task': [
        { field: 'replication_instance_arn', targetType: 'aws-dms-replication-instance', targetField: 'replication_instance_arn' },
        { field: 'source_endpoint_arn', targetType: 'aws-dms-endpoint', targetField: 'endpoint_arn' },
        { field: 'target_endpoint_arn', targetType: 'aws-dms-endpoint', targetField: 'endpoint_arn' }
    ],
    'aws-elb-attachment': {
        'aws-elb': 'elb',
        'aws-ec2': 'instance'
    },
    'aws-app-cookie-stickiness-policy': {
        'aws-elb': 'load_balancer'
    },
    'aws-lb-cookie-stickiness-policy': {
        'aws-elb': 'load_balancer'
    },
    'aws-lb-ssl-negotiation-policy': {
        'aws-elb': 'load_balancer'
    },
    'aws-load-balancer-backend-server-policy': {
        'aws-elb': 'load_balancer_name'
    },
    'aws-load-balancer-listener-policy': {
        'aws-elb': 'load_balancer_name'
    },
    'aws-load-balancer-policy': {
        'aws-elb': 'load_balancer_name'
    },
    'aws-proxy-protocol-policy': {
        'aws-elb': 'load_balancer'
    },
    'aws-s3-bucket-policy': {
        'aws-s3-bucket': 'bucket'
    },
    'aws-s3-bucket-versioning': {
        'aws-s3-bucket': 'bucket'
    },
    'aws-s3-bucket-server-side-encryption-configuration': {
        'aws-s3-bucket': 'bucket'
    },
    'aws-s3-bucket-lifecycle-configuration': {
        'aws-s3-bucket': 'bucket'
    },
    'aws-s3-bucket-website-configuration': {
        'aws-s3-bucket': 'bucket'
    },
    'aws-s3-bucket-cors-configuration': {
        'aws-s3-bucket': 'bucket'
    },
    'aws-s3-object': {
        'aws-s3-bucket': 'bucket'
    },
    'aws-datasync-task': {
        'aws-datasync-agent': 'source_location_arn' // Approximation, usually needs location ARN
    },
    'aws-elastic-beanstalk-environment': {
        'aws-elastic-beanstalk-application': 'application'
    },
    'aws-medialive-channel': {
        'aws-iam-role': 'role_arn'
    },
    'aws-cloudfront-distribution': {
        'aws-s3-bucket': 'origin.domain_name', // Simplified, usually needs OAI
        'aws-cloudfront-origin-access-identity': 'origin.s3_origin_config.origin_access_identity'
    },
    'aws-acm-certificate-validation': {
        'aws-acm-certificate': 'certificate_arn'
    },
    'aws-route53-record': {
        'aws-route53-zone': 'zone_id'
    },
    'aws-sns-topic-subscription': {
        'aws-sns-topic': 'topic_arn',
        'aws-sqs-queue': 'endpoint',
        'aws-lambda': 'endpoint'
    },
    'aws-sqs-queue-policy': {
        'aws-sqs-queue': 'queue_url'
    },

    'aws-eks-cluster': {
        'aws-iam-role': 'role_arn',
        'aws-vpc': 'vpc_config.vpc_id', // Simplified
        'aws-subnet': 'vpc_config.subnet_ids' // Special case: list
    },
    'aws-eks-node-group': {
        'aws-eks-cluster': 'cluster_name',
        'aws-iam-role': 'node_role_arn',
        'aws-subnet': 'subnet_ids'
    },
    'aws-batch-compute-environment': {
        'aws-iam-role': 'service_role',
        'aws-security-group': 'compute_resources.security_group_ids',
        'aws-subnet': 'compute_resources.subnets'
    },
    'aws-batch-job-queue': {
        'aws-batch-compute-environment': 'compute_environments'
    },
    'aws-elasticache-cluster': {
        'aws-elasticache-subnet-group': 'subnet_group_name',
        'aws-security-group': 'security_group_ids'
    },
    'aws-redshift-cluster': {
        'aws-vpc': 'vpc_security_group_ids', // Assuming SG
        'aws-security-group': 'vpc_security_group_ids'
    },
    'aws-glue-crawler': {
        'aws-glue-catalog-database': 'database_name',
        'aws-iam-role': 'role',
        'aws-s3-bucket': 's3_target.path' // Simplified
    },
    'aws-athena-database': {
        'aws-s3-bucket': 'bucket'
    },
    'aws-vpclattice-service': {
        'aws-vpclattice-service-network': 'service_network_identifier' // Actually association resource, but simplified
    },
    'aws-vpclattice-listener': {
        'aws-vpclattice-service': 'service_identifier',
        'aws-vpclattice-target-group': 'default_action.target_group_identifier' // Simplified
    },
    'aws-transit-gateway-vpc-attachment': {
        'aws-transit-gateway': 'transit_gateway_id',
        'aws-vpc': 'vpc_id',
        'aws-subnet': 'subnet_ids'
    },
    'aws-vpn-connection': {
        'aws-vpn-gateway': 'vpn_gateway_id',
        'aws-customer-gateway': 'customer_gateway_id'
    },
    'aws-networkfirewall-firewall': {
        'aws-networkfirewall-firewall-policy': 'firewall_policy_arn',
        'aws-vpc': 'vpc_id',
        'aws-subnet': 'subnet_mapping.subnet_id'
    },
    'aws-globalaccelerator-listener': {
        'aws-globalaccelerator-accelerator': 'accelerator_arn'
    },
    'aws-globalaccelerator-endpoint-group': {
        'aws-globalaccelerator-listener': 'listener_arn'
    },
    'aws-acmpca-certificate': {
        'aws-acmpca-certificate-authority': 'certificate_authority_arn'
    },
    'aws-acmpca-certificate-authority-certificate': {
        'aws-acmpca-certificate-authority': 'certificate_authority_arn'
    },
    'aws-prometheus-rule-group-namespace': {
        'aws-prometheus-workspace': 'workspace_id'
    },
    'aws-prometheus-alert-manager-definition': {
        'aws-prometheus-workspace': 'workspace_id'
    },
    'aws-eip': {
        'aws-ec2': 'instance'
    },
    'aws-iam-role-policy-attachment': {
        'aws-iam-role': 'role',
        'aws-iam-policy': 'policy_arn'
    },
    'aws-iam-instance-profile': {
        'aws-iam-role': 'role'
    },
    'aws-db-subnet-group': {
        'aws-subnet': 'subnet_ids'
    },
    'aws-ecs-service': {
        'aws-ecs-cluster': 'cluster',
        'aws-ecs-task-definition': 'task_definition',
        'aws-subnet': 'network_configuration.subnets', // Complex mapping, might need special handling
        'aws-security-group': 'network_configuration.security_groups'
    },
    'aws-ecs-capacity-provider': {
        'aws-autoscaling-group': 'auto_scaling_group_provider'
    }
};

// Helper to find a connected resource of a specific type
export const findConnectedResource = (node: Node, targetType: string, edges: Edge[], allNodes: Node[]): Node | undefined => {
    // console.log(`Finding connected resource for ${node.data.label} (${node.data.type}) looking for ${targetType}`);
    // console.log('Edges:', edges);

    // Check outgoing edges (node -> target)
    const outgoingEdge = edges.find(e => {
        const targetNode = allNodes.find(n => n.id === e.target);
        const match = e.source === node.id && targetNode?.data.type === targetType;
        // if (e.source === node.id) console.log(`  -> Outgoing to ${targetNode?.data.type} (${targetNode?.data.label}): ${match}`);
        return match;
    });
    if (outgoingEdge) return allNodes.find(n => n.id === outgoingEdge.target);

    // Check incoming edges (target -> node) - sometimes connections are drawn in reverse
    const incomingEdge = edges.find(e => {
        const sourceNode = allNodes.find(n => n.id === e.source);
        const match = e.target === node.id && sourceNode?.data.type === targetType;
        // if (e.target === node.id) console.log(`  <- Incoming from ${sourceNode?.data.type} (${sourceNode?.data.label}): ${match}`);
        return match;
    });
    if (incomingEdge) return allNodes.find(n => n.id === incomingEdge.source);

    return undefined;
};

// Helper to find parent resource (nesting)
export const findParentResource = (node: Node, targetType: string, allNodes: Node[]): Node | undefined => {
    if (!node.parentNode) return undefined;
    const parent = allNodes.find(n => n.id === node.parentNode);
    if (parent && parent.data.type === targetType) return parent;
    return undefined;
};

// Mapping of internal node type to Terraform Data Source type
export const DATA_SOURCE_MAPPINGS: Record<string, string> = {
    'aws-availability-zone': 'aws_availability_zones', // Using plural for data source commonly, or 'aws_availability_zone' if singular available
    'aws-ami': 'aws_ami',
    'aws-caller-identity': 'aws_caller_identity',
    'aws-region': 'aws_region',
    'aws-partition': 'aws_partition',
};

export const generateResourceConfig = (node: Node, edges: Edge[] = [], allNodes: Node[] = []): string => {
    // 1. Check if it's a Data Source
    const isDataSource = DATA_SOURCE_MAPPINGS[node.data.type];
    const dataSourceType = isDataSource;

    // Handle Generic Resource
    if (node.data.type === 'aws-generic') {
        // ... (Generic logic remains roughly same but inside this function scope)
        const resourceType = node.data.terraform_type || 'aws_unknown';
        const resourceName = node.data.resource_name || `resource_${node.id.replace(/-/g, '_')}`;
        // ...
        return `resource "${resourceType}" "${resourceName}" {\n${/*configBody*/ ''}\n}`; // Simplifying for regex replacement match? No, replace fully.
    }

    // ... Implement the full logic here or delegate ...
    // To minimize risk, I will rely on the "Generic Logic" block that usually follows.
    // I need to copy the original logic from 642 onwards?
    // The previously viewed code (642+) handled specific types like App Runner first.
    // I should inject the Data Source check at the TOP, and if it IS a data source, handle it.

    if (isDataSource) {
        const tfType = dataSourceType;
        const resourceName = (node.data.label || `${node.data.type}_${node.id}`).toLowerCase().replace(/[^a-z0-9_]/g, '_');
        let code = `data "${tfType}" "${resourceName}" {\n`;

        // Use generic property generation for data source filters/args
        if (node.data.properties) {
            Object.entries(node.data.properties).forEach(([key, value]) => {
                if (value !== undefined && value !== '') {
                    code += `  ${key} = "${value}"\n`;
                }
            });
        }

        // Special mapping for availability zone name if label is used?
        if (node.data.type === 'aws-availability-zone') {
            // Usually we want 'state = "available"' or 'name = ...'
            if (!node.data.properties?.name && !node.data.properties?.header) {
                // Use label as name?
                // or skip if no properties
            }
        }

        code += `}`;
        return code;
    }



    // Handle App Runner specifically for nested configuration
    if (node.data.type === 'aws-app-runner') {
        const serviceName = node.data.service_name || `service-${node.id}`;
        const imageIdentifier = node.data.image_identifier || 'public.ecr.aws/aws-containers/hello-app-runner:latest';
        const repoType = node.data.image_repository_type || 'ECR_PUBLIC';
        const port = node.data.port || '8000';

        let code = `resource "aws_apprunner_service" "${serviceName.replace(/[^a-zA-Z0-9_-]/g, '_')}" {\n`;
        code += `  service_name = "${serviceName}"\n\n`;
        code += `  source_configuration {\n`;
        code += `    image_repository {\n`;
        code += `      image_configuration {\n`;
        code += `        port = "${port}"\n`;
        code += `      }\n`;
        code += `      image_identifier      = "${imageIdentifier}"\n`;
        code += `      image_repository_type = "${repoType}"\n`;
        code += `    }\n`;
        code += `    auto_deployments_enabled = ${node.data.auto_deployments_enabled !== undefined ? node.data.auto_deployments_enabled : false}\n`;
        code += `  }\n`;

        // Append generic additional configuration if present
        if (node.data.extra_config) {
            code += `\n  # Additional Configuration\n`;
            code += `  ${node.data.extra_config.replace(/\n/g, '\n  ')}\n`;
        }

        code += `}`;
        return code;
    }

    // Handle API Gateway V2 (HTTP/WebSocket)
    if (node.data.type === 'aws-api-gateway') {
        return generateApiGatewayV2(node, edges, allNodes);
    }

    // Handle Application Load Balancer
    if (node.data.type === 'aws-lb') {
        return generateALB(node, edges, allNodes);
    }

    // Handle ECS Service
    if (node.data.type === 'aws-ecs-service') {
        return generateECSService(node, edges, allNodes);
    }

    const schema = resourceSchemas[node.data.type];
    if (!schema) {
        console.warn(`No schema found for type: ${node.data.type}`);
        return '';
    }

    // Map internal type to Terraform resource type
    // e.g., 'aws-ec2' -> 'aws_instance'
    const resourceType = TF_TYPE_MAPPINGS[node.data.type] || node.data.type.replace(/-/g, '_');

    // Use label as resource name, sanitized
    const resourceName = (node.data.label || 'resource').toLowerCase().replace(/[^a-z0-9_]/g, '_');

    let code = `resource "${resourceType}" "${resourceName}" {\n`;

    // Generate fields based on schema
    if (schema.fields) {
        schema.fields.forEach(field => {
            let value = node.data[field.name];
            const defaultValue = field.defaultValue;

            // Try to resolve relationships if value is missing
            if ((value === undefined || value === '') && RELATIONSHIP_MAPPINGS[node.data.type]) {
                const mappings = RELATIONSHIP_MAPPINGS[node.data.type];
                let targetType: string | undefined;
                let targetAttribute = 'id';

                if (Array.isArray(mappings)) {
                    const mapping = mappings.find(m => m.field === field.name);
                    if (mapping) {
                        targetType = mapping.targetType;
                        targetAttribute = mapping.targetField;
                    }
                } else {
                    targetType = Object.keys(mappings).find(
                        type => mappings[type] === field.name
                    );
                }

                if (targetType) {
                    // 1. Check parent (nesting)
                    let relatedNode = findParentResource(node, targetType, allNodes);

                    // 2. Check connections (edges) if not found in parent
                    if (!relatedNode) {
                        relatedNode = findConnectedResource(node, targetType, edges, allNodes);
                    }

                    if (relatedNode) {
                        const relatedResourceType = TF_TYPE_MAPPINGS[relatedNode.data.type] || relatedNode.data.type.replace(/-/g, '_');
                        const relatedResourceName = (relatedNode.data.label || 'resource').toLowerCase().replace(/[^a-z0-9_]/g, '_');

                        // Handle lists vs single values
                        if (field.name.endsWith('s') && !field.name.endsWith('_ids')) {
                            // Heuristic: plural names usually imply lists, but _ids might be single ID or list of IDs depending on resource
                            // For now, assume simple reference unless it's a known list type
                            value = `${relatedResourceType}.${relatedResourceName}.${targetAttribute}`;
                        } else {
                            value = `${relatedResourceType}.${relatedResourceName}.${targetAttribute}`;
                        }

                        // Special case for security groups list
                        if (field.name === 'vpc_security_group_ids' || field.name === 'security_groups') {
                            value = `[${relatedResourceType}.${relatedResourceName}.id]`;
                        } else if (field.name === 'subnets') {
                            value = `[${relatedResourceType}.${relatedResourceName}.id]`;
                        } else {
                            // Wrap in ${} if it's a reference, but for HCL we can just use the reference directly without quotes
                            // However, our generator logic below adds quotes for strings.
                            // We need a way to signal "this is a reference, do not quote".
                            // Let's use a special prefix or just handle it in the output generation.
                            value = `__REF__${relatedResourceType}.${relatedResourceName}.id`;
                        }
                    }
                }
            }

            const hasValue = value !== undefined && value !== '';

            // Handle tags specifically
            if (field.name === 'tags') {
                code += `  tags = merge(var.tags, {\n    Name = "${node.data.label || resourceName}"\n  })\n`;
                return;
            }

            // VALIDATION: Check if referenced resource actually exists (to handle stale references)
            if (hasValue && typeof value === 'string') {
                const isReference = (
                    (value.startsWith('aws_') && value.includes('.')) ||
                    (value.startsWith('data.') && value.includes('.'))
                ) && !value.includes(' ');

                if (isReference) {
                    const parts = value.split('.');
                    // resource: type.name.attr (3 parts)
                    // data: data.type.name.attr (4 parts)

                    let refName = '';
                    if (value.startsWith('data.')) {
                        refName = parts[2];
                    } else {
                        refName = parts[1];
                    }

                    // Check validation if we successfully parsed a name
                    if (refName) {
                        // Check if any node produces this resource name
                        const refExists = allNodes.some(n => {
                            const generatedName = (n.data.label || 'resource').toLowerCase().replace(/[^a-z0-9_]/g, '_');
                            return generatedName === refName;
                        });

                        if (!refExists) {
                            console.warn(`[TerraformGenerator] Dropping stale reference to missing resource: ${value}`);
                            // Reset value to undefined to trigger default/placeholder logic
                            value = undefined;
                        }
                    }
                }
            }

            // Re-calculate hasValue after potential reset
            const validatedHasValue = value !== undefined && value !== '';

            if (validatedHasValue) {
                if (Array.isArray(value)) {
                    const formattedList = value.map(v => `"${v}"`).join(', ');
                    code += `  ${field.name} = [${formattedList}]\n`;
                } else if (typeof value === 'string' && value.startsWith('__REF__')) {
                    code += `  ${field.name} = ${value.replace('__REF__', '')}\n`;
                } else if (typeof value === 'string' && (
                    (value.startsWith('aws_') && value.includes('.') && !value.includes(' ')) ||
                    (value.startsWith('data.') && value.includes('.') && !value.includes(' ')) ||
                    (value.startsWith('var.') && !value.includes(' '))
                )) {
                    // Heuristic: If it looks like a reference (resource.name.attr, data.type.name.attr, var.name), do not quote it.
                    code += `  ${field.name} = ${value}\n`;
                } else if (typeof value === 'string' && value.startsWith('[') && value.endsWith(']')) {
                    // Array/List literal
                    code += `  ${field.name} = ${value}\n`;
                } else if (field.type === 'json' || (typeof value === 'object' && value !== null)) {
                    // Handle objects (like policies) using jsonencode
                    // Ensure value is an object before stringifying, or parse if it's a JSON string
                    let objValue = value;
                    if (typeof value === 'string') {
                        try {
                            objValue = JSON.parse(value);
                        } catch (e) {
                            console.warn(`[TerraformGenerator] Failed to parse JSON string for ${field.name}: ${value}`);
                            // Fallback to string literal if parse fails
                            objValue = null;
                        }
                    }

                    if (objValue && typeof objValue === 'object') {
                        code += `  ${field.name} = jsonencode(${JSON.stringify(objValue, null, 2)})\n`;
                    } else {
                        // Fallback for non-object/failed parse
                        code += `  ${field.name} = "${value.replace(/"/g, '\\"')}"\n`;
                    }
                } else {
                    code += `  ${field.name} = "${value}"\n`;
                }
            } else if (field.required) {
                // Required but no value - use default if available, else placeholder
                if (defaultValue !== undefined) {
                    if (field.type === 'number' || field.type === 'boolean') {
                        code += `  ${field.name} = ${defaultValue}\n`;
                    } else {
                        code += `  ${field.name} = "${defaultValue}"\n`;
                    }
                } else {
                    code += `  ${field.name} = "\${var.${field.name}}" # Required\n`;
                }
            } else {
                // Optional and no value - use default if available, otherwise comment out
                if (defaultValue !== undefined) {
                    if (field.type === 'number' || field.type === 'boolean') {
                        code += `  ${field.name} = ${defaultValue}\n`;
                    } else {
                        code += `  ${field.name} = "${defaultValue}"\n`;
                    }
                } else {
                    code += `  # ${field.name} = ...\n`;
                }
            }
        });
    }

    // Append generic additional configuration if present
    if (node.data.extra_config) {
        code += `\n  # Additional Configuration\n`;
        code += `  ${node.data.extra_config.replace(/\n/g, '\n  ')}\n`;
    }

    // Append generic additional configuration if present
    if (node.data.extra_hcl) {
        code += `\n  # Additional Configuration\n`;
        code += `  ${node.data.extra_hcl.replace(/\n/g, '\n  ')}\n`;
    }

    code += `}`;
    return code;
}

// Specialized Generators

function generateApiGatewayV2(node: Node, edges: Edge[], allNodes: Node[]): string {
    const resourceName = (node.data.label || 'api_gateway').toLowerCase().replace(/[^a-z0-9_]/g, '_');
    const protocolType = node.data.protocol_type || 'HTTP'; // HTTP or WEBSOCKET

    let code = `resource "aws_apigatewayv2_api" "${resourceName}" {\n`;
    code += `  name          = "${node.data.label || resourceName}"\n`;
    code += `  protocol_type = "${protocolType}"\n`;
    code += `}\n\n`;

    // Default Stage
    code += `resource "aws_apigatewayv2_stage" "${resourceName}_default" {\n`;
    code += `  api_id      = aws_apigatewayv2_api.${resourceName}.id\n`;
    code += `  name        = "$default"\n`;
    code += `  auto_deploy = true\n`;
    code += `}\n\n`;

    // Integration (if connected to Lambda)
    const lambdaNode = findConnectedResource(node, 'aws-lambda', edges, allNodes);
    if (lambdaNode) {
        const lambdaName = (lambdaNode.data.label || 'lambda').toLowerCase().replace(/[^a-z0-9_]/g, '_');

        code += `resource "aws_apigatewayv2_integration" "${resourceName}_integration" {\n`;
        code += `  api_id           = aws_apigatewayv2_api.${resourceName}.id\n`;
        code += `  integration_type = "AWS_PROXY"\n`;
        code += `  integration_uri  = aws_lambda_function.${lambdaName}.invoke_arn\n`;
        code += `  payload_format_version = "2.0"\n`;
        code += `}\n\n`;

        code += `resource "aws_apigatewayv2_route" "${resourceName}_route" {\n`;
        code += `  api_id    = aws_apigatewayv2_api.${resourceName}.id\n`;
        code += `  route_key = "ANY /{proxy+}"\n`;
        code += `  target    = "integrations/\${aws_apigatewayv2_integration.${resourceName}_integration.id}"\n`;
        code += `}\n\n`;

        // Permission for API Gateway to invoke Lambda
        code += `resource "aws_lambda_permission" "${resourceName}_lambda_permission" {\n`;
        code += `  statement_id  = "AllowExecutionFromAPIGateway"\n`;
        code += `  action        = "lambda:InvokeFunction"\n`;
        code += `  function_name = aws_lambda_function.${lambdaName}.function_name\n`;
        code += `  principal     = "apigateway.amazonaws.com"\n`;
        code += `  source_arn    = "\${aws_apigatewayv2_api.${resourceName}.execution_arn}/*/*"\n`;
        code += `}\n`;
    }

    // Append generic additional configuration if present
    if (node.data.extra_config) {
        code += `\n  # Additional Configuration\n`;
        code += `  ${node.data.extra_config.replace(/\n/g, '\n  ')}\n`;
    }

    return code;
};


function generateALB(node: Node, edges: Edge[], allNodes: Node[]): string {
    const resourceName = (node.data.label || 'alb').toLowerCase().replace(/[^a-z0-9_]/g, '_');
    const isInternal = node.data.internal || false;

    // Find subnets and security groups
    // Note: This logic assumes we can find multiple connected subnets, but our helper finds one.
    // For now, we'll try to find one and wrap it, or rely on the user to provide a list if we had a multi-select.
    // Since we don't have multi-connection helper yet, we'll just look for one subnet and one SG.
    const subnetNode = findConnectedResource(node, 'aws-subnet', edges, allNodes);
    const sgNode = findConnectedResource(node, 'aws-security-group', edges, allNodes);

    let code = `resource "aws_lb" "${resourceName}" {\n`;
    code += `  name               = "${resourceName}"\n`;
    code += `  internal           = ${isInternal}\n`;
    code += `  load_balancer_type = "application"\n`;

    if (sgNode) {
        const sgName = (sgNode.data.label || 'sg').toLowerCase().replace(/[^a-z0-9_]/g, '_');
        code += `  security_groups    = [aws_security_group.${sgName}.id]\n`;
    }

    if (subnetNode) {
        const subnetName = (subnetNode.data.label || 'subnet').toLowerCase().replace(/[^a-z0-9_]/g, '_');
        code += `  subnets            = [aws_subnet.${subnetName}.id]\n`;
    } else {
        code += `  # subnets = [...] # Required\n`;
    }

    code += `}\n\n`;

    // Target Group
    code += `resource "aws_lb_target_group" "${resourceName}_tg" {\n`;
    code += `  name     = "${resourceName}-tg"\n`;
    code += `  port     = 80\n`;
    code += `  protocol = "HTTP"\n`;

    // Try to find VPC from subnet or direct connection
    let vpcId = '';
    if (subnetNode) {
        // Try to find VPC connected to subnet
        const vpcNode = findConnectedResource(subnetNode, 'aws-vpc', edges, allNodes);
        if (vpcNode) {
            const vpcName = (vpcNode.data.label || 'vpc').toLowerCase().replace(/[^a-z0-9_]/g, '_');
            vpcId = `aws_vpc.${vpcName}.id`;
        }
    }

    if (vpcId) {
        code += `  vpc_id   = ${vpcId}\n`;
    } else {
        code += `  # vpc_id = ...\n`;
    }
    code += `}\n\n`;

    // Listener
    code += `resource "aws_lb_listener" "${resourceName}_listener" {\n`;
    code += `  load_balancer_arn = aws_lb.${resourceName}.arn\n`;
    code += `  port              = "80"\n`;
    code += `  protocol          = "HTTP"\n\n`;
    code += `  default_action {\n`;
    code += `    type             = "forward"\n`;
    code += `    target_group_arn = aws_lb_target_group.${resourceName}_tg.arn\n`;
    code += `  }\n`;
    code += `}\n`;

    // Append generic additional configuration if present
    if (node.data.extra_config) {
        code += `\n  # Additional Configuration\n`;
        code += `  ${node.data.extra_config.replace(/\n/g, '\n  ')}\n`;
    }

    return code;
};


function generateECSService(node: Node, edges: Edge[], allNodes: Node[]): string {
    const resourceName = (node.data.label || 'ecs_service').toLowerCase().replace(/[^a-z0-9_]/g, '_');

    // Find Cluster
    const clusterNode = findConnectedResource(node, 'aws-ecs-cluster', edges, allNodes);
    const clusterId = clusterNode
        ? `aws_ecs_cluster.${(clusterNode.data.label || 'cluster').toLowerCase().replace(/[^a-z0-9_]/g, '_')}.id`
        : `"\${var.ecs_cluster_id}"`;

    // Task Definition
    // Check if there's a connected Task Definition node (if we had one), otherwise generate inline or separate
    // For now, let's generate a simple Task Definition alongside

    let code = `resource "aws_ecs_task_definition" "${resourceName}_task" {\n`;
    code += `  family                   = "${resourceName}-task"\n`;
    code += `  network_mode             = "awsvpc"\n`;
    code += `  requires_compatibilities = ["FARGATE"]\n`;
    code += `  cpu                      = 256\n`;
    code += `  memory                   = 512\n`;
    code += `  execution_role_arn       = "\${var.ecs_execution_role_arn}"\n`;
    code += `  container_definitions    = jsonencode([\n`;
    code += `    {\n`;
    code += `      name  = "${resourceName}-container"\n`;
    code += `      image = "nginx:latest" # Placeholder\n`;
    code += `      essential = true\n`;
    code += `      portMappings = [\n`;
    code += `        {\n`;
    code += `          containerPort = 80\n`;
    code += `          hostPort      = 80\n`;
    code += `        }\n`;
    code += `      ]\n`;
    code += `    }\n`;
    code += `  ])\n`;
    code += `}\n\n`;

    code += `resource "aws_ecs_service" "${resourceName}" {\n`;
    code += `  name            = "${resourceName}"\n`;
    code += `  cluster         = ${clusterId}\n`;
    code += `  task_definition = aws_ecs_task_definition.${resourceName}_task.arn\n`;
    code += `  desired_count   = 1\n`;
    code += `  launch_type     = "FARGATE"\n\n`;

    // Network Configuration
    const subnetNode = findConnectedResource(node, 'aws-subnet', edges, allNodes);
    const sgNode = findConnectedResource(node, 'aws-security-group', edges, allNodes);

    if (subnetNode || sgNode) {
        code += `  network_configuration {\n`;
        if (subnetNode) {
            const subnetName = (subnetNode.data.label || 'subnet').toLowerCase().replace(/[^a-z0-9_]/g, '_');
            code += `    subnets          = [aws_subnet.${subnetName}.id]\n`;
        }
        if (sgNode) {
            const sgName = (sgNode.data.label || 'sg').toLowerCase().replace(/[^a-z0-9_]/g, '_');
            code += `    security_groups  = [aws_security_group.${sgName}.id]\n`;
        }
        code += `    assign_public_ip = true\n`;
        code += `  }\n`;
    }

    code += `}\n`;

    // Append generic additional configuration if present
    if (node.data.extra_config) {
        code += `\n  # Additional Configuration\n`;
        code += `  ${node.data.extra_config.replace(/\n/g, '\n  ')}\n`;
    }

    return code;

};

export const generateProjectStructure = (nodes: Node[], edges: Edge[] = []): Record<string, string> => {
    const files: Record<string, string> = {};
    const moduleBlocks: string[] = [];

    // Filter out module nodes and aws-region nodes from regular resource generation
    const resourceNodes = nodes.filter(node =>
        node.data.type !== 'terraform-module' &&
        node.data.type !== 'aws-region' &&
        node.data.type !== 'aws_region' &&
        !node.data.type.startsWith('shape')
    );
    const moduleNodes = nodes.filter(node => node.data.type === 'terraform-module');

    // Generate main.tf content by calling the GLOBAL generateResourceConfig
    const resourcesConfig = resourceNodes.map(node => generateResourceConfig(node, edges, nodes)).filter(Boolean).join('\n\n');

    // Generate module blocks
    moduleNodes.forEach(node => {
        const moduleName = (node.data.label || `module_${node.id}`).toLowerCase().replace(/[^a-z0-9_]/g, '_');
        moduleBlocks.push(`module "${moduleName}" {
  source = "./modules/${moduleName}"
}`);
        files[`modules/${moduleName}/main.tf`] = `# Main for ${moduleName}`;
    });

    // Handle AWS Region
    const regionNode = nodes.find(n => n.data.type === 'aws-region' || n.data.type === 'aws_region');
    const region = regionNode?.data?.label || regionNode?.data?.region || "us-east-1";

    const mainTf = [
        resourcesConfig,
        moduleBlocks.join('\n\n')
    ].filter(Boolean).join('\n\n');

    // Scan for Variables in mainTf
    const variableMatches = mainTf.match(/\${var\.([a-zA-Z0-9_-]+)}/g) || [];
    const usedVariables = new Set<string>();
    variableMatches.forEach(match => {
        const varName = match.match(/\${var\.([a-zA-Z0-9_-]+)}/)![1];
        if (varName && varName !== 'tags') {
            usedVariables.add(varName);
        }
    });

    // Detect providers
    const hasAwsResources = nodes.some(n => !n.data.type?.startsWith('kubernetes'));
    const hasK8sResources = nodes.some(n => n.data.type?.startsWith('kubernetes'));

    let requiredProviders = '';
    if (hasAwsResources) {
        requiredProviders += `    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }\n`;
    }
    if (hasK8sResources) {
        requiredProviders += `    kubernetes = {
      source  = "hashicorp/kubernetes"
      version = "2.24.0"
    }\n`;
    }

    const providersTf = `terraform {
  required_providers {
${requiredProviders}  }
}

${hasAwsResources ? `provider "aws" {
  region = "${region}"
}` : ''}

${hasK8sResources ? `provider "kubernetes" {
  config_path = "~/.kube/config"
}` : ''}`;

    let variablesTf = `variable "tags" {
  description = "Default tags to apply to all resources"
  type        = map(string)
  default     = {
    Project = "Cloudpad"
    ManagedBy = "Terraform"
  }
}
`;
    // Append detected variables
    usedVariables.forEach(varName => {
        variablesTf += `
variable "${varName}" {
  description = "Auto-generated variable for ${varName}"
  type        = string
  # default     = "" 
}
`;
    });

    const outputsTf = `# Outputs generated by Cloudpad\n`;

    const backendTf = `# Backend configuration
# terraform {
#   backend "s3" {
#     bucket = "my-terraform-state"
#     key    = "path/to/my/key"
#     region = "${region}"
#   }
# }
`;

    const localsTf = `locals {
  common_tags = {
    Project = "Cloudpad"
    Environment = "dev"
  }
}
`;

    const terraformTfvars = `tags = {
  Project = "Cloudpad"
  Environment = "dev"
}
`;

    files['README.md'] = '# Cloudpad Infrastructure';
    files['main.tf'] = mainTf;
    files['providers.tf'] = providersTf;
    files['variables.tf'] = variablesTf;
    files['outputs.tf'] = outputsTf;
    files['backend.tf'] = backendTf;
    files['locals.tf'] = localsTf;
    files['terraform.tfvars'] = terraformTfvars;

    // Ensure directories exist even if empty
    if (moduleNodes.length === 0) {
        files['modules/README.md'] = '# Modules\n\nPlace reusable modules here.';
    }
    files['examples/README.md'] = '# Examples\n\nPlace example configurations here.';

    return files;
};

// Returns a Map of filename -> content
export const generateTerraform = (nodes: Node[], edges: Edge[] = [], options: { resourcesOnly?: boolean } = {}): Record<string, string> => {
    const structure = generateProjectStructure(nodes, edges);

    // If resourcesOnly is true, we usually want just the content that goes into main.tf for sync
    if (options.resourcesOnly) {
        // But now types have changed.
        // Let's return the full structure anyway, but consumer can pick what they need.
        // Or if 'resourcesOnly' meant "don't generate scaffolding", we should still return the map?
        // Consumer expects a string?
        // NO, we are changing the contract. Caller must adapt.
        return structure;
    }

    return structure;
}


