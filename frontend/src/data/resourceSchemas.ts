
import type { ResourceSchema } from './resourceTypes';
import { generatedSchemas } from './generatedResourceSchemas';
import { kubernetesSchemas } from './kubernetesSchemas';

export const resourceSchemas: Record<string, ResourceSchema> = {
    ...generatedSchemas,
    ...kubernetesSchemas,
    // Containers
    'aws-region': {
        type: 'aws-region',
        label: 'Region',
        category: 'Containers',
        service: 'Region',
        icon: 'aws-region',
        color: '#64748b',
        isContainer: true,
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/data-sources/region',
        fields: [
            { name: 'name', label: 'Region Name', type: 'select', required: true, options: ['us-east-1', 'us-west-2', 'eu-central-1'], defaultValue: 'us-east-1' }
        ]
    },
    'aws-availability-zone': {
        type: 'aws-availability-zone',
        label: 'Availability Zone',
        category: 'Containers',
        service: 'Availability Zone',
        icon: 'aws-availability-zone',
        color: '#64748b',
        isContainer: true,
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/data-sources/availability_zone',
        fields: [
            { name: 'name', label: 'Zone Name', type: 'string', required: true }
        ]
    },
    'group': {
        type: 'group',
        label: 'Group',
        category: 'Containers',
        service: 'Group',
        icon: 'group',
        color: '#64748b',
        isContainer: true,
        fields: [
            { name: 'label', label: 'Label', type: 'string', required: false }
        ]
    },
    'aws-vpc': {
        type: 'aws-vpc',
        label: 'VPC',
        category: 'Vpc',
        service: 'Vpc',
        icon: 'aws-vpc',
        color: '#8b5cf6',
        isContainer: true,
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/vpc',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_vpc\" \"main\" {\n  cidr_block = \"10.0.0.0/16\"\n}"
            },
            {
                "name": "Example 2",
                "code_block": "resource \"aws_vpc\" \"main\" {\n  cidr_block       = \"10.0.0.0/16\"\n  instance_tenancy = \"default\"\n\n  tags = {\n    Name = \"main\"\n  }\n}"
            },
            {
                "name": "Example 3",
                "code_block": "data \"aws_region\" \"current\" {}\n\nresource \"aws_vpc_ipam\" \"test\" {\n  operating_regions {\n    region_name = data.aws_region.current.region\n  }\n}\n\nresource \"aws_vpc_ipam_pool\" \"test\" {\n  address_family = \"ipv4\"\n  ipam_scope_id  = aws_vpc_ipam.test.private_default_scope_id\n  locale         = data.aws_region.current.region\n}\n\nresource \"aws_vpc_ipam_pool_cidr\" \"test\" {\n  ipam_pool_id = aws_vpc_ipam_pool.test.id\n  cidr         = \"172.20.0.0/16\"\n}\n\nresource \"aws_vpc\" \"test\" {\n  ipv4_ipam_pool_id   = aws_vpc_ipam_pool.test.id\n  ipv4_netmask_length = 28\n  depends_on = [\n    aws_vpc_ipam_pool_cidr.test\n  ]\n}"
            }
        ],
        fields: [
            { name: 'cidr_block', label: 'CIDR Block', type: 'string', required: true, defaultValue: '10.0.0.0/16', description: 'The IPv4 CIDR block for the VPC. CIDR can be explicitly set or it can be derived from IPAM using `ipv4_netmask_length`.' },
            { name: 'enable_dns_hostnames', label: 'Enable DNS Hostnames', type: 'boolean', required: false, defaultValue: true, description: 'A boolean flag to enable/disable DNS hostnames in the VPC. Defaults false.' },
            { name: 'enable_dns_support', label: 'Enable DNS Support', type: 'boolean', required: false, defaultValue: true, description: 'A boolean flag to enable/disable DNS support in the VPC. Defaults to true.' },
            { name: 'tags', label: 'Tags', type: 'string', required: false, description: 'JSON object of tags' }
        ]
    },
    'aws-subnet': {
        type: 'aws-subnet',
        label: 'Subnet',
        category: 'Subnet',
        service: 'Subnet',
        icon: 'aws-vpc',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/subnet',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_subnet\" \"main\" {\n  vpc_id     = aws_vpc.main.id\n  cidr_block = \"10.0.1.0/24\"\n\n  tags = {\n    Name = \"Main\"\n  }\n}"
            },
            {
                "name": "Subnets In Secondary VPC CIDR Blocks",
                "code_block": "resource \"aws_vpc_ipv4_cidr_block_association\" \"secondary_cidr\" {\n  vpc_id     = aws_vpc.main.id\n  cidr_block = \"172.20.0.0/16\"\n}\n\nresource \"aws_subnet\" \"in_secondary_cidr\" {\n  vpc_id     = aws_vpc_ipv4_cidr_block_association.secondary_cidr.vpc_id\n  cidr_block = \"172.20.0.0/24\"\n}"
            }
        ],
        fields: [
            { name: 'vpc_id', label: 'VPC ID', type: 'string', required: true, description: 'The VPC ID.' },
            { name: 'cidr_block', label: 'CIDR Block', type: 'string', required: true, defaultValue: '10.0.1.0/24', description: 'The IPv4 CIDR block for the subnet.' },
            { name: 'availability_zone', label: 'Availability Zone', type: 'string', required: true, description: 'AZ for the subnet.' },
            { name: 'map_public_ip_on_launch', label: 'Map Public IP', type: 'boolean', required: false, defaultValue: false, description: 'Specify true to indicate that instances launched into the subnet should be assigned a public IP address. Default is `false`.' }
        ]
    },
    'aws-security-group': {
        type: 'aws-security-group',
        label: 'Security Group',
        category: 'Security',
        service: 'Security',
        icon: 'aws-security-group',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/security_group',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_security_group\" \"allow_tls\" {\n  name        = \"allow_tls\"\n  description = \"Allow TLS inbound traffic and all outbound traffic\"\n  vpc_id      = aws_vpc.main.id\n\n  tags = {\n    Name = \"allow_tls\"\n  }\n}\n\nresource \"aws_vpc_security_group_ingress_rule\" \"allow_tls_ipv4\" {\n  security_group_id = aws_security_group.allow_tls.id\n  cidr_ipv4         = aws_vpc.main.cidr_block\n  from_port         = 443\n  ip_protocol       = \"tcp\"\n  to_port           = 443\n}\n\nresource \"aws_vpc_security_group_ingress_rule\" \"allow_tls_ipv6\" {\n  security_group_id = aws_security_group.allow_tls.id\n  cidr_ipv6         = aws_vpc.main.ipv6_cidr_block\n  from_port         = 443\n  ip_protocol       = \"tcp\"\n  to_port           = 443\n}\n\nresource \"aws_vpc_security_group_egress_rule\" \"allow_all_traffic_ipv4\" {\n  security_group_id = aws_security_group.allow_tls.id\n  cidr_ipv4         = \"0.0.0.0/0\"\n  ip_protocol       = \"-1\" # semantically equivalent to all ports\n}\n\nresource \"aws_vpc_security_group_egress_rule\" \"allow_all_traffic_ipv6\" {\n  security_group_id = aws_security_group.allow_tls.id\n  cidr_ipv6         = \"::/0\"\n  ip_protocol       = \"-1\" # semantically equivalent to all ports\n}"
            },
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_security_group\" \"example\" {\n  # ... other configuration ...\n\n  egress {\n    from_port        = 0\n    to_port          = 0\n    protocol         = \"-1\"\n    cidr_blocks      = [\"0.0.0.0/0\"]\n    ipv6_cidr_blocks = [\"::/0\"]\n  }\n}"
            },
            {
                "name": "Usage With Prefix List IDs",
                "code_block": "resource \"aws_security_group\" \"example\" {\n  # ... other configuration ...\n\n  egress {\n    from_port       = 0\n    to_port         = 0\n    protocol        = \"-1\"\n    prefix_list_ids = [aws_vpc_endpoint.my_endpoint.prefix_list_id]\n  }\n}\n\nresource \"aws_vpc_endpoint\" \"my_endpoint\" {\n  # ... other configuration ...\n}"
            },
            {
                "name": "Removing All Ingress and Egress Rules",
                "code_block": "resource \"aws_security_group\" \"example\" {\n  name   = \"sg\"\n  vpc_id = aws_vpc.example.id\n\n  ingress = []\n  egress  = []\n}"
            },
            {
                "name": "Recreating a Security Group",
                "code_block": "resource \"aws_security_group\" \"example\" {\n  name = \"changeable-name\"\n  # ... other configuration ...\n\n  lifecycle {\n    create_before_destroy = true\n  }\n}"
            },
            {
                "name": "Recreating a Security Group",
                "code_block": "resource \"aws_security_group\" \"example\" {\n  name = \"sg\"\n  # ... other configuration ...\n}\n\nresource \"aws_instance\" \"example\" {\n  instance_type = \"t3.small\"\n  # ... other configuration ...\n\n  vpc_security_group_ids = [aws_security_group.test.id]\n\n  lifecycle {\n    # Reference the security group as a whole or individual attributes like `name`\n    replace_triggered_by = [aws_security_group.example]\n  }\n}"
            },
            {
                "name": "Recreating a Security Group",
                "code_block": "resource \"aws_security_group\" \"example\" {\n  name = \"izizavle\"\n  # ... other configuration ...\n\n  timeouts {\n    delete = \"2m\"\n  }\n}"
            },
            {
                "name": "Recreating a Security Group",
                "code_block": "data \"aws_security_group\" \"default\" {\n  name = \"default\"\n  # ... other configuration ...\n}\n\nresource \"aws_security_group\" \"example\" {\n  name = \"sg\"\n  # ... other configuration ...\n\n  # The downstream resource must have at least one SG attached, therefore we\n  # attach the default SG of the VPC temporarily and remove it later on\n  provisioner \"local-exec\" {\n    when       = destroy\n    command    = <<DOC\n            ENDPOINT_ID=`aws ec2 describe-vpc-endpoints --filters \"Name=tag:Name,Values=${self.tags.workaround1}\" --query \"VpcEndpoints[0].VpcEndpointId\" --output text` &&\n            aws ec2 modify-vpc-endpoint --vpc-endpoint-id $${ENDPOINT_ID} --add-security-group-ids ${self.tags.workaround2} --remove-security-group-ids ${self.id}\n        DOC\n    on_failure = continue\n  }\n\n  tags = {\n    workaround1 = \"tagged-name\"\n    workaround2 = data.aws_security_group.default.id\n  }\n}\n\nresource \"null_resource\" \"example\" {\n  provisioner \"local-exec\" {\n    command    = <<DOC\n            aws ec2 modify-vpc-endpoint --vpc-endpoint-id ${aws_vpc_endpoint.example.id} --remove-security-group-ids ${data.aws_security_group.default.id}\n        DOC\n    on_failure = continue\n  }\n\n  triggers = {\n    rerun_upon_change_of = join(\",\", aws_vpc_endpoint.example.security_group_ids)\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true },
            { name: 'description', label: 'Description', type: 'string', required: false, description: 'Description of this ingress rule.' },
            { name: 'vpc_id', label: 'VPC ID', type: 'string', required: true }
        ]
    },
    'aws-internet-gateway': {
        type: 'aws-internet-gateway',
        label: 'Internet Gateway',
        category: 'Internet',
        service: 'Internet',
        icon: 'aws-vpc',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/internet_gateway',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_internet_gateway\" \"gw\" {\n  vpc_id = aws_vpc.main.id\n\n  tags = {\n    Name = \"main\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'vpc_id', label: 'VPC ID', type: 'string', required: true, description: 'The VPC ID to create in.  See the [aws_internet_gateway_attachment](internet_gateway_attachment.html) resource for an alternate way to attach an Internet Gateway to a VPC.' },
            { name: 'tags', label: 'Tags', type: 'string', required: false, description: 'JSON object of tags' }
        ]
    },
    'aws-nat-gateway': {
        type: 'aws-nat-gateway',
        label: 'NAT Gateway',
        category: 'Nat',
        service: 'Nat',
        icon: 'aws-vpc',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/nat_gateway',
        examples: [
            {
                "name": "Public NAT",
                "code_block": "resource \"aws_nat_gateway\" \"example\" {\n  allocation_id = aws_eip.example.id\n  subnet_id     = aws_subnet.example.id\n\n  tags = {\n    Name = \"gw NAT\"\n  }\n\n  # To ensure proper ordering, it is recommended to add an explicit dependency\n  # on the Internet Gateway for the VPC.\n  depends_on = [aws_internet_gateway.example]\n}"
            },
            {
                "name": "Public NAT with Secondary Private IP Addresses",
                "code_block": "resource \"aws_nat_gateway\" \"example\" {\n  allocation_id                  = aws_eip.example.id\n  subnet_id                      = aws_subnet.example.id\n  secondary_allocation_ids       = [aws_eip.secondary.id]\n  secondary_private_ip_addresses = [\"10.0.1.5\"]\n}"
            },
            {
                "name": "Private NAT",
                "code_block": "resource \"aws_nat_gateway\" \"example\" {\n  connectivity_type = \"private\"\n  subnet_id         = aws_subnet.example.id\n}"
            },
            {
                "name": "Private NAT with Secondary Private IP Addresses",
                "code_block": "resource \"aws_nat_gateway\" \"example\" {\n  connectivity_type                  = \"private\"\n  subnet_id                          = aws_subnet.example.id\n  secondary_private_ip_address_count = 7\n}"
            },
            {
                "name": "Regional NAT Gateway with auto mode",
                "code_block": "data \"aws_availability_zones\" \"available\" {}\n\nresource \"aws_vpc\" \"example\" {\n  cidr_block = \"10.0.0.0/16\"\n}\n\nresource \"aws_internet_gateway\" \"example\" {\n  vpc_id = aws_vpc.example.id\n}\n\nresource \"aws_nat_gateway\" \"example\" {\n  vpc_id            = aws_vpc.example.id\n  availability_mode = \"regional\"\n}"
            },
            {
                "name": "Regional NAT Gateway with manual mode",
                "code_block": "data \"aws_availability_zones\" \"available\" {}\n\nresource \"aws_vpc\" \"example\" {\n  cidr_block = \"10.0.0.0/16\"\n}\n\nresource \"aws_internet_gateway\" \"example\" {\n  vpc_id = aws_vpc.example.id\n}\n\nresource \"aws_eip\" \"example\" {\n  count  = 3\n  domain = \"vpc\"\n}\n\nresource \"aws_nat_gateway\" \"example\" {\n  vpc_id            = aws_vpc.example.id\n  availability_mode = \"regional\"\n\n  availability_zone_address {\n    allocation_ids    = [aws_eip.example[0].id]\n    availability_zone = data.aws_availability_zones.available.names[0]\n  }\n  availability_zone_address {\n    allocation_ids    = [aws_eip.example[1].id, aws_eip.example[2].id]\n    availability_zone = data.aws_availability_zones.available.names[1]\n  }\n}"
            }
        ],
        fields: [
            { name: 'allocation_id', label: 'Allocation ID', type: 'string', required: true, description: 'EIP Allocation ID' },
            { name: 'subnet_id', label: 'Subnet ID', type: 'string', required: true },
            { name: 'tags', label: 'Tags', type: 'string', required: false, description: 'JSON object of tags' }
        ]
    },
    'aws-eip': {
        type: 'aws-eip',
        label: 'Elastic IP',
        category: 'Eip',
        service: 'Eip',
        icon: 'aws-vpc',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/eip',
        examples: [
            {
                "name": "Single EIP associated with an instance",
                "code_block": "resource \"aws_eip\" \"lb\" {\n  instance = aws_instance.web.id\n  domain   = \"vpc\"\n}"
            },
            {
                "name": "Multiple EIPs associated with a single network interface",
                "code_block": "resource \"aws_network_interface\" \"multi-ip\" {\n  subnet_id   = aws_subnet.main.id\n  private_ips = [\"10.0.0.10\", \"10.0.0.11\"]\n}\n\nresource \"aws_eip\" \"one\" {\n  domain                    = \"vpc\"\n  network_interface         = aws_network_interface.multi-ip.id\n  associate_with_private_ip = \"10.0.0.10\"\n}\n\nresource \"aws_eip\" \"two\" {\n  domain                    = \"vpc\"\n  network_interface         = aws_network_interface.multi-ip.id\n  associate_with_private_ip = \"10.0.0.11\"\n}"
            },
            {
                "name": "Attaching an EIP to an Instance with a pre-assigned private ip (VPC Only)",
                "code_block": "resource \"aws_vpc\" \"default\" {\n  cidr_block           = \"10.0.0.0/16\"\n  enable_dns_hostnames = true\n}\n\nresource \"aws_internet_gateway\" \"gw\" {\n  vpc_id = aws_vpc.default.id\n}\n\nresource \"aws_subnet\" \"tf_test_subnet\" {\n  vpc_id                  = aws_vpc.default.id\n  cidr_block              = \"10.0.0.0/24\"\n  map_public_ip_on_launch = true\n\n  depends_on = [aws_internet_gateway.gw]\n}\n\nresource \"aws_instance\" \"foo\" {\n  # us-west-2\n  ami           = \"ami-5189a661\"\n  instance_type = \"t2.micro\"\n\n  private_ip = \"10.0.0.12\"\n  subnet_id  = aws_subnet.tf_test_subnet.id\n}\n\nresource \"aws_eip\" \"bar\" {\n  domain = \"vpc\"\n\n  instance                  = aws_instance.foo.id\n  associate_with_private_ip = \"10.0.0.12\"\n  depends_on                = [aws_internet_gateway.gw]\n}"
            },
            {
                "name": "Allocating EIP from the BYOIP pool",
                "code_block": "resource \"aws_eip\" \"byoip-ip\" {\n  domain           = \"vpc\"\n  public_ipv4_pool = \"ipv4pool-ec2-012345\"\n}"
            },
            {
                "name": "Allocating EIP from the IPAM Pool",
                "code_block": "resource \"aws_eip\" \"ipam-ip\" {\n  domain       = \"vpc\"\n  ipam_pool_id = \"ipam-pool-07ccc86aa41bef7ce\"\n}"
            }
        ],
        fields: [
            { name: 'vpc', label: 'VPC', type: 'boolean', required: false, defaultValue: true },
            { name: 'instance', label: 'Instance ID', type: 'string', required: false, description: 'EC2 instance ID.' },
            { name: 'tags', label: 'Tags', type: 'string', required: false, description: 'JSON object of tags' }
        ]
    },
    'aws-vpc-peering-connection': {
        type: 'aws-vpc-peering-connection',
        label: 'VPC Peering Connection',
        category: 'Vpc',
        service: 'Vpc',
        icon: 'aws-vpc',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/vpc_peering_connection',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_vpc_peering_connection\" \"foo\" {\n  peer_owner_id = var.peer_owner_id\n  peer_vpc_id   = aws_vpc.bar.id\n  vpc_id        = aws_vpc.foo.id\n}"
            },
            {
                "name": "Example 2",
                "code_block": "resource \"aws_vpc_peering_connection\" \"foo\" {\n  peer_owner_id = var.peer_owner_id\n  peer_vpc_id   = aws_vpc.bar.id\n  vpc_id        = aws_vpc.foo.id\n\n  accepter {\n    allow_remote_vpc_dns_resolution = true\n  }\n\n  requester {\n    allow_remote_vpc_dns_resolution = true\n  }\n}"
            },
            {
                "name": "Example 3",
                "code_block": "resource \"aws_vpc_peering_connection\" \"foo\" {\n  peer_owner_id = var.peer_owner_id\n  peer_vpc_id   = aws_vpc.bar.id\n  vpc_id        = aws_vpc.foo.id\n  auto_accept   = true\n\n  tags = {\n    Name = \"VPC Peering between foo and bar\"\n  }\n}\n\nresource \"aws_vpc\" \"foo\" {\n  cidr_block = \"10.1.0.0/16\"\n}\n\nresource \"aws_vpc\" \"bar\" {\n  cidr_block = \"10.2.0.0/16\"\n}"
            },
            {
                "name": "Example 4",
                "code_block": "resource \"aws_vpc_peering_connection\" \"foo\" {\n  peer_owner_id = var.peer_owner_id\n  peer_vpc_id   = aws_vpc.bar.id\n  vpc_id        = aws_vpc.foo.id\n  peer_region   = \"us-east-1\"\n}\n\nresource \"aws_vpc\" \"foo\" {\n  provider   = aws.us-west-2\n  cidr_block = \"10.1.0.0/16\"\n}\n\nresource \"aws_vpc\" \"bar\" {\n  provider   = aws.us-east-1\n  cidr_block = \"10.2.0.0/16\"\n}"
            }
        ],
        fields: [
            { name: 'vpc_id', label: 'Requester VPC ID', type: 'string', required: true, description: 'The ID of the requester VPC.' },
            { name: 'peer_vpc_id', label: 'Peer VPC ID', type: 'string', required: true, description: 'The ID of the target VPC with which you are creating the VPC Peering Connection.' },
            { name: 'peer_owner_id', label: 'Peer Owner ID', type: 'string', required: false, description: 'The AWS account ID of the target peer VPC. Defaults to the account ID the [AWS provider][1] is currently connected to, so must be managed if connecting cross-account.' },
            { name: 'peer_region', label: 'Peer Region', type: 'string', required: false, description: 'The region of the accepter VPC of the VPC Peering Connection. `auto_accept` must be `false`, and use the `aws_vpc_peering_connection_accepter` to manage the accepter side.' },
            { name: 'auto_accept', label: 'Auto Accept', type: 'boolean', required: false, defaultValue: false, description: 'Accept the peering (both VPCs need to be in the same AWS account and region).' },
            { name: 'tags', label: 'Tags', type: 'string', required: false, description: 'JSON object of tags' }
        ]
    },
    'aws-vpc-peering-connection-accepter': {
        type: 'aws-vpc-peering-connection-accepter',
        label: 'VPC Peering Accepter',
        category: 'Vpc',
        service: 'Vpc',
        icon: 'aws-vpc',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/vpc_peering_connection_accepter',
        examples: [
            {
                "name": "Cross-Account Peering Or Cross-Region Peering Terraform AWS Provider v5 (and below)",
                "code_block": "provider \"aws\" {\n  region = \"us-east-1\"\n\n  # Requester's credentials.\n}\n\nprovider \"aws\" {\n  alias  = \"peer\"\n  region = \"us-west-2\"\n\n  # Accepter's credentials.\n}\n\nresource \"aws_vpc\" \"main\" {\n  cidr_block = \"10.0.0.0/16\"\n}\n\nresource \"aws_vpc\" \"peer\" {\n  provider   = aws.peer\n  cidr_block = \"10.1.0.0/16\"\n}\n\ndata \"aws_caller_identity\" \"peer\" {\n  provider = aws.peer\n}\n\n# Requester's side of the connection.\nresource \"aws_vpc_peering_connection\" \"peer\" {\n  vpc_id        = aws_vpc.main.id\n  peer_vpc_id   = aws_vpc.peer.id\n  peer_owner_id = data.aws_caller_identity.peer.account_id\n  peer_region   = \"us-west-2\"\n  auto_accept   = false\n\n  tags = {\n    Side = \"Requester\"\n  }\n}\n\n# Accepter's side of the connection.\nresource \"aws_vpc_peering_connection_accepter\" \"peer\" {\n  provider                  = aws.peer\n  vpc_peering_connection_id = aws_vpc_peering_connection.peer.id\n  auto_accept               = true\n\n  tags = {\n    Side = \"Accepter\"\n  }\n}"
            },
            {
                "name": "Cross-Region Peering (Same Account) Terraform AWS Provider v6 (and above)",
                "code_block": "provider \"aws\" {\n  region = \"us-east-1\"\n\n  # Requester's credentials.\n}\n\nresource \"aws_vpc\" \"main\" {\n  cidr_block = \"10.0.0.0/16\"\n}\n\nresource \"aws_vpc\" \"peer\" {\n  region     = \"us-west-2\"\n  cidr_block = \"10.1.0.0/16\"\n}\n\n# Requester's side of the connection.\nresource \"aws_vpc_peering_connection\" \"peer\" {\n  vpc_id      = aws_vpc.main.id\n  peer_vpc_id = aws_vpc.peer.id\n  peer_region = \"us-west-2\"\n  auto_accept = false\n\n  tags = {\n    Side = \"Requester\"\n  }\n}\n\n# Accepter's side of the connection.\nresource \"aws_vpc_peering_connection_accepter\" \"peer\" {\n  region                    = \"us-west-2\"\n  vpc_peering_connection_id = aws_vpc_peering_connection.peer.id\n  auto_accept               = true\n\n  tags = {\n    Side = \"Accepter\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'vpc_peering_connection_id', label: 'Peering Connection ID', type: 'string', required: true, description: 'The VPC Peering Connection ID to manage.' },
            { name: 'auto_accept', label: 'Auto Accept', type: 'boolean', required: false, defaultValue: true, description: 'Whether or not to accept the peering request. Defaults to `false`.' },
            { name: 'tags', label: 'Tags', type: 'string', required: false, description: 'JSON object of tags' }
        ]
    },
    'aws-vpc-peering-connection-options': {
        type: 'aws-vpc-peering-connection-options',
        label: 'Peering Options',
        category: 'Vpc',
        service: 'Vpc',
        icon: 'aws-vpc',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/vpc_peering_connection_options',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_vpc\" \"foo\" {\n  cidr_block = \"10.0.0.0/16\"\n}\n\nresource \"aws_vpc\" \"bar\" {\n  cidr_block = \"10.1.0.0/16\"\n}\n\nresource \"aws_vpc_peering_connection\" \"foo\" {\n  vpc_id      = aws_vpc.foo.id\n  peer_vpc_id = aws_vpc.bar.id\n  auto_accept = true\n}\n\nresource \"aws_vpc_peering_connection_options\" \"foo\" {\n  vpc_peering_connection_id = aws_vpc_peering_connection.foo.id\n\n  accepter {\n    allow_remote_vpc_dns_resolution = true\n  }\n}"
            },
            {
                "name": "Cross-Account Usage",
                "code_block": "provider \"aws\" {\n  alias = \"requester\"\n\n  # Requester's credentials.\n}\n\nprovider \"aws\" {\n  alias = \"accepter\"\n\n  # Accepter's credentials.\n}\n\nresource \"aws_vpc\" \"main\" {\n  provider = aws.requester\n\n  cidr_block = \"10.0.0.0/16\"\n\n  enable_dns_support   = true\n  enable_dns_hostnames = true\n}\n\nresource \"aws_vpc\" \"peer\" {\n  provider = aws.accepter\n\n  cidr_block = \"10.1.0.0/16\"\n\n  enable_dns_support   = true\n  enable_dns_hostnames = true\n}\n\ndata \"aws_caller_identity\" \"peer\" {\n  provider = aws.accepter\n}\n\n# Requester's side of the connection.\nresource \"aws_vpc_peering_connection\" \"peer\" {\n  provider = aws.requester\n\n  vpc_id        = aws_vpc.main.id\n  peer_vpc_id   = aws_vpc.peer.id\n  peer_owner_id = data.aws_caller_identity.peer.account_id\n  auto_accept   = false\n\n  tags = {\n    Side = \"Requester\"\n  }\n}\n\n# Accepter's side of the connection.\nresource \"aws_vpc_peering_connection_accepter\" \"peer\" {\n  provider = aws.accepter\n\n  vpc_peering_connection_id = aws_vpc_peering_connection.peer.id\n  auto_accept               = true\n\n  tags = {\n    Side = \"Accepter\"\n  }\n}\n\nresource \"aws_vpc_peering_connection_options\" \"requester\" {\n  provider = aws.requester\n\n  # As options can't be set until the connection has been accepted\n  # create an explicit dependency on the accepter.\n  vpc_peering_connection_id = aws_vpc_peering_connection_accepter.peer.id\n\n  requester {\n    allow_remote_vpc_dns_resolution = true\n  }\n}\n\nresource \"aws_vpc_peering_connection_options\" \"accepter\" {\n  provider = aws.accepter\n\n  vpc_peering_connection_id = aws_vpc_peering_connection_accepter.peer.id\n\n  accepter {\n    allow_remote_vpc_dns_resolution = true\n  }\n}"
            }
        ],
        fields: [
            { name: 'vpc_peering_connection_id', label: 'Peering Connection ID', type: 'string', required: true, description: 'The ID of the requester VPC peering connection.' },
            { name: 'accepter', label: 'Accepter Options', type: 'string', required: false, description: 'JSON object (allow_remote_vpc_dns_resolution)' },
            { name: 'requester', label: 'Requester Options', type: 'string', required: false, description: 'JSON object (allow_remote_vpc_dns_resolution)' }
        ]
    },
    'data-aws-vpc-peering-connection': {
        type: 'data-aws-vpc-peering-connection',
        label: 'Data: Peering Connection',
        category: 'Vpc',
        service: 'Vpc',
        icon: 'aws-vpc',
        color: '#64748b',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/data-sources/vpc_peering_connection',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_vpc_peering_connection\" \"foo\" {\n  peer_owner_id = var.peer_owner_id\n  peer_vpc_id   = aws_vpc.bar.id\n  vpc_id        = aws_vpc.foo.id\n}"
            },
            {
                "name": "Example 2",
                "code_block": "resource \"aws_vpc_peering_connection\" \"foo\" {\n  peer_owner_id = var.peer_owner_id\n  peer_vpc_id   = aws_vpc.bar.id\n  vpc_id        = aws_vpc.foo.id\n\n  accepter {\n    allow_remote_vpc_dns_resolution = true\n  }\n\n  requester {\n    allow_remote_vpc_dns_resolution = true\n  }\n}"
            },
            {
                "name": "Example 3",
                "code_block": "resource \"aws_vpc_peering_connection\" \"foo\" {\n  peer_owner_id = var.peer_owner_id\n  peer_vpc_id   = aws_vpc.bar.id\n  vpc_id        = aws_vpc.foo.id\n  auto_accept   = true\n\n  tags = {\n    Name = \"VPC Peering between foo and bar\"\n  }\n}\n\nresource \"aws_vpc\" \"foo\" {\n  cidr_block = \"10.1.0.0/16\"\n}\n\nresource \"aws_vpc\" \"bar\" {\n  cidr_block = \"10.2.0.0/16\"\n}"
            },
            {
                "name": "Example 4",
                "code_block": "resource \"aws_vpc_peering_connection\" \"foo\" {\n  peer_owner_id = var.peer_owner_id\n  peer_vpc_id   = aws_vpc.bar.id\n  vpc_id        = aws_vpc.foo.id\n  peer_region   = \"us-east-1\"\n}\n\nresource \"aws_vpc\" \"foo\" {\n  provider   = aws.us-west-2\n  cidr_block = \"10.1.0.0/16\"\n}\n\nresource \"aws_vpc\" \"bar\" {\n  provider   = aws.us-east-1\n  cidr_block = \"10.2.0.0/16\"\n}"
            }
        ],
        fields: [
            { name: 'id', label: 'ID', type: 'string', required: false },
            { name: 'vpc_id', label: 'VPC ID', type: 'string', required: false, description: 'The ID of the requester VPC.' },
            { name: 'peer_vpc_id', label: 'Peer VPC ID', type: 'string', required: false, description: 'The ID of the target VPC with which you are creating the VPC Peering Connection.' },
            { name: 'cidr_block', label: 'CIDR Block', type: 'string', required: false },
            { name: 'peer_cidr_block', label: 'Peer CIDR Block', type: 'string', required: false },
            { name: 'status', label: 'Status', type: 'string', required: false },
            { name: 'tags', label: 'Tags', type: 'string', required: false, description: 'JSON object of tags' }
        ]
    },
    'data-aws-vpc-peering-connections': {
        type: 'data-aws-vpc-peering-connections',
        label: 'Data: Peering Connections',
        category: 'Network',
        service: 'Network',
        icon: 'aws-vpc',
        color: '#64748b',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/data-sources/vpc_peering_connections',
        fields: [
            { name: 'filter', label: 'Filter', type: 'string', required: false, description: 'JSON list of filters' },
            { name: 'tags', label: 'Tags', type: 'string', required: false, description: 'JSON object of tags' }
        ]
    },

    // Load Balancing
    'aws-lb': {
        type: 'aws-lb',
        label: 'Application Load Balancer',
        category: 'Lb',
        service: 'Lb',
        icon: 'aws-elb',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/lb',
        examples: [
            {
                "name": "Application Load Balancer",
                "code_block": "resource \"aws_lb\" \"test\" {\n  name               = \"test-lb-tf\"\n  internal           = false\n  load_balancer_type = \"application\"\n  security_groups    = [aws_security_group.lb_sg.id]\n  subnets            = [for subnet in aws_subnet.public : subnet.id]\n\n  enable_deletion_protection = true\n\n  access_logs {\n    bucket  = aws_s3_bucket.lb_logs.id\n    prefix  = \"test-lb\"\n    enabled = true\n  }\n\n  tags = {\n    Environment = \"production\"\n  }\n}"
            },
            {
                "name": "Network Load Balancer",
                "code_block": "resource \"aws_lb\" \"test\" {\n  name               = \"test-lb-tf\"\n  internal           = false\n  load_balancer_type = \"network\"\n  subnets            = [for subnet in aws_subnet.public : subnet.id]\n\n  enable_deletion_protection = true\n\n  tags = {\n    Environment = \"production\"\n  }\n}"
            },
            {
                "name": "Specifying Elastic IPs",
                "code_block": "resource \"aws_lb\" \"example\" {\n  name               = \"example\"\n  load_balancer_type = \"network\"\n\n  subnet_mapping {\n    subnet_id     = aws_subnet.example1.id\n    allocation_id = aws_eip.example1.id\n  }\n\n  subnet_mapping {\n    subnet_id     = aws_subnet.example2.id\n    allocation_id = aws_eip.example2.id\n  }\n}"
            },
            {
                "name": "Specifying private IP addresses for an internal-facing load balancer",
                "code_block": "resource \"aws_lb\" \"example\" {\n  name               = \"example\"\n  load_balancer_type = \"network\"\n\n  subnet_mapping {\n    subnet_id            = aws_subnet.example1.id\n    private_ipv4_address = \"10.0.1.15\"\n  }\n\n  subnet_mapping {\n    subnet_id            = aws_subnet.example2.id\n    private_ipv4_address = \"10.0.2.15\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the LB. This name must be unique within your AWS account, can have a maximum of 32 characters, must contain only alphanumeric characters or hyphens, and must not begin or end with a hyphen. If not specified, Terraform will autogenerate a name beginning with `tf-lb`.' },
            { name: 'internal', label: 'Internal', type: 'boolean', required: false, defaultValue: false, description: 'If true, the LB will be internal. Defaults to `false`.' },
            { name: 'load_balancer_type', label: 'Type', type: 'select', required: true, options: ['application', 'network', 'gateway'], defaultValue: 'application', description: 'Type of load balancer to create. Possible values are `application`, `gateway`, or `network`. The default value is `application`.' },
            { name: 'security_groups', label: 'Security Groups', type: 'string', required: false, description: 'List of security group IDs' },
            { name: 'subnets', label: 'Subnets', type: 'string', required: true, description: 'List of subnet IDs' },
            { name: 'tags', label: 'Tags', type: 'string', required: false, description: 'JSON object of tags' }
        ]
    },
    'aws-lb-listener': {
        type: 'aws-lb-listener',
        label: 'ALB Listener',
        category: 'Lb',
        service: 'Lb',
        icon: 'aws-elb',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/lb_listener',
        examples: [
            {
                "name": "Forward Action",
                "code_block": "resource \"aws_lb\" \"front_end\" {\n  # ...\n}\n\nresource \"aws_lb_target_group\" \"front_end\" {\n  # ...\n}\n\nresource \"aws_lb_listener\" \"front_end\" {\n  load_balancer_arn = aws_lb.front_end.arn\n  port              = \"443\"\n  protocol          = \"HTTPS\"\n  ssl_policy        = \"ELBSecurityPolicy-2016-08\"\n  certificate_arn   = \"arn:aws:iam::187416307283:server-certificate/test_cert_rab3wuqwgja25ct3n4jdj2tzu4\"\n\n  default_action {\n    type             = \"forward\"\n    target_group_arn = aws_lb_target_group.front_end.arn\n  }\n}"
            },
            {
                "name": "Forward Action",
                "code_block": "resource \"aws_lb\" \"front_end\" {\n  # ...\n}\n\nresource \"aws_lb_target_group\" \"front_end_blue\" {\n  # ...\n}\n\nresource \"aws_lb_target_group\" \"front_end_green\" {\n  # ...\n}\n\nresource \"aws_lb_listener\" \"front_end\" {\n  load_balancer_arn = aws_lb.front_end.arn\n  port              = \"443\"\n  protocol          = \"HTTPS\"\n  ssl_policy        = \"ELBSecurityPolicy-2016-08\"\n  certificate_arn   = \"arn:aws:iam::187416307283:server-certificate/test_cert_rab3wuqwgja25ct3n4jdj2tzu4\"\n\n  default_action {\n    type = \"forward\"\n\n    forward {\n      target_group {\n        arn    = aws_lb_target_group.front_end_blue.arn\n        weight = 100\n      }\n      target_group {\n        arn    = aws_lb_target_group.front_end_green.arn\n        weight = 0\n      }\n    }\n  }\n}"
            },
            {
                "name": "Forward Action",
                "code_block": "resource \"aws_lb_listener\" \"front_end\" {\n  load_balancer_arn = aws_lb.front_end.arn\n  port              = \"443\"\n  protocol          = \"TLS\"\n  ssl_policy        = \"ELBSecurityPolicy-2016-08\"\n  certificate_arn   = \"arn:aws:iam::187416307283:server-certificate/test_cert_rab3wuqwgja25ct3n4jdj2tzu4\"\n  alpn_policy       = \"HTTP2Preferred\"\n\n  default_action {\n    type             = \"forward\"\n    target_group_arn = aws_lb_target_group.front_end.arn\n  }\n}"
            },
            {
                "name": "Redirect Action",
                "code_block": "resource \"aws_lb\" \"front_end\" {\n  # ...\n}\n\nresource \"aws_lb_listener\" \"front_end\" {\n  load_balancer_arn = aws_lb.front_end.arn\n  port              = \"80\"\n  protocol          = \"HTTP\"\n\n  default_action {\n    type = \"redirect\"\n\n    redirect {\n      port        = \"443\"\n      protocol    = \"HTTPS\"\n      status_code = \"HTTP_301\"\n    }\n  }\n}"
            },
            {
                "name": "Fixed-response Action",
                "code_block": "resource \"aws_lb\" \"front_end\" {\n  # ...\n}\n\nresource \"aws_lb_listener\" \"front_end\" {\n  load_balancer_arn = aws_lb.front_end.arn\n  port              = \"80\"\n  protocol          = \"HTTP\"\n\n  default_action {\n    type = \"fixed-response\"\n\n    fixed_response {\n      content_type = \"text/plain\"\n      message_body = \"Fixed response content\"\n      status_code  = \"200\"\n    }\n  }\n}"
            },
            {
                "name": "Authenticate-cognito Action",
                "code_block": "resource \"aws_lb\" \"front_end\" {\n  # ...\n}\n\nresource \"aws_lb_target_group\" \"front_end\" {\n  # ...\n}\n\nresource \"aws_cognito_user_pool\" \"pool\" {\n  # ...\n}\n\nresource \"aws_cognito_user_pool_client\" \"client\" {\n  # ...\n}\n\nresource \"aws_cognito_user_pool_domain\" \"domain\" {\n  # ...\n}\n\nresource \"aws_lb_listener\" \"front_end\" {\n  load_balancer_arn = aws_lb.front_end.arn\n  port              = \"80\"\n  protocol          = \"HTTP\"\n\n  default_action {\n    type = \"authenticate-cognito\"\n\n    authenticate_cognito {\n      user_pool_arn       = aws_cognito_user_pool.pool.arn\n      user_pool_client_id = aws_cognito_user_pool_client.client.id\n      user_pool_domain    = aws_cognito_user_pool_domain.domain.domain\n    }\n  }\n\n  default_action {\n    type             = \"forward\"\n    target_group_arn = aws_lb_target_group.front_end.arn\n  }\n}"
            },
            {
                "name": "Authenticate-OIDC Action",
                "code_block": "resource \"aws_lb\" \"front_end\" {\n  # ...\n}\n\nresource \"aws_lb_target_group\" \"front_end\" {\n  # ...\n}\n\nresource \"aws_lb_listener\" \"front_end\" {\n  load_balancer_arn = aws_lb.front_end.arn\n  port              = \"80\"\n  protocol          = \"HTTP\"\n\n  default_action {\n    type = \"authenticate-oidc\"\n\n    authenticate_oidc {\n      authorization_endpoint = \"https://example.com/authorization_endpoint\"\n      client_id              = \"client_id\"\n      client_secret          = \"client_secret\"\n      issuer                 = \"https://example.com\"\n      token_endpoint         = \"https://example.com/token_endpoint\"\n      user_info_endpoint     = \"https://example.com/user_info_endpoint\"\n    }\n  }\n\n  default_action {\n    type             = \"forward\"\n    target_group_arn = aws_lb_target_group.front_end.arn\n  }\n}"
            },
            {
                "name": "JWT Validation Action",
                "code_block": "resource \"aws_lb_listener\" \"test\" {\n  load_balancer_arn = aws_lb.test.id\n  protocol          = \"HTTPS\"\n  port              = \"443\"\n  ssl_policy        = \"ELBSecurityPolicy-2016-08\"\n  certificate_arn   = aws_iam_server_certificate.test.arn\n\n  default_action {\n    type = \"jwt-validation\"\n\n    jwt_validation {\n      issuer        = \"https://example.com\"\n      jwks_endpoint = \"https://example.com/.well-known/jwks.json\"\n      additional_claim {\n        format = \"string-array\"\n        name   = \"claim_name1\"\n        values = [\"value1\", \"value2\"]\n      }\n      additional_claim {\n        format = \"single-string\"\n        name   = \"claim_name2\"\n        values = [\"value1\"]\n      }\n    }\n  }\n\n  default_action {\n    target_group_arn = aws_lb_target_group.test.id\n    type             = \"forward\"\n  }\n}"
            },
            {
                "name": "Gateway Load Balancer Listener",
                "code_block": "resource \"aws_lb\" \"example\" {\n  load_balancer_type = \"gateway\"\n  name               = \"example\"\n\n  subnet_mapping {\n    subnet_id = aws_subnet.example.id\n  }\n}\n\nresource \"aws_lb_target_group\" \"example\" {\n  name     = \"example\"\n  port     = 6081\n  protocol = \"GENEVE\"\n  vpc_id   = aws_vpc.example.id\n\n  health_check {\n    port     = 80\n    protocol = \"HTTP\"\n  }\n}\n\nresource \"aws_lb_listener\" \"example\" {\n  load_balancer_arn = aws_lb.example.id\n\n  default_action {\n    target_group_arn = aws_lb_target_group.example.id\n    type             = \"forward\"\n  }\n}"
            },
            {
                "name": "Mutual TLS Authentication",
                "code_block": "\nresource \"aws_lb\" \"example\" {\n  load_balancer_type = \"application\"\n\n  # ...\n}\n\nresource \"aws_lb_target_group\" \"example\" {\n  # ...\n}\n\nresource \"aws_lb_listener\" \"example\" {\n  load_balancer_arn = aws_lb.example.id\n\n  default_action {\n    target_group_arn = aws_lb_target_group.example.id\n    type             = \"forward\"\n  }\n\n  mutual_authentication {\n    mode            = \"verify\"\n    trust_store_arn = \"...\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'load_balancer_arn', label: 'Load Balancer ARN', type: 'string', required: true },
            { name: 'port', label: 'Port', type: 'number', required: true, defaultValue: 80, description: 'Port on which the load balancer is listening. Not valid for Gateway Load Balancers.' },
            { name: 'protocol', label: 'Protocol', type: 'select', required: true, options: ['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP'], defaultValue: 'HTTP', description: 'Protocol for connections from clients to the load balancer. For Application Load Balancers, valid values are `HTTP` and `HTTPS`, with a default of `HTTP`. For Network Load Balancers, valid values are `TCP`, `TLS`, `UDP`, `TCP_UDP`, `QUIC`, and `TCP_QUIC`. Not valid to use `UDP` or `TCP_UDP` if dual-stack mode is enabled. Not valid to use `QUIC` or `TCP_QUIC` if security groups are configured or dual-stack mode is enabled. Not valid for Gateway Load Balancers.' },
            { name: 'default_action', label: 'Default Action', type: 'string', required: true, description: 'JSON object for default action' }
        ]
    },
    'aws-lb-listener-rule': {
        type: 'aws-lb-listener-rule',
        label: 'Listener Rule',
        category: 'Lb',
        service: 'Lb',
        icon: 'aws-elb',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/lb_listener_rule',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_lb\" \"front_end\" {\n  # ...\n}\n\nresource \"aws_lb_listener\" \"front_end\" {\n  # Other parameters\n}\n\nresource \"aws_lb_listener_rule\" \"static\" {\n  listener_arn = aws_lb_listener.front_end.arn\n  priority     = 100\n\n  action {\n    type             = \"forward\"\n    target_group_arn = aws_lb_target_group.static.arn\n  }\n\n  condition {\n    path_pattern {\n      values = [\"/static/*\"]\n    }\n  }\n\n  condition {\n    host_header {\n      values = [\"example.com\"]\n    }\n  }\n}\n\n# Forward action\n\nresource \"aws_lb_listener_rule\" \"host_based_weighted_routing\" {\n  listener_arn = aws_lb_listener.front_end.arn\n  priority     = 99\n\n  action {\n    type             = \"forward\"\n    target_group_arn = aws_lb_target_group.static.arn\n  }\n\n  condition {\n    host_header {\n      values = [\"my-service.*.terraform.io\"]\n    }\n  }\n}\n\n# Weighted Forward action\n\nresource \"aws_lb_listener_rule\" \"host_based_routing\" {\n  listener_arn = aws_lb_listener.front_end.arn\n  priority     = 99\n\n  action {\n    type = \"forward\"\n    forward {\n      target_group {\n        arn    = aws_lb_target_group.main.arn\n        weight = 80\n      }\n\n      target_group {\n        arn    = aws_lb_target_group.canary.arn\n        weight = 20\n      }\n\n      stickiness {\n        enabled  = true\n        duration = 600\n      }\n    }\n  }\n\n  condition {\n    host_header {\n      values = [\"my-service.*.terraform.io\"]\n    }\n  }\n}\n\n# Redirect action\n\nresource \"aws_lb_listener_rule\" \"redirect_http_to_https\" {\n  listener_arn = aws_lb_listener.front_end.arn\n\n  action {\n    type = \"redirect\"\n\n    redirect {\n      port        = \"443\"\n      protocol    = \"HTTPS\"\n      status_code = \"HTTP_301\"\n    }\n  }\n\n  condition {\n    http_header {\n      http_header_name = \"X-Forwarded-For\"\n      values           = [\"192.168.1.*\"]\n    }\n  }\n}\n\n# Fixed-response action\n\nresource \"aws_lb_listener_rule\" \"health_check\" {\n  listener_arn = aws_lb_listener.front_end.arn\n\n  action {\n    type = \"fixed-response\"\n\n    fixed_response {\n      content_type = \"text/plain\"\n      message_body = \"HEALTHY\"\n      status_code  = \"200\"\n    }\n  }\n\n  condition {\n    query_string {\n      key   = \"health\"\n      value = \"check\"\n    }\n\n    query_string {\n      value = \"bar\"\n    }\n  }\n}\n\n# Authenticate-cognito Action\n\nresource \"aws_cognito_user_pool\" \"pool\" {\n  # ...\n}\n\nresource \"aws_cognito_user_pool_client\" \"client\" {\n  # ...\n}\n\nresource \"aws_cognito_user_pool_domain\" \"domain\" {\n  # ...\n}\n\nresource \"aws_lb_listener_rule\" \"admin\" {\n  listener_arn = aws_lb_listener.front_end.arn\n\n  action {\n    type = \"authenticate-cognito\"\n\n    authenticate_cognito {\n      user_pool_arn       = aws_cognito_user_pool.pool.arn\n      user_pool_client_id = aws_cognito_user_pool_client.client.id\n      user_pool_domain    = aws_cognito_user_pool_domain.domain.domain\n    }\n  }\n\n  action {\n    type             = \"forward\"\n    target_group_arn = aws_lb_target_group.static.arn\n  }\n}\n\n# Authenticate-oidc Action\n\nresource \"aws_lb_listener_rule\" \"oidc\" {\n  listener_arn = aws_lb_listener.front_end.arn\n\n  action {\n    type = \"authenticate-oidc\"\n\n    authenticate_oidc {\n      authorization_endpoint = \"https://example.com/authorization_endpoint\"\n      client_id              = \"client_id\"\n      client_secret          = \"client_secret\"\n      issuer                 = \"https://example.com\"\n      token_endpoint         = \"https://example.com/token_endpoint\"\n      user_info_endpoint     = \"https://example.com/user_info_endpoint\"\n    }\n  }\n\n  action {\n    type             = \"forward\"\n    target_group_arn = aws_lb_target_group.static.arn\n  }\n}\n\n# JWT-validation Action\n\nresource \"aws_lb_listener_rule\" \"oidc\" {\n  listener_arn = aws_lb_listener.front_end.arn\n\n  action {\n    type = \"jwt-validation\"\n\n    jwt_validation {\n      issuer        = \"https://example.com\"\n      jwks_endpoint = \"https://example.com/.well-known/jwks.json\"\n      additional_claim {\n        format = \"string-array\"\n        name   = \"claim_name1\"\n        values = [\"value1\", \"value2\"]\n      }\n      additional_claim {\n        format = \"single-string\"\n        name   = \"claim_name2\"\n        values = [\"value1\"]\n      }\n    }\n  }\n\n  action {\n    type             = \"forward\"\n    target_group_arn = aws_lb_target_group.static.arn\n  }\n}\n\n# With transform\n\nresource \"aws_lb_listener_rule\" \"transform\" {\n  listener_arn = aws_lb_listener.front_end.arn\n\n  action {\n    type             = \"forward\"\n    target_group_arn = aws_lb_target_group.static.arn\n  }\n\n  condition {\n    path_pattern {\n      values = [\"*\"]\n    }\n  }\n\n  transform {\n    type = \"host-header-rewrite\"\n    host_header_rewrite_config {\n      rewrite {\n        regex   = \"^mywebsite-(.+).com$\"\n        replace = \"internal.dev.$1.myweb.com\"\n      }\n    }\n  }\n\n  transform {\n    type = \"url-rewrite\"\n    url_rewrite_config {\n      rewrite {\n        regex   = \"^/dp/([A-Za-z0-9]+)/?$\"\n        replace = \"/product.php?id=$1\"\n      }\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'listener_arn', label: 'Listener ARN', type: 'string', required: true },
            { name: 'priority', label: 'Priority', type: 'number', required: false, description: 'The priority for the rule between `1` and `50000`. Leaving it unset will automatically set the rule with next available priority after currently existing highest rule. A listener can\'t have multiple rules with the same priority.' },
            { name: 'action', label: 'Action', type: 'string', required: true, description: 'JSON object for action' },
            { name: 'condition', label: 'Condition', type: 'string', required: true, description: 'JSON object for condition' }
        ]
    },
    'aws-lb-target_group': {
        type: 'aws-lb-target-group',
        label: 'Target Group',
        category: 'Lb',
        service: 'Lb',
        icon: 'aws-elb',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/lb_target_group',
        examples: [
            {
                "name": "Instance Target Group",
                "code_block": "resource \"aws_lb_target_group\" \"test\" {\n  name     = \"tf-example-lb-tg\"\n  port     = 80\n  protocol = \"HTTP\"\n  vpc_id   = aws_vpc.main.id\n}\n\nresource \"aws_vpc\" \"main\" {\n  cidr_block = \"10.0.0.0/16\"\n}"
            },
            {
                "name": "IP Target Group",
                "code_block": "resource \"aws_lb_target_group\" \"ip-example\" {\n  name        = \"tf-example-lb-tg\"\n  port        = 80\n  protocol    = \"HTTP\"\n  target_type = \"ip\"\n  vpc_id      = aws_vpc.main.id\n}\n\nresource \"aws_vpc\" \"main\" {\n  cidr_block = \"10.0.0.0/16\"\n}"
            },
            {
                "name": "Lambda Target Group",
                "code_block": "resource \"aws_lb_target_group\" \"lambda-example\" {\n  name        = \"tf-example-lb-tg\"\n  target_type = \"lambda\"\n}"
            },
            {
                "name": "ALB Target Group",
                "code_block": "resource \"aws_lb_target_group\" \"alb-example\" {\n  name        = \"tf-example-lb-alb-tg\"\n  target_type = \"alb\"\n  port        = 80\n  protocol    = \"TCP\"\n  vpc_id      = aws_vpc.main.id\n}"
            },
            {
                "name": "Target group with unhealthy connection termination disabled",
                "code_block": "resource \"aws_lb_target_group\" \"tcp-example\" {\n  name     = \"tf-example-lb-nlb-tg\"\n  port     = 25\n  protocol = \"TCP\"\n  vpc_id   = aws_vpc.main.id\n\n  target_health_state {\n    enable_unhealthy_connection_termination = false\n  }\n}"
            },
            {
                "name": "Target group with health requirements",
                "code_block": "resource \"aws_lb_target_group\" \"tcp-example\" {\n  name     = \"tf-example-lb-nlb-tg\"\n  port     = 80\n  protocol = \"TCP\"\n  vpc_id   = aws_vpc.main.id\n\n  target_group_health {\n    dns_failover {\n      minimum_healthy_targets_count      = \"1\"\n      minimum_healthy_targets_percentage = \"off\"\n    }\n\n    unhealthy_state_routing {\n      minimum_healthy_targets_count      = \"1\"\n      minimum_healthy_targets_percentage = \"off\"\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true },
            { name: 'port', label: 'Port', type: 'number', required: true, defaultValue: 80, description: 'The port the load balancer uses when performing health checks on targets. Valid values are either `traffic-port`, to use the same port as the target group, or a valid port number between `1` and `65536`. Default is `traffic-port`.' },
            { name: 'protocol', label: 'Protocol', type: 'select', required: true, options: ['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP'], defaultValue: 'HTTP', description: 'Protocol the load balancer uses when performing health checks on targets. Must be one of `TCP`, `HTTP`, or `HTTPS`. The `TCP` protocol is not supported for health checks if the protocol of the target group is `HTTP` or `HTTPS`. Default is `HTTP`. Cannot be specified when the `target_type` is `lambda`.' },
            { name: 'vpc_id', label: 'VPC ID', type: 'string', required: true },
            { name: 'target_type', label: 'Target Type', type: 'select', required: false, options: ['instance', 'ip', 'lambda', 'alb'], defaultValue: 'instance' }
        ]
    },
    'aws-lb-listener-certificate': {
        type: 'aws-lb-listener-certificate',
        label: 'Listener Certificate',
        category: 'Lb',
        service: 'Lb',
        icon: 'aws-elb',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/lb_listener_certificate',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_acm_certificate\" \"example\" {\n  # ...\n}\n\nresource \"aws_lb\" \"front_end\" {\n  # ...\n}\n\nresource \"aws_lb_listener\" \"front_end\" {\n  # ...\n}\n\nresource \"aws_lb_listener_certificate\" \"example\" {\n  listener_arn    = aws_lb_listener.front_end.arn\n  certificate_arn = aws_acm_certificate.example.arn\n}"
            }
        ],
        fields: [
            { name: 'listener_arn', label: 'Listener ARN', type: 'string', required: true },
            { name: 'certificate_arn', label: 'Certificate ARN', type: 'string', required: true }
        ]
    },
    'aws-lb-target-group-attachment': {
        type: 'aws-lb-target-group-attachment',
        label: 'Target Group Attachment',
        category: 'Lb',
        service: 'Lb',
        icon: 'aws-elb',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/lb_target_group_attachment',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_lb_target_group_attachment\" \"test\" {\n  target_group_arn = aws_lb_target_group.test.arn\n  target_id        = aws_instance.test.id\n  port             = 80\n}\n\nresource \"aws_lb_target_group\" \"test\" {\n  # ... other configuration ...\n}\n\nresource \"aws_instance\" \"test\" {\n  # ... other configuration ...\n}"
            },
            {
                "name": "Lambda Target",
                "code_block": "resource \"aws_lambda_permission\" \"with_lb\" {\n  statement_id  = \"AllowExecutionFromlb\"\n  action        = \"lambda:InvokeFunction\"\n  function_name = aws_lambda_function.test.function_name\n  principal     = \"elasticloadbalancing.amazonaws.com\"\n  source_arn    = aws_lb_target_group.test.arn\n}\n\nresource \"aws_lb_target_group\" \"test\" {\n  name        = \"test\"\n  target_type = \"lambda\"\n}\n\nresource \"aws_lambda_function\" \"test\" {\n  # ... other configuration ...\n}\n\nresource \"aws_lb_target_group_attachment\" \"test\" {\n  target_group_arn = aws_lb_target_group.test.arn\n  target_id        = aws_lambda_function.test.arn\n  depends_on       = [aws_lambda_permission.with_lb]\n}"
            },
            {
                "name": "Target using QUIC",
                "code_block": "resource \"aws_lb_target_group\" \"test\" {\n  name     = \"test\"\n  port     = 443\n  protocol = \"QUIC\"\n  # ... other configuration ...\n}\n\nresource \"aws_lb_target_group_attachment\" \"test\" {\n  target_group_arn = aws_lb_target_group.test.arn\n  target_id        = aws_instance.test.id\n  port             = 443\n  quic_server_id   = \"0x1a2b3c4d5e6f7a8b\"\n}\n\nresource \"aws_instance\" \"test\" {\n  # ... other configuration ...\n}"
            },
            {
                "name": "Registering Multiple Targets",
                "code_block": "resource \"aws_instance\" \"example\" {\n  count = 3\n  # ... other configuration ...\n}\n\nresource \"aws_lb_target_group\" \"example\" {\n  # ... other configuration ...\n}\n\nresource \"aws_lb_target_group_attachment\" \"example\" {\n  # covert a list of instance objects to a map with instance ID as the key, and an instance\n  # object as the value.\n  for_each = {\n    for k, v in aws_instance.example :\n    k => v\n  }\n\n  target_group_arn = aws_lb_target_group.example.arn\n  target_id        = each.value.id\n  port             = 80\n}"
            }
        ],
        fields: [
            { name: 'target_group_arn', label: 'Target Group ARN', type: 'string', required: true, description: 'The ARN of the target group with which to register targets.' },
            { name: 'target_id', label: 'Target ID', type: 'string', required: true, description: 'Instance ID or IP' },
            { name: 'port', label: 'Port', type: 'number', required: false, description: 'The port on which targets receive traffic.' }
        ]
    },
    'aws-lb-trust-store': {
        type: 'aws-lb-trust-store',
        label: 'Trust Store',
        category: 'Lb',
        service: 'Lb',
        icon: 'aws-elb',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/lb_trust_store',
        examples: [
            {
                "name": "Trust Store Load Balancer Listener",
                "code_block": "resource \"aws_lb_trust_store\" \"test\" {\n  name = \"tf-example-lb-ts\"\n\n  ca_certificates_bundle_s3_bucket = \"...\"\n  ca_certificates_bundle_s3_key    = \"...\"\n\n}\n\nresource \"aws_lb_listener\" \"example\" {\n  load_balancer_arn = aws_lb.example.id\n\n  default_action {\n    target_group_arn = aws_lb_target_group.example.id\n    type             = \"forward\"\n  }\n\n  mutual_authentication {\n    mode            = \"verify\"\n    trust_store_arn = aws_lb_trust_store.test.arn\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: false },
            { name: 'ca_certificates_bundle_s3_bucket', label: 'S3 Bucket', type: 'string', required: true, description: 'S3 Bucket name holding the client certificate CA bundle.' },
            { name: 'ca_certificates_bundle_s3_key', label: 'S3 Key', type: 'string', required: true, description: 'S3 object key holding the client certificate CA bundle.' }
        ]
    },
    'aws-lb-trust-store-revocation': {
        type: 'aws-lb-trust-store-revocation',
        label: 'Trust Store Revocation',
        category: 'Lb',
        service: 'Lb',
        icon: 'aws-elb',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/lb_trust_store_revocation',
        examples: [
            {
                "name": "Trust Store With Revocations",
                "code_block": "resource \"aws_lb_trust_store\" \"test\" {\n  name = \"tf-example-lb-ts\"\n\n  ca_certificates_bundle_s3_bucket = \"...\"\n  ca_certificates_bundle_s3_key    = \"...\"\n\n}\n\nresource \"aws_lb_trust_store_revocation\" \"test\" {\n  trust_store_arn = aws_lb_trust_store.test.arn\n\n  revocations_s3_bucket = \"...\"\n  revocations_s3_key    = \"...\"\n\n}"
            }
        ],
        fields: [
            { name: 'trust_store_arn', label: 'Trust Store ARN', type: 'string', required: true, description: 'Trust Store ARN.' },
            { name: 'revocation_contents_s3_bucket', label: 'S3 Bucket', type: 'string', required: true },
            { name: 'revocation_contents_s3_key', label: 'S3 Key', type: 'string', required: true }
        ]
    },

    'aws-cloudfront-distribution': {
        type: 'aws-cloudfront-distribution',
        label: 'CloudFront Distribution',
        category: 'Cloudfront',
        service: 'Cloudfront',
        icon: 'aws-cloudfront',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/cloudfront_distribution',
        examples: [
            {
                "name": "S3 Origin",
                "code_block": "resource \"aws_s3_bucket\" \"b\" {\n  bucket = \"mybucket\"\n\n  tags = {\n    Name = \"My bucket\"\n  }\n}\n\n# See https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html\ndata \"aws_iam_policy_document\" \"origin_bucket_policy\" {\n  statement {\n    sid    = \"AllowCloudFrontServicePrincipalReadWrite\"\n    effect = \"Allow\"\n\n    principals {\n      type        = \"Service\"\n      identifiers = [\"cloudfront.amazonaws.com\"]\n    }\n\n    actions = [\n      \"s3:GetObject\",\n      \"s3:PutObject\",\n    ]\n\n    resources = [\n      \"${aws_s3_bucket.b.arn}/*\",\n    ]\n\n    condition {\n      test     = \"StringEquals\"\n      variable = \"AWS:SourceArn\"\n      values   = [aws_cloudfront_distribution.s3_distribution.arn]\n    }\n  }\n}\n\nresource \"aws_s3_bucket_policy\" \"b\" {\n  bucket = aws_s3_bucket.b.bucket\n  policy = data.aws_iam_policy_document.origin_bucket_policy.json\n}\n\nlocals {\n  s3_origin_id = \"myS3Origin\"\n  my_domain    = \"mydomain.com\"\n}\n\ndata \"aws_acm_certificate\" \"my_domain\" {\n  region   = \"us-east-1\"\n  domain   = \"*.${local.my_domain}\"\n  statuses = [\"ISSUED\"]\n}\n\nresource \"aws_cloudfront_origin_access_control\" \"default\" {\n  name                              = \"default-oac\"\n  origin_access_control_origin_type = \"s3\"\n  signing_behavior                  = \"always\"\n  signing_protocol                  = \"sigv4\"\n}\n\nresource \"aws_cloudfront_distribution\" \"s3_distribution\" {\n  origin {\n    domain_name              = aws_s3_bucket.b.bucket_regional_domain_name\n    origin_access_control_id = aws_cloudfront_origin_access_control.default.id\n    origin_id                = local.s3_origin_id\n  }\n\n  enabled             = true\n  is_ipv6_enabled     = true\n  comment             = \"Some comment\"\n  default_root_object = \"index.html\"\n\n  aliases = [\"mysite.${local.my_domain}\", \"yoursite.${local.my_domain}\"]\n\n  default_cache_behavior {\n    allowed_methods  = [\"DELETE\", \"GET\", \"HEAD\", \"OPTIONS\", \"PATCH\", \"POST\", \"PUT\"]\n    cached_methods   = [\"GET\", \"HEAD\"]\n    target_origin_id = local.s3_origin_id\n\n    forwarded_values {\n      query_string = false\n\n      cookies {\n        forward = \"none\"\n      }\n    }\n\n    viewer_protocol_policy = \"allow-all\"\n    min_ttl                = 0\n    default_ttl            = 3600\n    max_ttl                = 86400\n  }\n\n  # Cache behavior with precedence 0\n  ordered_cache_behavior {\n    path_pattern     = \"/content/immutable/*\"\n    allowed_methods  = [\"GET\", \"HEAD\", \"OPTIONS\"]\n    cached_methods   = [\"GET\", \"HEAD\", \"OPTIONS\"]\n    target_origin_id = local.s3_origin_id\n\n    forwarded_values {\n      query_string = false\n      headers      = [\"Origin\"]\n\n      cookies {\n        forward = \"none\"\n      }\n    }\n\n    min_ttl                = 0\n    default_ttl            = 86400\n    max_ttl                = 31536000\n    compress               = true\n    viewer_protocol_policy = \"redirect-to-https\"\n  }\n\n  # Cache behavior with precedence 1\n  ordered_cache_behavior {\n    path_pattern     = \"/content/*\"\n    allowed_methods  = [\"GET\", \"HEAD\", \"OPTIONS\"]\n    cached_methods   = [\"GET\", \"HEAD\"]\n    target_origin_id = local.s3_origin_id\n\n    forwarded_values {\n      query_string = false\n\n      cookies {\n        forward = \"none\"\n      }\n    }\n\n    min_ttl                = 0\n    default_ttl            = 3600\n    max_ttl                = 86400\n    compress               = true\n    viewer_protocol_policy = \"redirect-to-https\"\n  }\n\n  price_class = \"PriceClass_200\"\n\n  restrictions {\n    geo_restriction {\n      restriction_type = \"whitelist\"\n      locations        = [\"US\", \"CA\", \"GB\", \"DE\"]\n    }\n  }\n\n  tags = {\n    Environment = \"production\"\n  }\n\n  viewer_certificate {\n    acm_certificate_arn = data.aws_acm_certificate.my_domain.arn\n    ssl_support_method  = \"sni-only\"\n  }\n}\n\n# Create Route53 records for the CloudFront distribution aliases\ndata \"aws_route53_zone\" \"my_domain\" {\n  name = local.my_domain\n}\n\nresource \"aws_route53_record\" \"cloudfront\" {\n  for_each = aws_cloudfront_distribution.s3_distribution.aliases\n  zone_id  = data.aws_route53_zone.my_domain.zone_id\n  name     = each.value\n  type     = \"A\"\n\n  alias {\n    name                   = aws_cloudfront_distribution.s3_distribution.domain_name\n    zone_id                = aws_cloudfront_distribution.s3_distribution.hosted_zone_id\n    evaluate_target_health = false\n  }\n}"
            },
            {
                "name": "With Failover Routing",
                "code_block": "resource \"aws_cloudfront_distribution\" \"s3_distribution\" {\n  origin_group {\n    origin_id = \"groupS3\"\n\n    failover_criteria {\n      status_codes = [403, 404, 500, 502]\n    }\n\n    member {\n      origin_id = \"primaryS3\"\n    }\n\n    member {\n      origin_id = \"failoverS3\"\n    }\n  }\n\n  origin {\n    domain_name = aws_s3_bucket.primary.bucket_regional_domain_name\n    origin_id   = \"primaryS3\"\n\n    s3_origin_config {\n      origin_access_identity = aws_cloudfront_origin_access_identity.default.cloudfront_access_identity_path\n    }\n  }\n\n  origin {\n    domain_name = aws_s3_bucket.failover.bucket_regional_domain_name\n    origin_id   = \"failoverS3\"\n\n    s3_origin_config {\n      origin_access_identity = aws_cloudfront_origin_access_identity.default.cloudfront_access_identity_path\n    }\n  }\n\n  default_cache_behavior {\n    # ... other configuration ...\n    target_origin_id = \"groupS3\"\n  }\n\n  # ... other configuration ...\n}"
            },
            {
                "name": "With Managed Caching Policy",
                "code_block": "locals {\n  s3_origin_id = \"myS3Origin\"\n}\n\nresource \"aws_cloudfront_distribution\" \"s3_distribution\" {\n  origin {\n    domain_name = aws_s3_bucket.primary.bucket_regional_domain_name\n    origin_id   = \"myS3Origin\"\n\n    s3_origin_config {\n      origin_access_identity = aws_cloudfront_origin_access_identity.default.cloudfront_access_identity_path\n    }\n  }\n  enabled             = true\n  is_ipv6_enabled     = true\n  comment             = \"Some comment\"\n  default_root_object = \"index.html\"\n\n  # AWS Managed Caching Policy (CachingDisabled)\n  default_cache_behavior {\n    # Using the CachingDisabled managed policy ID:\n    cache_policy_id        = \"4135ea2d-6df8-44a3-9df3-4b5a84be39ad\"\n    allowed_methods        = [\"GET\", \"HEAD\", \"OPTIONS\"]\n    cached_methods         = [\"GET\", \"HEAD\"]\n    target_origin_id       = local.s3_origin_id\n    viewer_protocol_policy = \"allow-all\"\n  }\n\n  restrictions {\n    geo_restriction {\n      restriction_type = \"whitelist\"\n      locations        = [\"US\", \"CA\", \"GB\", \"DE\"]\n    }\n  }\n\n  viewer_certificate {\n    cloudfront_default_certificate = true\n  }\n\n  # ... other configuration ...\n}"
            },
            {
                "name": "With V2 logging to S3",
                "code_block": "resource \"aws_cloudfront_distribution\" \"example\" {\n  # other config...\n}\n\nresource \"aws_cloudwatch_log_delivery_source\" \"example\" {\n  region = \"us-east-1\"\n\n  name         = \"example\"\n  log_type     = \"ACCESS_LOGS\"\n  resource_arn = aws_cloudfront_distribution.example.arn\n}\n\nresource \"aws_s3_bucket\" \"example\" {\n  bucket        = \"testbucket\"\n  force_destroy = true\n}\n\nresource \"aws_cloudwatch_log_delivery_destination\" \"example\" {\n  region = \"us-east-1\"\n\n  name          = \"s3-destination\"\n  output_format = \"parquet\"\n\n  delivery_destination_configuration {\n    destination_resource_arn = \"${aws_s3_bucket.example.arn}/prefix\"\n  }\n}\n\nresource \"aws_cloudwatch_log_delivery\" \"example\" {\n  region = \"us-east-1\"\n\n  delivery_source_name     = aws_cloudwatch_log_delivery_source.example.name\n  delivery_destination_arn = aws_cloudwatch_log_delivery_destination.example.arn\n\n  s3_delivery_configuration {\n    suffix_path = \"/123456678910/{DistributionId}/{yyyy}/{MM}/{dd}/{HH}\"\n  }\n}"
            },
            {
                "name": "With V2 logging to Data Firehose",
                "code_block": "resource \"aws_cloudfront_distribution\" \"example\" {\n  # other config\n}\n\nresource \"aws_kinesis_firehose_delivery_stream\" \"cloudfront_logs\" {\n  region = \"us-east-1\"\n  # The tag named \"LogDeliveryEnabled\" must be set to \"true\" to allow the service-linked role \"AWSServiceRoleForLogDelivery\"\n  # to perform permitted actions on your behalf.\n  # See: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AWS-logs-and-resource-policy.html#AWS-logs-infrastructure-Firehose\n  tags = {\n    LogDeliveryEnabled = \"true\"\n  }\n\n  # other config\n}\n\nresource \"aws_cloudwatch_log_delivery_source\" \"example\" {\n  region = \"us-east-1\"\n\n  name         = \"cloudfront-logs-source\"\n  log_type     = \"ACCESS_LOGS\"\n  resource_arn = aws_cloudfront_distribution.example.arn\n}\n\nresource \"aws_cloudwatch_log_delivery_destination\" \"example\" {\n  region = \"us-east-1\"\n\n  name          = \"firehose-destination\"\n  output_format = \"json\"\n  delivery_destination_configuration {\n    destination_resource_arn = aws_kinesis_firehose_delivery_stream.cloudfront_logs.arn\n  }\n}\nresource \"aws_cloudwatch_log_delivery\" \"example\" {\n  region = \"us-east-1\"\n\n  delivery_source_name     = aws_cloudwatch_log_delivery_source.example.name\n  delivery_destination_arn = aws_cloudwatch_log_delivery_destination.example.arn\n}"
            }
        ],
        fields: [
            { name: 'enabled', label: 'Enabled', type: 'boolean', required: true, defaultValue: true },
            { name: 'origin', label: 'Origin', type: 'string', required: true, description: 'JSON list of origins' },
            { name: 'default_cache_behavior', label: 'Default Cache Behavior', type: 'string', required: true, description: 'JSON object' }
        ]
    },
    'aws-cloudfront-origin-access-identity': {
        type: 'aws-cloudfront-origin-access-identity',
        label: 'Origin Access Identity',
        category: 'Cloudfront',
        service: 'Cloudfront',
        icon: 'aws-cloudfront',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/cloudfront_origin_access_identity',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_cloudfront_origin_access_identity\" \"example\" {\n  comment = \"Some comment\"\n}"
            }
        ],
        fields: [
            { name: 'comment', label: 'Comment', type: 'string', required: false }
        ]
    },
    'aws-cloudfront-cache-policy': {
        type: 'aws-cloudfront-cache-policy',
        label: 'Cache Policy',
        category: 'Cloudfront',
        service: 'Cloudfront',
        icon: 'aws-cloudfront',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/cloudfront_cache_policy',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_cloudfront_cache_policy\" \"example\" {\n  name        = \"example-policy\"\n  comment     = \"test comment\"\n  default_ttl = 50\n  max_ttl     = 100\n  min_ttl     = 1\n  parameters_in_cache_key_and_forwarded_to_origin {\n    cookies_config {\n      cookie_behavior = \"whitelist\"\n      cookies {\n        items = [\"example\"]\n      }\n    }\n    headers_config {\n      header_behavior = \"whitelist\"\n      headers {\n        items = [\"example\"]\n      }\n    }\n    query_strings_config {\n      query_string_behavior = \"whitelist\"\n      query_strings {\n        items = [\"example\"]\n      }\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Unique name used to identify the cache policy.' },
            { name: 'parameters_in_cache_key_and_forwarded_to_origin', label: 'Parameters', type: 'string', required: true, description: 'JSON object' }
        ]
    },

    // ELB Classic
    'aws-elb': {
        type: 'aws-elb',
        label: 'Classic Load Balancer',
        category: 'Elb',
        service: 'Elb',
        icon: 'aws-elb', // Using same icon as ALB for now
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/elb',
        examples: [
            {
                "name": "Example 1",
                "code_block": "# Create a new load balancer\nresource \"aws_elb\" \"bar\" {\n  name               = \"foobar-terraform-elb\"\n  availability_zones = [\"us-west-2a\", \"us-west-2b\", \"us-west-2c\"]\n\n  access_logs {\n    bucket        = \"foo\"\n    bucket_prefix = \"bar\"\n    interval      = 60\n  }\n\n  listener {\n    instance_port     = 8000\n    instance_protocol = \"http\"\n    lb_port           = 80\n    lb_protocol       = \"http\"\n  }\n\n  listener {\n    instance_port      = 8000\n    instance_protocol  = \"http\"\n    lb_port            = 443\n    lb_protocol        = \"https\"\n    ssl_certificate_id = \"arn:aws:iam::123456789012:server-certificate/certName\"\n  }\n\n  health_check {\n    healthy_threshold   = 2\n    unhealthy_threshold = 2\n    timeout             = 3\n    target              = \"HTTP:8000/\"\n    interval            = 30\n  }\n\n  instances                   = [aws_instance.foo.id]\n  cross_zone_load_balancing   = true\n  idle_timeout                = 400\n  connection_draining         = true\n  connection_draining_timeout = 400\n\n  tags = {\n    Name = \"foobar-terraform-elb\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The name of the ELB. By default generated by Terraform.' },
            { name: 'availability_zones', label: 'Availability Zones', type: 'string', required: false, description: 'List of AZs' },
            { name: 'subnets', label: 'Subnets', type: 'string', required: false, description: 'List of subnet IDs' },
            { name: 'security_groups', label: 'Security Groups', type: 'string', required: false, description: 'List of SG IDs' },
            { name: 'listener', label: 'Listener', type: 'string', required: true, description: 'JSON list of listeners' }
        ]
    },
    'aws-elb-attachment': {
        type: 'aws-elb-attachment',
        label: 'Classic ELB Attachment',
        category: 'Elb',
        service: 'Elb',
        icon: 'aws-elb',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/elb_attachment',
        examples: [
            {
                "name": "Example 1",
                "code_block": "# Create a new load balancer attachment\nresource \"aws_elb_attachment\" \"baz\" {\n  elb      = aws_elb.bar.id\n  instance = aws_instance.foo.id\n}"
            }
        ],
        fields: [
            { name: 'elb', label: 'ELB ID', type: 'string', required: true, description: 'The name of the ELB.' },
            { name: 'instance', label: 'Instance ID', type: 'string', required: true, description: 'Instance ID to place in the ELB pool.' }
        ]
    },
    'aws-app-cookie-stickiness-policy': {
        type: 'aws-app-cookie-stickiness-policy',
        label: 'App Cookie Stickiness',
        category: 'App',
        service: 'App',
        icon: 'aws-elb',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/app_cookie_stickiness_policy',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_elb\" \"lb\" {\n  name               = \"test-lb\"\n  availability_zones = [\"us-east-1a\"]\n\n  listener {\n    instance_port     = 8000\n    instance_protocol = \"http\"\n    lb_port           = 80\n    lb_protocol       = \"http\"\n  }\n}\n\nresource \"aws_app_cookie_stickiness_policy\" \"foo\" {\n  name          = \"foo_policy\"\n  load_balancer = aws_elb.lb.name\n  lb_port       = 80\n  cookie_name   = \"MyAppCookie\"\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the stickiness policy.' },
            { name: 'load_balancer', label: 'Load Balancer', type: 'string', required: true, description: 'Name of load balancer to which the policy should be attached.' },
            { name: 'lb_port', label: 'LB Port', type: 'number', required: true, description: 'Load balancer port to which the policy should be applied. This must be an active listener on the load balancer.' },
            { name: 'cookie_name', label: 'Cookie Name', type: 'string', required: true, description: 'Application cookie whose lifetime the ELB\'s cookie should follow.' }
        ]
    },
    'aws-lb-cookie-stickiness-policy': {
        type: 'aws-lb-cookie-stickiness-policy',
        label: 'LB Cookie Stickiness',
        category: 'Lb',
        service: 'Lb',
        icon: 'aws-elb',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/lb_cookie_stickiness_policy',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_elb\" \"lb\" {\n  name               = \"test-lb\"\n  availability_zones = [\"us-east-1a\"]\n\n  listener {\n    instance_port     = 8000\n    instance_protocol = \"http\"\n    lb_port           = 80\n    lb_protocol       = \"http\"\n  }\n}\n\nresource \"aws_lb_cookie_stickiness_policy\" \"foo\" {\n  name                     = \"foo-policy\"\n  load_balancer            = aws_elb.lb.id\n  lb_port                  = 80\n  cookie_expiration_period = 600\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The name of the stickiness policy.' },
            { name: 'load_balancer', label: 'Load Balancer', type: 'string', required: true, description: 'The load balancer to which the policy should be attached.' },
            { name: 'lb_port', label: 'LB Port', type: 'number', required: true, description: 'The load balancer port to which the policy should be applied. This must be an active listener on the load balancer.' },
            { name: 'cookie_expiration_period', label: 'Expiration Period', type: 'number', required: false, description: 'The time period after which the session cookie should be considered stale, expressed in seconds.' }
        ]
    },
    'aws-lb-ssl-negotiation-policy': {
        type: 'aws-lb-ssl-negotiation-policy',
        label: 'SSL Negotiation Policy',
        category: 'Lb',
        service: 'Lb',
        icon: 'aws-elb',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/lb_ssl_negotiation_policy',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_elb\" \"lb\" {\n  name               = \"test-lb\"\n  availability_zones = [\"us-east-1a\"]\n\n  listener {\n    instance_port      = 8000\n    instance_protocol  = \"https\"\n    lb_port            = 443\n    lb_protocol        = \"https\"\n    ssl_certificate_id = \"arn:aws:iam::123456789012:server-certificate/certName\"\n  }\n}\n\nresource \"aws_lb_ssl_negotiation_policy\" \"foo\" {\n  name          = \"foo-policy\"\n  load_balancer = aws_elb.lb.id\n  lb_port       = 443\n\n  attribute {\n    name  = \"Protocol-TLSv1\"\n    value = \"false\"\n  }\n\n  attribute {\n    name  = \"Protocol-TLSv1.1\"\n    value = \"false\"\n  }\n\n  attribute {\n    name  = \"Protocol-TLSv1.2\"\n    value = \"true\"\n  }\n\n  attribute {\n    name  = \"Server-Defined-Cipher-Order\"\n    value = \"true\"\n  }\n\n  attribute {\n    name  = \"ECDHE-RSA-AES128-GCM-SHA256\"\n    value = \"true\"\n  }\n\n  attribute {\n    name  = \"AES128-GCM-SHA256\"\n    value = \"true\"\n  }\n\n  attribute {\n    name  = \"EDH-RSA-DES-CBC3-SHA\"\n    value = \"false\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The name of the SSL negotiation policy.' },
            { name: 'load_balancer', label: 'Load Balancer', type: 'string', required: true, description: 'The load balancer to which the policy should be attached.' },
            { name: 'lb_port', label: 'LB Port', type: 'number', required: true, description: 'The load balancer port to which the policy should be applied. This must be an active listener on the load balancer.' }
        ]
    },
    'aws-load-balancer-backend-server-policy': {
        type: 'aws-load-balancer-backend-server-policy',
        label: 'Backend Server Policy',
        category: 'Load',
        service: 'Load',
        icon: 'aws-elb',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/load_balancer_backend_server_policy',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_elb\" \"wu-tang\" {\n  name               = \"wu-tang\"\n  availability_zones = [\"us-east-1a\"]\n\n  listener {\n    instance_port      = 443\n    instance_protocol  = \"http\"\n    lb_port            = 443\n    lb_protocol        = \"https\"\n    ssl_certificate_id = \"arn:aws:iam::000000000000:server-certificate/wu-tang.net\"\n  }\n\n  tags = {\n    Name = \"wu-tang\"\n  }\n}\n\nresource \"aws_load_balancer_policy\" \"wu-tang-ca-pubkey-policy\" {\n  load_balancer_name = aws_elb.wu-tang.name\n  policy_name        = \"wu-tang-ca-pubkey-policy\"\n  policy_type_name   = \"PublicKeyPolicyType\"\n\n  # The public key of a CA certificate file can be extracted with:\n  # $ cat wu-tang-ca.pem | openssl x509 -pubkey -noout | grep -v '\\-\\-\\-\\-' | tr -d '\\n' > wu-tang-pubkey\n  policy_attribute {\n    name  = \"PublicKey\"\n    value = file(\"wu-tang-pubkey\")\n  }\n}\n\nresource \"aws_load_balancer_policy\" \"wu-tang-root-ca-backend-auth-policy\" {\n  load_balancer_name = aws_elb.wu-tang.name\n  policy_name        = \"wu-tang-root-ca-backend-auth-policy\"\n  policy_type_name   = \"BackendServerAuthenticationPolicyType\"\n\n  policy_attribute {\n    name  = \"PublicKeyPolicyName\"\n    value = aws_load_balancer_policy.wu-tang-root-ca-pubkey-policy.policy_name\n  }\n}\n\nresource \"aws_load_balancer_backend_server_policy\" \"wu-tang-backend-auth-policies-443\" {\n  load_balancer_name = aws_elb.wu-tang.name\n  instance_port      = 443\n\n  policy_names = [\n    aws_load_balancer_policy.wu-tang-root-ca-backend-auth-policy.policy_name,\n  ]\n}"
            }
        ],
        fields: [
            { name: 'load_balancer_name', label: 'Load Balancer', type: 'string', required: true, description: 'The load balancer to attach the policy to.' },
            { name: 'instance_port', label: 'Instance Port', type: 'number', required: true, description: 'The instance port to apply the policy to.' },
            { name: 'policy_names', label: 'Policy Names', type: 'string', required: false, description: 'List of policy names' }
        ]
    },
    'aws-load-balancer-listener-policy': {
        type: 'aws-load-balancer-listener-policy',
        label: 'Listener Policy',
        category: 'Load',
        service: 'Load',
        icon: 'aws-elb',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/load_balancer_listener_policy',
        examples: [
            {
                "name": "Custom Policy",
                "code_block": "resource \"aws_elb\" \"wu-tang\" {\n  name               = \"wu-tang\"\n  availability_zones = [\"us-east-1a\"]\n\n  listener {\n    instance_port      = 443\n    instance_protocol  = \"http\"\n    lb_port            = 443\n    lb_protocol        = \"https\"\n    ssl_certificate_id = \"arn:aws:iam::000000000000:server-certificate/wu-tang.net\"\n  }\n\n  tags = {\n    Name = \"wu-tang\"\n  }\n}\n\nresource \"aws_load_balancer_policy\" \"wu-tang-ssl\" {\n  load_balancer_name = aws_elb.wu-tang.name\n  policy_name        = \"wu-tang-ssl\"\n  policy_type_name   = \"SSLNegotiationPolicyType\"\n\n  policy_attribute {\n    name  = \"ECDHE-ECDSA-AES128-GCM-SHA256\"\n    value = \"true\"\n  }\n\n  policy_attribute {\n    name  = \"Protocol-TLSv1.2\"\n    value = \"true\"\n  }\n}\n\nresource \"aws_load_balancer_listener_policy\" \"wu-tang-listener-policies-443\" {\n  load_balancer_name = aws_elb.wu-tang.name\n  load_balancer_port = 443\n\n  policy_names = [\n    aws_load_balancer_policy.wu-tang-ssl.policy_name,\n  ]\n}"
            },
            {
                "name": "AWS Predefined Security Policy",
                "code_block": "resource \"aws_elb\" \"wu-tang\" {\n  name               = \"wu-tang\"\n  availability_zones = [\"us-east-1a\"]\n\n  listener {\n    instance_port      = 443\n    instance_protocol  = \"http\"\n    lb_port            = 443\n    lb_protocol        = \"https\"\n    ssl_certificate_id = \"arn:aws:iam::000000000000:server-certificate/wu-tang.net\"\n  }\n\n  tags = {\n    Name = \"wu-tang\"\n  }\n}\n\nresource \"aws_load_balancer_policy\" \"wu-tang-ssl-tls-1-1\" {\n  load_balancer_name = aws_elb.wu-tang.name\n  policy_name        = \"wu-tang-ssl\"\n  policy_type_name   = \"SSLNegotiationPolicyType\"\n\n  policy_attribute {\n    name  = \"Reference-Security-Policy\"\n    value = \"ELBSecurityPolicy-TLS-1-1-2017-01\"\n  }\n}\n\nresource \"aws_load_balancer_listener_policy\" \"wu-tang-listener-policies-443\" {\n  load_balancer_name = aws_elb.wu-tang.name\n  load_balancer_port = 443\n\n  policy_names = [\n    aws_load_balancer_policy.wu-tang-ssl-tls-1-1.policy_name,\n  ]\n}"
            }
        ],
        fields: [
            { name: 'load_balancer_name', label: 'Load Balancer', type: 'string', required: true, description: 'The load balancer to attach the policy to.' },
            { name: 'load_balancer_port', label: 'LB Port', type: 'number', required: true, description: 'The load balancer listener port to apply the policy to.' },
            { name: 'policy_names', label: 'Policy Names', type: 'string', required: false, description: 'List of policy names' }
        ]
    },
    'aws-load-balancer-policy': {
        type: 'aws-load-balancer-policy',
        label: 'Load Balancer Policy',
        category: 'Load',
        service: 'Load',
        icon: 'aws-elb',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/load_balancer_policy',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_elb\" \"wu-tang\" {\n  name               = \"wu-tang\"\n  availability_zones = [\"us-east-1a\"]\n\n  listener {\n    instance_port      = 443\n    instance_protocol  = \"http\"\n    lb_port            = 443\n    lb_protocol        = \"https\"\n    ssl_certificate_id = \"arn:aws:iam::000000000000:server-certificate/wu-tang.net\"\n  }\n\n  tags = {\n    Name = \"wu-tang\"\n  }\n}\n\nresource \"aws_load_balancer_policy\" \"wu-tang-ca-pubkey-policy\" {\n  load_balancer_name = aws_elb.wu-tang.name\n  policy_name        = \"wu-tang-ca-pubkey-policy\"\n  policy_type_name   = \"PublicKeyPolicyType\"\n\n  # The public key of a CA certificate file can be extracted with:\n  # $ cat wu-tang-ca.pem | openssl x509 -pubkey -noout | grep -v '\\-\\-\\-\\-' | tr -d '\\n' > wu-tang-pubkey\n  policy_attribute {\n    name  = \"PublicKey\"\n    value = file(\"wu-tang-pubkey\")\n  }\n}\n\nresource \"aws_load_balancer_policy\" \"wu-tang-root-ca-backend-auth-policy\" {\n  load_balancer_name = aws_elb.wu-tang.name\n  policy_name        = \"wu-tang-root-ca-backend-auth-policy\"\n  policy_type_name   = \"BackendServerAuthenticationPolicyType\"\n\n  policy_attribute {\n    name  = \"PublicKeyPolicyName\"\n    value = aws_load_balancer_policy.wu-tang-root-ca-pubkey-policy.policy_name\n  }\n}\n\nresource \"aws_load_balancer_policy\" \"wu-tang-ssl\" {\n  load_balancer_name = aws_elb.wu-tang.name\n  policy_name        = \"wu-tang-ssl\"\n  policy_type_name   = \"SSLNegotiationPolicyType\"\n\n  policy_attribute {\n    name  = \"ECDHE-ECDSA-AES128-GCM-SHA256\"\n    value = \"true\"\n  }\n\n  policy_attribute {\n    name  = \"Protocol-TLSv1.2\"\n    value = \"true\"\n  }\n}\n\nresource \"aws_load_balancer_policy\" \"wu-tang-ssl-tls-1-1\" {\n  load_balancer_name = aws_elb.wu-tang.name\n  policy_name        = \"wu-tang-ssl\"\n  policy_type_name   = \"SSLNegotiationPolicyType\"\n\n  policy_attribute {\n    name  = \"Reference-Security-Policy\"\n    value = \"ELBSecurityPolicy-TLS-1-1-2017-01\"\n  }\n}\n\nresource \"aws_load_balancer_backend_server_policy\" \"wu-tang-backend-auth-policies-443\" {\n  load_balancer_name = aws_elb.wu-tang.name\n  instance_port      = 443\n\n  policy_names = [\n    aws_load_balancer_policy.wu-tang-root-ca-backend-auth-policy.policy_name,\n  ]\n}\n\nresource \"aws_load_balancer_listener_policy\" \"wu-tang-listener-policies-443\" {\n  load_balancer_name = aws_elb.wu-tang.name\n  load_balancer_port = 443\n\n  policy_names = [\n    aws_load_balancer_policy.wu-tang-ssl.policy_name,\n  ]\n}"
            }
        ],
        fields: [
            { name: 'load_balancer_name', label: 'Load Balancer', type: 'string', required: true, description: 'The load balancer on which the policy is defined.' },
            { name: 'policy_name', label: 'Policy Name', type: 'string', required: true, description: 'The name of the load balancer policy.' },
            { name: 'policy_type_name', label: 'Policy Type', type: 'string', required: true, description: 'The policy type.' }
        ]
    },
    'aws-proxy-protocol-policy': {
        type: 'aws-proxy-protocol-policy',
        label: 'Proxy Protocol Policy',
        category: 'Proxy',
        service: 'Proxy',
        icon: 'aws-elb',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/proxy_protocol_policy',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_elb\" \"lb\" {\n  name               = \"test-lb\"\n  availability_zones = [\"us-east-1a\"]\n\n  listener {\n    instance_port     = 25\n    instance_protocol = \"tcp\"\n    lb_port           = 25\n    lb_protocol       = \"tcp\"\n  }\n\n  listener {\n    instance_port     = 587\n    instance_protocol = \"tcp\"\n    lb_port           = 587\n    lb_protocol       = \"tcp\"\n  }\n}\n\nresource \"aws_proxy_protocol_policy\" \"smtp\" {\n  load_balancer  = aws_elb.lb.name\n  instance_ports = [\"25\", \"587\"]\n}"
            }
        ],
        fields: [
            { name: 'load_balancer', label: 'Load Balancer', type: 'string', required: true, description: 'The load balancer to which the policy should be attached.' },
            { name: 'instance_ports', label: 'Instance Ports', type: 'string', required: true, description: 'List of instance ports' }
        ]
    },

    // Compute
    'aws-ec2': {
        type: 'aws-ec2',
        label: 'EC2 Instance',
        category: 'Instance',
        service: 'Instance',
        icon: 'aws-ec2',
        color: '#ea580c',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/instance',
        examples: [
            {
                "name": "Basic example using AMI lookup",
                "code_block": "data \"aws_ami\" \"ubuntu\" {\n  most_recent = true\n\n  filter {\n    name   = \"name\"\n    values = [\"ubuntu/images/hvm-ssd/ubuntu-jammy-22.04-amd64-server-*\"]\n  }\n\n  filter {\n    name   = \"virtualization-type\"\n    values = [\"hvm\"]\n  }\n\n  owners = [\"099720109477\"] # Canonical\n}\n\nresource \"aws_instance\" \"example\" {\n  ami           = data.aws_ami.ubuntu.id\n  instance_type = \"t3.micro\"\n\n  tags = {\n    Name = \"HelloWorld\"\n  }\n}"
            },
            {
                "name": "Basic example using AMI lookup",
                "code_block": "resource \"aws_instance\" \"example\" {\n  ami           = \"resolve:ssm:/aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-x86_64\"\n  instance_type = \"t3.micro\"\n\n  tags = {\n    Name = \"HelloWorld\"\n  }\n}"
            },
            {
                "name": "Spot instance example",
                "code_block": "data \"aws_ami\" \"example\" {\n  most_recent = true\n  owners      = [\"amazon\"]\n  filter {\n    name   = \"architecture\"\n    values = [\"arm64\"]\n  }\n  filter {\n    name   = \"name\"\n    values = [\"al2023-ami-2023*\"]\n  }\n}\n\nresource \"aws_instance\" \"example\" {\n  ami = data.aws_ami.example.id\n  instance_market_options {\n    market_type = \"spot\"\n    spot_options {\n      max_price = 0.0031\n    }\n  }\n  instance_type = \"t4g.nano\"\n  tags = {\n    Name = \"test-spot\"\n  }\n}"
            },
            {
                "name": "Network and credit specification example",
                "code_block": "resource \"aws_vpc\" \"my_vpc\" {\n  cidr_block = \"172.16.0.0/16\"\n\n  tags = {\n    Name = \"tf-example\"\n  }\n}\n\nresource \"aws_subnet\" \"my_subnet\" {\n  vpc_id            = aws_vpc.my_vpc.id\n  cidr_block        = \"172.16.10.0/24\"\n  availability_zone = \"us-west-2a\"\n\n  tags = {\n    Name = \"tf-example\"\n  }\n}\n\nresource \"aws_network_interface\" \"example\" {\n  subnet_id   = aws_subnet.my_subnet.id\n  private_ips = [\"172.16.10.100\"]\n\n  tags = {\n    Name = \"primary_network_interface\"\n  }\n}\n\nresource \"aws_instance\" \"example\" {\n  ami           = \"ami-005e54dee72cc1d00\" # us-west-2\n  instance_type = \"t2.micro\"\n\n  primary_network_interface {\n    network_interface_id = aws_network_interface.example.id\n  }\n\n  credit_specification {\n    cpu_credits = \"unlimited\"\n  }\n}"
            },
            {
                "name": "CPU options example",
                "code_block": "resource \"aws_vpc\" \"example\" {\n  cidr_block = \"172.16.0.0/16\"\n\n  tags = {\n    Name = \"tf-example\"\n  }\n}\n\nresource \"aws_subnet\" \"example\" {\n  vpc_id            = aws_vpc.example.id\n  cidr_block        = \"172.16.10.0/24\"\n  availability_zone = \"us-east-2a\"\n\n  tags = {\n    Name = \"tf-example\"\n  }\n}\n\ndata \"aws_ami\" \"amzn-linux-2023-ami\" {\n  most_recent = true\n  owners      = [\"amazon\"]\n\n  filter {\n    name   = \"name\"\n    values = [\"al2023-ami-2023.*-x86_64\"]\n  }\n}\n\nresource \"aws_instance\" \"example\" {\n  ami           = data.aws_ami.amzn-linux-2023-ami.id\n  instance_type = \"c6a.2xlarge\"\n  subnet_id     = aws_subnet.example.id\n\n  cpu_options {\n    core_count       = 2\n    threads_per_core = 2\n  }\n\n  tags = {\n    Name = \"tf-example\"\n  }\n}"
            },
            {
                "name": "Host resource group or License Manager registered AMI example",
                "code_block": "resource \"aws_instance\" \"this\" {\n  ami                     = \"ami-0dcc1e21636832c5d\"\n  instance_type           = \"m5.large\"\n  host_resource_group_arn = \"arn:aws:resource-groups:us-west-2:123456789012:group/win-testhost\"\n  tenancy                 = \"host\"\n}"
            }
        ],
        fields: [
            { name: 'ami', label: 'AMI ID', type: 'string', required: true, description: 'Amazon Machine Image ID', defaultValue: 'ami-0c614dee691cbbf37' },
            { name: 'instance_type', label: 'Instance Type', type: 'select', required: true, options: ['t2.micro', 't2.small', 't2.medium', 't3.micro', 't3.small', 't3.medium', 'm5.large', 'm5.xlarge'], defaultValue: 't2.micro', description: 'Instance type to use for the instance. Required unless `launch_template` is specified and the Launch Template specifies an instance type. If an instance type is specified in the Launch Template, setting `instance_type` will override the instance type specified in the Launch Template. Updates to this field will trigger a stop/start of the EC2 instance.' },
            { name: 'key_name', label: 'Key Pair Name', type: 'string', required: false, description: 'Key name of the Key Pair to use for the instance; which can be managed using [the `aws_key_pair` resource](key_pair.html).' },
            { name: 'subnet_id', label: 'Subnet ID', type: 'string', required: false, description: 'VPC Subnet ID to launch in.' },
            { name: 'vpc_security_group_ids', label: 'Security Groups', type: 'string', required: false, description: 'List of Security Group IDs' },
            { name: 'associate_public_ip_address', label: 'Public IP', type: 'boolean', required: false, defaultValue: false, description: 'Whether to associate a public IP address with an instance in a VPC.' },
            { name: 'iam_instance_profile', label: 'IAM Instance Profile', type: 'string', required: false, description: 'IAM Profile ARN or Name' },
            { name: 'monitoring', label: 'Detailed Monitoring', type: 'boolean', required: false, defaultValue: false, description: 'If true, the launched EC2 instance will have detailed monitoring enabled. (Available since v0.6.0)' },
            { name: 'user_data', label: 'User Data (Script)', type: 'string', required: false, description: 'Startup shell script' },
            { name: 'ebs_optimized', label: 'EBS Optimized', type: 'boolean', required: false, defaultValue: false, description: 'If true, the launched EC2 instance will be EBS-optimized. Note that if this is not set on an instance type that is optimized by default then this will show as disabled but if the instance type is optimized by default then there is no need to set this and there is no effect to disabling it. See the [EBS Optimized section](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSOptimized.html) of the AWS User Guide for more information.' },
            { name: 'tags', label: 'Tags', type: 'string', required: false, description: 'JSON object of tags' }
        ]
    },
    'aws-lambda': {
        type: 'aws-lambda',
        label: 'Lambda Function',
        category: 'Lambda',
        service: 'Lambda',
        icon: 'aws-lambda',
        color: '#ea580c',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/lambda_function',
        examples: [
            {
                "name": "Basic Function with Node.js",
                "code_block": "# IAM role for Lambda execution\ndata \"aws_iam_policy_document\" \"assume_role\" {\n  statement {\n    effect = \"Allow\"\n\n    principals {\n      type        = \"Service\"\n      identifiers = [\"lambda.amazonaws.com\"]\n    }\n\n    actions = [\"sts:AssumeRole\"]\n  }\n}\n\nresource \"aws_iam_role\" \"example\" {\n  name               = \"lambda_execution_role\"\n  assume_role_policy = data.aws_iam_policy_document.assume_role.json\n}\n\n# Package the Lambda function code\ndata \"archive_file\" \"example\" {\n  type        = \"zip\"\n  source_file = \"${path.module}/lambda/index.js\"\n  output_path = \"${path.module}/lambda/function.zip\"\n}\n\n# Lambda function\nresource \"aws_lambda_function\" \"example\" {\n  filename      = data.archive_file.example.output_path\n  function_name = \"example_lambda_function\"\n  role          = aws_iam_role.example.arn\n  handler       = \"index.handler\"\n  code_sha256   = data.archive_file.example.output_base64sha256\n\n  runtime = \"nodejs20.x\"\n\n  environment {\n    variables = {\n      ENVIRONMENT = \"production\"\n      LOG_LEVEL   = \"info\"\n    }\n  }\n\n  tags = {\n    Environment = \"production\"\n    Application = \"example\"\n  }\n}"
            },
            {
                "name": "Container Image Function",
                "code_block": "resource \"aws_lambda_function\" \"example\" {\n  function_name = \"example_container_function\"\n  role          = aws_iam_role.example.arn\n  package_type  = \"Image\"\n  image_uri     = \"${aws_ecr_repository.example.repository_url}:latest\"\n\n  image_config {\n    entry_point = [\"/lambda-entrypoint.sh\"]\n    command     = [\"app.handler\"]\n  }\n\n  memory_size = 512\n  timeout     = 30\n\n  architectures = [\"arm64\"] # Graviton support for better price/performance\n}"
            },
            {
                "name": "Function with Lambda Layers",
                "code_block": "# Common dependencies layer\nresource \"aws_lambda_layer_version\" \"example\" {\n  filename            = \"layer.zip\"\n  layer_name          = \"example_dependencies_layer\"\n  description         = \"Common dependencies for Lambda functions\"\n  compatible_runtimes = [\"nodejs20.x\", \"python3.12\"]\n\n  compatible_architectures = [\"x86_64\", \"arm64\"]\n}\n\n# Function using the layer\nresource \"aws_lambda_function\" \"example\" {\n  filename      = \"function.zip\"\n  function_name = \"example_layered_function\"\n  role          = aws_iam_role.example.arn\n  handler       = \"index.handler\"\n  runtime       = \"nodejs20.x\"\n\n  layers = [aws_lambda_layer_version.example.arn]\n\n  tracing_config {\n    mode = \"Active\" # Enable X-Ray tracing\n  }\n}"
            },
            {
                "name": "VPC Function with Enhanced Networking",
                "code_block": "resource \"aws_lambda_function\" \"example\" {\n  filename      = \"function.zip\"\n  function_name = \"example_vpc_function\"\n  role          = aws_iam_role.example.arn\n  handler       = \"app.handler\"\n  runtime       = \"python3.12\"\n  memory_size   = 1024\n  timeout       = 30\n\n  vpc_config {\n    subnet_ids                  = [aws_subnet.example_private1.id, aws_subnet.example_private2.id]\n    security_group_ids          = [aws_security_group.example_lambda.id]\n    ipv6_allowed_for_dual_stack = true # Enable IPv6 support\n  }\n\n  # Increase /tmp storage to 5GB\n  ephemeral_storage {\n    size = 5120\n  }\n\n  # Enable SnapStart for faster cold starts\n  snap_start {\n    apply_on = \"PublishedVersions\"\n  }\n}"
            },
            {
                "name": "Function with EFS Integration",
                "code_block": "# EFS file system for Lambda\nresource \"aws_efs_file_system\" \"example\" {\n  encrypted = true\n\n  tags = {\n    Name = \"lambda-efs\"\n  }\n}\n\n# Example subnet IDs (replace with your actual subnet IDs)\nvariable \"subnet_ids\" {\n  description = \"List of subnet IDs for EFS mount targets\"\n  type        = list(string)\n  default     = [\"subnet-12345678\", \"subnet-87654321\"]\n}\n\n# Mount target in each subnet\nresource \"aws_efs_mount_target\" \"example\" {\n  count = length(var.subnet_ids)\n\n  file_system_id  = aws_efs_file_system.example.id\n  subnet_id       = var.subnet_ids[count.index]\n  security_groups = [aws_security_group.efs.id]\n}\n\n# Access point for Lambda\nresource \"aws_efs_access_point\" \"example\" {\n  file_system_id = aws_efs_file_system.example.id\n\n  root_directory {\n    path = \"/lambda\"\n    creation_info {\n      owner_gid   = 1000\n      owner_uid   = 1000\n      permissions = \"755\"\n    }\n  }\n\n  posix_user {\n    gid = 1000\n    uid = 1000\n  }\n}\n\n# Lambda function with EFS\nresource \"aws_lambda_function\" \"example\" {\n  filename      = \"function.zip\"\n  function_name = \"example_efs_function\"\n  role          = aws_iam_role.example.arn\n  handler       = \"index.handler\"\n  runtime       = \"nodejs20.x\"\n\n  vpc_config {\n    subnet_ids         = var.subnet_ids\n    security_group_ids = [aws_security_group.lambda.id]\n  }\n\n  file_system_config {\n    arn              = aws_efs_access_point.example.arn\n    local_mount_path = \"/mnt/data\"\n  }\n\n  # Ensure EFS is ready before Lambda creation\n  depends_on = [aws_efs_mount_target.example]\n}"
            },
            {
                "name": "Function with Advanced Logging",
                "code_block": "resource \"aws_cloudwatch_log_group\" \"example\" {\n  name              = \"/aws/lambda/example_function\"\n  retention_in_days = 14\n\n  tags = {\n    Environment = \"production\"\n    Application = \"example\"\n  }\n}\n\nresource \"aws_lambda_function\" \"example\" {\n  filename      = \"function.zip\"\n  function_name = \"example_function\"\n  role          = aws_iam_role.example.arn\n  handler       = \"index.handler\"\n  runtime       = \"nodejs20.x\"\n\n  # Advanced logging configuration\n  logging_config {\n    log_format            = \"JSON\"\n    application_log_level = \"INFO\"\n    system_log_level      = \"WARN\"\n  }\n\n  # Ensure log group exists before function\n  depends_on = [aws_cloudwatch_log_group.example]\n}"
            },
            {
                "name": "Function with logging to S3 or Data Firehose",
                "code_block": "locals {\n  lambda_function_name = \"lambda-log-export-example\"\n}\n\nresource \"aws_s3_bucket\" \"lambda_log_export\" {\n  bucket = \"${local.lambda_function_name}-bucket\"\n}\n\nresource \"aws_cloudwatch_log_group\" \"export\" {\n  name            = \"/aws/lambda/${local.lambda_function_name}\"\n  log_group_class = \"DELIVERY\"\n}\n\ndata \"aws_iam_policy_document\" \"logs_assume_role\" {\n  statement {\n    actions = [\"sts:AssumeRole\"]\n    effect  = \"Allow\"\n    principals {\n      type        = \"Service\"\n      identifiers = [\"logs.amazonaws.com\"]\n    }\n  }\n}\n\nresource \"aws_iam_role\" \"logs_log_export\" {\n  name               = \"${local.lambda_function_name}-lambda-log-export-role\"\n  assume_role_policy = data.aws_iam_policy_document.logs_assume_role.json\n}\n\ndata \"aws_iam_policy_document\" \"lambda_log_export\" {\n  statement {\n    actions = [\n      \"s3:PutObject\",\n    ]\n    effect = \"Allow\"\n    resources = [\n      \"${aws_s3_bucket.lambda_log_export.arn}/*\"\n    ]\n  }\n}\n\nresource \"aws_iam_role_policy\" \"lambda_log_export\" {\n  policy = data.aws_iam_policy_document.lambda_log_export.json\n  role   = aws_iam_role.logs_log_export.name\n}\n\nresource \"aws_cloudwatch_log_subscription_filter\" \"lambda_log_export\" {\n  name            = \"${local.lambda_function_name}-filter\"\n  log_group_name  = aws_cloudwatch_log_group.export.name\n  filter_pattern  = \"\"\n  destination_arn = aws_s3_bucket.lambda_log_export.arn\n  role_arn        = aws_iam_role.logs_log_export.arn\n}\n\nresource \"aws_lambda_function\" \"log_export\" {\n  function_name = local.lambda_function_name\n  handler       = \"index.lambda_handler\"\n  runtime       = \"python3.13\"\n  role          = aws_iam_role.example.arn\n  filename      = \"function.zip\"\n  logging_config {\n    log_format = \"Text\"\n    log_group  = aws_cloudwatch_log_group.export.name\n  }\n  depends_on = [\n    aws_cloudwatch_log_group.export\n  ]\n}"
            },
            {
                "name": "Function with Error Handling",
                "code_block": "# Main Lambda function\nresource \"aws_lambda_function\" \"example\" {\n  filename      = \"function.zip\"\n  function_name = \"example_function\"\n  role          = aws_iam_role.example.arn\n  handler       = \"index.handler\"\n  runtime       = \"nodejs20.x\"\n\n  dead_letter_config {\n    target_arn = aws_sqs_queue.dlq.arn\n  }\n}\n\n# Event invoke configuration for retries\nresource \"aws_lambda_function_event_invoke_config\" \"example\" {\n  function_name = aws_lambda_function.example.function_name\n\n  maximum_event_age_in_seconds = 60\n  maximum_retry_attempts       = 2\n\n  destination_config {\n    on_failure {\n      destination = aws_sqs_queue.dlq.arn\n    }\n    on_success {\n      destination = aws_sns_topic.success.arn\n    }\n  }\n}"
            },
            {
                "name": "CloudWatch Logging and Permissions",
                "code_block": "# Function name variable\nvariable \"function_name\" {\n  description = \"Name of the Lambda function\"\n  type        = string\n  default     = \"example_function\"\n}\n\n# CloudWatch Log Group with retention\nresource \"aws_cloudwatch_log_group\" \"example\" {\n  name              = \"/aws/lambda/${var.function_name}\"\n  retention_in_days = 14\n\n  tags = {\n    Environment = \"production\"\n    Function    = var.function_name\n  }\n}\n\n# Lambda execution role\nresource \"aws_iam_role\" \"example\" {\n  name = \"lambda_execution_role\"\n\n  assume_role_policy = jsonencode({\n    Version = \"2012-10-17\"\n    Statement = [\n      {\n        Action = \"sts:AssumeRole\"\n        Effect = \"Allow\"\n        Principal = {\n          Service = \"lambda.amazonaws.com\"\n        }\n      }\n    ]\n  })\n}\n\n# CloudWatch Logs policy\nresource \"aws_iam_policy\" \"lambda_logging\" {\n  name        = \"lambda_logging\"\n  path        = \"/\"\n  description = \"IAM policy for logging from Lambda\"\n\n  policy = jsonencode({\n    Version = \"2012-10-17\"\n    Statement = [\n      {\n        Effect = \"Allow\"\n        Action = [\n          \"logs:CreateLogGroup\",\n          \"logs:CreateLogStream\",\n          \"logs:PutLogEvents\"\n        ]\n        Resource = [\"arn:aws:logs:*:*:*\"]\n      }\n    ]\n  })\n}\n\n# Attach logging policy to Lambda role\nresource \"aws_iam_role_policy_attachment\" \"lambda_logs\" {\n  role       = aws_iam_role.example.name\n  policy_arn = aws_iam_policy.lambda_logging.arn\n}\n\n# Lambda function with logging\nresource \"aws_lambda_function\" \"example\" {\n  filename      = \"function.zip\"\n  function_name = var.function_name\n  role          = aws_iam_role.example.arn\n  handler       = \"index.handler\"\n  runtime       = \"nodejs20.x\"\n\n  # Advanced logging configuration\n  logging_config {\n    log_format            = \"JSON\"\n    application_log_level = \"INFO\"\n    system_log_level      = \"WARN\"\n  }\n\n  # Ensure IAM role and log group are ready\n  depends_on = [\n    aws_iam_role_policy_attachment.lambda_logs,\n    aws_cloudwatch_log_group.example\n  ]\n}"
            },
            {
                "name": "Function with Durable Configuration",
                "code_block": "resource \"aws_lambda_function\" \"example\" {\n  filename      = \"function.zip\"\n  function_name = \"example_durable_function\"\n  role          = aws_iam_role.example.arn\n  handler       = \"index.handler\"\n  runtime       = \"nodejs22.x\"\n  memory_size   = 512\n  timeout       = 30\n\n  # Durable function configuration for long-running processes\n  durable_config {\n    execution_timeout = 3600 # 1 hour maximum execution time\n    retention_period  = 7    # Retain execution state for 7 days\n  }\n\n  environment {\n    variables = {\n      DURABLE_MODE = \"enabled\"\n    }\n  }\n\n  timeouts {\n    delete = \"60m\"\n  }\n\n  tags = {\n    Environment = \"production\"\n    Type        = \"durable\"\n  }\n}"
            },
            {
                "name": "Capacity Provider Configuration",
                "code_block": "resource \"aws_lambda_function\" \"example\" {\n  filename      = \"function.zip\"\n  function_name = \"example\"\n  role          = aws_iam_role.example.arn\n  handler       = \"index.handler\"\n  runtime       = \"nodejs20.x\"\n  memory_size   = 2048\n\n  publish = true\n\n  capacity_provider_config {\n    lambda_managed_instances_capacity_provider_config {\n      capacity_provider_arn = aws_lambda_capacity_provider.example.arn\n    }\n  }\n}\n\nresource \"aws_lambda_capacity_provider\" \"example\" {\n  name = \"example\"\n\n  vpc_config {\n    subnet_ids         = [aws_subnet.example.id]\n    security_group_ids = [aws_security_group.example.id]\n  }\n\n  permissions_config {\n    capacity_provider_operator_role_arn = aws_iam_role.example.arn\n  }\n}"
            }
        ],
        fields: [
            { name: 'function_name', label: 'Function Name', type: 'string', required: true, description: 'Unique name for your Lambda Function.' },
            { name: 'handler', label: 'Handler', type: 'string', required: true, defaultValue: 'index.handler', description: 'Function entry point in your code. Required if `package_type` is `Zip`.' },
            { name: 'runtime', label: 'Runtime', type: 'select', required: true, options: ['nodejs18.x', 'nodejs20.x', 'python3.9', 'python3.10', 'python3.11', 'go1.x', 'java17', 'dotnet6'], defaultValue: 'python3.11', description: 'Identifier of the function\'s runtime. Required if `package_type` is `Zip`. See [Runtimes](https://docs.aws.amazon.com/lambda/latest/dg/API_CreateFunction.html#SSS-CreateFunction-request-Runtime) for valid values.' },
            { name: 'role', label: 'IAM Role ARN', type: 'string', required: true, description: 'ARN of the function\'s execution role. The role provides the function\'s identity and access to AWS services and resources.' },
            { name: 'filename', label: 'Filename', type: 'string', required: false, description: 'Path to the deployment package' },
            { name: 'source_code_hash', label: 'Source Code Hash', type: 'string', required: false, description: 'User-defined hash of the source code package file. Use this argument to trigger updates when the local function source code changes. This is a synthetic argument tracked only by the AWS provider and does not need to match the hashing algorithm used by Lambda to compute the `CodeSha256` response value. Out-of-band changes to the source code _will not_ be captured by this argument. To include out-of-band source code changes as an update trigger, use the `code_sha256` argument instead.' },
            { name: 'memory_size', label: 'Memory (MB)', type: 'number', required: false, defaultValue: 128, description: 'Amount of memory in MB your Lambda Function can use at runtime. Valid value between 128 MB to 10,240 MB (10 GB), in 1 MB increments. Defaults to 128.' },
            { name: 'timeout', label: 'Timeout (s)', type: 'number', required: false, defaultValue: 3, description: 'Amount of time your Lambda Function has to run in seconds. Defaults to 3. Valid between 1 and 900.' },
            { name: 'environment', label: 'Environment Variables', type: 'string', required: false, description: 'JSON object of environment variables' },
            { name: 'layers', label: 'Layers', type: 'string', required: false, description: 'List of Layer ARNs' },
            { name: 'vpc_config', label: 'VPC Config', type: 'string', required: false, description: 'JSON object for VPC config' },
            { name: 'tracing_config', label: 'Tracing Config', type: 'string', required: false, description: 'JSON object for tracing' }
        ]
    },
    'aws-lambda-layer-version': {
        type: 'aws-lambda-layer-version',
        label: 'Lambda Layer',
        category: 'Lambda',
        service: 'Lambda',
        icon: 'aws-lambda',
        color: '#ea580c',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/lambda_layer_version',
        examples: [
            {
                "name": "Basic Layer",
                "code_block": "resource \"aws_lambda_layer_version\" \"example\" {\n  filename   = \"lambda_layer_payload.zip\"\n  layer_name = \"lambda_layer_name\"\n\n  compatible_runtimes = [\"nodejs20.x\"]\n}"
            },
            {
                "name": "Layer with S3 Source",
                "code_block": "resource \"aws_lambda_layer_version\" \"example\" {\n  s3_bucket = aws_s3_object.lambda_layer_zip.bucket\n  s3_key    = aws_s3_object.lambda_layer_zip.key\n\n  layer_name = \"lambda_layer_name\"\n\n  compatible_runtimes      = [\"nodejs20.x\", \"python3.12\"]\n  compatible_architectures = [\"x86_64\", \"arm64\"]\n}"
            },
            {
                "name": "Layer with Multiple Runtimes and Architectures",
                "code_block": "resource \"aws_lambda_layer_version\" \"example\" {\n  filename         = \"lambda_layer_payload.zip\"\n  layer_name       = \"multi_runtime_layer\"\n  description      = \"Shared utilities for Lambda functions\"\n  license_info     = \"MIT\"\n  source_code_hash = filebase64sha256(\"lambda_layer_payload.zip\")\n\n  compatible_runtimes = [\n    \"nodejs18.x\",\n    \"nodejs20.x\",\n    \"python3.11\",\n    \"python3.12\"\n  ]\n\n  compatible_architectures = [\"x86_64\", \"arm64\"]\n}"
            }
        ],
        fields: [
            { name: 'layer_name', label: 'Layer Name', type: 'string', required: true, description: 'Unique name for your Lambda Layer.' },
            { name: 'filename', label: 'Filename', type: 'string', required: true, description: 'Path to the function\'s deployment package within the local filesystem. If defined, The `s3_`-prefixed options cannot be used.' },
            { name: 'compatible_runtimes', label: 'Runtimes', type: 'string', required: false, description: 'List of compatible runtimes' }
        ]
    },

    'aws-launch-template': {
        type: 'aws-launch-template',
        label: 'Launch Template',
        category: 'Launch',
        service: 'Launch',
        icon: 'aws-ec2', // Similar to EC2
        color: '#ea580c',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/launch_template',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_launch_template\" \"foo\" {\n  name = \"foo\"\n\n  block_device_mappings {\n    device_name = \"/dev/sdf\"\n\n    ebs {\n      volume_size = 20\n    }\n  }\n\n  capacity_reservation_specification {\n    capacity_reservation_preference = \"open\"\n  }\n\n  cpu_options {\n    core_count       = 4\n    threads_per_core = 2\n  }\n\n  credit_specification {\n    cpu_credits = \"standard\"\n  }\n\n  disable_api_stop        = true\n  disable_api_termination = true\n\n  ebs_optimized = true\n\n  iam_instance_profile {\n    name = \"test\"\n  }\n\n  image_id = \"ami-test\"\n\n  instance_initiated_shutdown_behavior = \"terminate\"\n\n  instance_market_options {\n    market_type = \"spot\"\n  }\n\n  instance_type = \"t2.micro\"\n\n  kernel_id = \"test\"\n\n  key_name = \"test\"\n\n  license_specification {\n    license_configuration_arn = \"arn:aws:license-manager:eu-west-1:123456789012:license-configuration:lic-0123456789abcdef0123456789abcdef\"\n  }\n\n  metadata_options {\n    http_endpoint               = \"enabled\"\n    http_tokens                 = \"required\"\n    http_put_response_hop_limit = 1\n    instance_metadata_tags      = \"enabled\"\n  }\n\n  monitoring {\n    enabled = true\n  }\n\n  network_interfaces {\n    associate_public_ip_address = true\n  }\n\n  placement {\n    availability_zone = \"us-west-2a\"\n  }\n\n  ram_disk_id = \"test\"\n\n  vpc_security_group_ids = [\"sg-12345678\"]\n\n  tag_specifications {\n    resource_type = \"instance\"\n\n    tags = {\n      Name = \"test\"\n    }\n  }\n\n  user_data = filebase64(\"${path.module}/example.sh\")\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The name of the launch template. If you leave this blank, Terraform will auto-generate a unique name.' },
            { name: 'image_id', label: 'AMI ID', type: 'string', required: true, description: 'The AMI from which to launch the instance or use a Systems Manager parameter convention e.g. `resolve:ssm:parameter-name`. See [docs](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/create-launch-template.html#use-an-ssm-parameter-instead-of-an-ami-id) for more details.' },
            { name: 'instance_type', label: 'Instance Type', type: 'string', required: true, defaultValue: 't2.micro', description: 'The type of the instance. If present then `instance_requirements` cannot be present.' },
            { name: 'vpc_security_group_ids', label: 'Security Groups', type: 'string', required: false, description: 'A list of security group IDs to associate with. Conflicts with `network_interfaces.security_groups`' },
            { name: 'user_data', label: 'User Data', type: 'string', required: false, description: 'The base64-encoded user data to provide when launching the instance.' }
        ]
    },

    // ECS
    'aws-ecs-cluster': {
        type: 'aws-ecs-cluster',
        label: 'ECS Cluster',
        category: 'Ecs',
        service: 'Ecs',
        icon: 'aws-ecs',
        color: '#ea580c',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/ecs_cluster',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_ecs_cluster\" \"foo\" {\n  name = \"white-hart\"\n\n  setting {\n    name  = \"containerInsights\"\n    value = \"enabled\"\n  }\n}"
            },
            {
                "name": "Execute Command Configuration with Override Logging",
                "code_block": "resource \"aws_kms_key\" \"example\" {\n  description             = \"example\"\n  deletion_window_in_days = 7\n}\n\nresource \"aws_cloudwatch_log_group\" \"example\" {\n  name = \"example\"\n}\n\nresource \"aws_ecs_cluster\" \"test\" {\n  name = \"example\"\n\n  configuration {\n    execute_command_configuration {\n      kms_key_id = aws_kms_key.example.arn\n      logging    = \"OVERRIDE\"\n\n      log_configuration {\n        cloud_watch_encryption_enabled = true\n        cloud_watch_log_group_name     = aws_cloudwatch_log_group.example.name\n      }\n    }\n  }\n}"
            },
            {
                "name": "Fargate Ephemeral Storage Encryption with Customer-Managed KMS Key",
                "code_block": "data \"aws_caller_identity\" \"current\" {}\n\nresource \"aws_kms_key\" \"example\" {\n  description             = \"example\"\n  deletion_window_in_days = 7\n}\n\nresource \"aws_kms_key_policy\" \"example\" {\n  key_id = aws_kms_key.example.id\n  policy = jsonencode({\n    Id = \"ECSClusterFargatePolicy\"\n    Statement = [\n      {\n        Sid    = \"Enable IAM User Permissions\"\n        Effect = \"Allow\"\n        Principal = {\n          \"AWS\" : \"*\"\n        }\n        Action   = \"kms:*\"\n        Resource = \"*\"\n      },\n      {\n        Sid    = \"Allow generate data key access for Fargate tasks.\"\n        Effect = \"Allow\"\n        Principal = {\n          Service = \"fargate.amazonaws.com\"\n        }\n        Action = [\n          \"kms:GenerateDataKeyWithoutPlaintext\"\n        ]\n        Condition = {\n          StringEquals = {\n            \"kms:EncryptionContext:aws:ecs:clusterAccount\" = [\n              data.aws_caller_identity.current.account_id\n            ]\n            \"kms:EncryptionContext:aws:ecs:clusterName\" = [\n              \"example\"\n            ]\n          }\n        }\n        Resource = \"*\"\n      },\n      {\n        Sid    = \"Allow grant creation permission for Fargate tasks.\"\n        Effect = \"Allow\"\n        Principal = {\n          Service = \"fargate.amazonaws.com\"\n        }\n        Action = [\n          \"kms:CreateGrant\"\n        ]\n        Condition = {\n          StringEquals = {\n            \"kms:EncryptionContext:aws:ecs:clusterAccount\" = [\n              data.aws_caller_identity.current.account_id\n            ]\n            \"kms:EncryptionContext:aws:ecs:clusterName\" = [\n              \"example\"\n            ]\n          }\n          \"ForAllValues:StringEquals\" = {\n            \"kms:GrantOperations\" = [\n              \"Decrypt\"\n            ]\n          }\n        }\n        Resource = \"*\"\n      }\n    ]\n    Version = \"2012-10-17\"\n  })\n}\n\nresource \"aws_ecs_cluster\" \"test\" {\n  name = \"example\"\n\n  configuration {\n    managed_storage_configuration {\n      fargate_ephemeral_storage_kms_key_id = aws_kms_key.example.arn\n    }\n  }\n  depends_on = [\n    aws_kms_key_policy.example\n  ]\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the cluster (up to 255 letters, numbers, hyphens, and underscores)' },
            { name: 'tags', label: 'Tags', type: 'string', required: false, description: 'JSON object of tags' }
        ]
    },
    'aws-ecs-service': {
        type: 'aws-ecs-service',
        label: 'ECS Service',
        category: 'Ecs',
        service: 'Ecs',
        icon: 'aws-ecs',
        color: '#ea580c',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/ecs_service',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_ecs_service\" \"mongo\" {\n  name            = \"mongodb\"\n  cluster         = aws_ecs_cluster.foo.id\n  task_definition = aws_ecs_task_definition.mongo.arn\n  desired_count   = 3\n  iam_role        = aws_iam_role.foo.arn\n  depends_on      = [aws_iam_role_policy.foo]\n\n  ordered_placement_strategy {\n    type  = \"binpack\"\n    field = \"cpu\"\n  }\n\n  load_balancer {\n    target_group_arn = aws_lb_target_group.foo.arn\n    container_name   = \"mongo\"\n    container_port   = 8080\n  }\n\n  placement_constraints {\n    type       = \"memberOf\"\n    expression = \"attribute:ecs.availability-zone in [us-west-2a, us-west-2b]\"\n  }\n}"
            },
            {
                "name": "Ignoring Changes to Desired Count",
                "code_block": "resource \"aws_ecs_service\" \"example\" {\n  # ... other configurations ...\n\n  # Example: Create service with 2 instances to start\n  desired_count = 2\n\n  # Optional: Allow external changes without Terraform plan difference\n  lifecycle {\n    ignore_changes = [desired_count]\n  }\n}"
            },
            {
                "name": "Daemon Scheduling Strategy",
                "code_block": "resource \"aws_ecs_service\" \"bar\" {\n  name                = \"bar\"\n  cluster             = aws_ecs_cluster.foo.id\n  task_definition     = aws_ecs_task_definition.bar.arn\n  scheduling_strategy = \"DAEMON\"\n}"
            },
            {
                "name": "CloudWatch Deployment Alarms",
                "code_block": "resource \"aws_ecs_service\" \"example\" {\n  name    = \"example\"\n  cluster = aws_ecs_cluster.example.id\n\n  alarms {\n    enable   = true\n    rollback = true\n    alarm_names = [\n      aws_cloudwatch_metric_alarm.example.alarm_name\n    ]\n  }\n}"
            },
            {
                "name": "External Deployment Controller",
                "code_block": "resource \"aws_ecs_service\" \"example\" {\n  name    = \"example\"\n  cluster = aws_ecs_cluster.example.id\n\n  deployment_controller {\n    type = \"EXTERNAL\"\n  }\n}"
            },
            {
                "name": "Blue/Green Deployment with SIGINT Rollback",
                "code_block": "resource \"aws_ecs_service\" \"example\" {\n  name    = \"example\"\n  cluster = aws_ecs_cluster.example.id\n\n  # ... other configurations ...\n\n  deployment_configuration {\n    strategy = \"BLUE_GREEN\"\n  }\n\n  sigint_rollback       = true\n  wait_for_steady_state = true\n}"
            },
            {
                "name": "Linear Deployment Strategy",
                "code_block": "resource \"aws_ecs_service\" \"example\" {\n  name    = \"example\"\n  cluster = aws_ecs_cluster.example.id\n\n  # ... other configurations ...\n\n  deployment_configuration {\n    strategy             = \"LINEAR\"\n    bake_time_in_minutes = 10\n\n    linear_configuration {\n      step_percent              = 25.0\n      step_bake_time_in_minutes = 5\n    }\n  }\n}"
            },
            {
                "name": "Canary Deployment Strategy",
                "code_block": "resource \"aws_ecs_service\" \"example\" {\n  name    = \"example\"\n  cluster = aws_ecs_cluster.example.id\n\n  # ... other configurations ...\n\n  deployment_configuration {\n    strategy             = \"CANARY\"\n    bake_time_in_minutes = 15\n\n    canary_configuration {\n      canary_percent              = 10.0\n      canary_bake_time_in_minutes = 5\n    }\n  }\n}"
            },
            {
                "name": "Redeploy Service On Every Apply",
                "code_block": "resource \"aws_ecs_service\" \"example\" {\n  # ... other configurations ...\n\n  force_new_deployment = true\n\n  triggers = {\n    redeployment = plantimestamp()\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the service (up to 255 letters, numbers, hyphens, and underscores)' },
            { name: 'cluster', label: 'Cluster ID', type: 'string', required: true, description: 'ARN of an ECS cluster.' },
            { name: 'task_definition', label: 'Task Definition', type: 'string', required: true, description: 'Family and revision (`family:revision`) or full ARN of the task definition that you want to run in your service. Required unless using the `EXTERNAL` deployment controller. If a revision is not specified, the latest `ACTIVE` revision is used.' },
            { name: 'desired_count', label: 'Desired Count', type: 'number', required: false, defaultValue: 1, description: 'Number of instances of the task definition to place and keep running. Defaults to 0. Do not specify if using the `DAEMON` scheduling strategy.' },
            { name: 'launch_type', label: 'Launch Type', type: 'select', required: false, options: ['EC2', 'FARGATE', 'EXTERNAL'], defaultValue: 'FARGATE', description: 'Launch type on which to run your service. The valid values are `EC2`, `FARGATE`, and `EXTERNAL`. Defaults to `EC2`. Conflicts with `capacity_provider_strategy`.' },
            { name: 'network_configuration', label: 'Network Config', type: 'string', required: false, description: 'JSON object for network config' },
            { name: 'load_balancer', label: 'Load Balancer', type: 'string', required: false, description: 'JSON object for load balancer' }
        ]
    },
    'aws-ecs-task-definition': {
        type: 'aws-ecs-task-definition',
        label: 'Task Definition',
        category: 'Ecs',
        service: 'Ecs',
        icon: 'aws-ecs',
        color: '#ea580c',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/ecs_task_definition',
        examples: [
            {
                "name": "Basic Example",
                "code_block": "resource \"aws_ecs_task_definition\" \"service\" {\n  family = \"service\"\n  container_definitions = jsonencode([\n    {\n      name      = \"first\"\n      image     = \"service-first\"\n      cpu       = 10\n      memory    = 512\n      essential = true\n      portMappings = [\n        {\n          containerPort = 80\n          hostPort      = 80\n        }\n      ]\n    },\n    {\n      name      = \"second\"\n      image     = \"service-second\"\n      cpu       = 10\n      memory    = 256\n      essential = true\n      portMappings = [\n        {\n          containerPort = 443\n          hostPort      = 443\n        }\n      ]\n    }\n  ])\n\n  volume {\n    name      = \"service-storage\"\n    host_path = \"/ecs/service-storage\"\n  }\n\n  placement_constraints {\n    type       = \"memberOf\"\n    expression = \"attribute:ecs.availability-zone in [us-west-2a, us-west-2b]\"\n  }\n}"
            },
            {
                "name": "With AppMesh Proxy",
                "code_block": "resource \"aws_ecs_task_definition\" \"service\" {\n  family                = \"service\"\n  container_definitions = file(\"task-definitions/service.json\")\n\n  proxy_configuration {\n    type           = \"APPMESH\"\n    container_name = \"applicationContainerName\"\n    properties = {\n      AppPorts         = \"8080\"\n      EgressIgnoredIPs = \"169.254.170.2,169.254.169.254\"\n      IgnoredUID       = \"1337\"\n      ProxyEgressPort  = 15001\n      ProxyIngressPort = 15000\n    }\n  }\n}"
            },
            {
                "name": "Example Using `docker_volume_configuration`",
                "code_block": "resource \"aws_ecs_task_definition\" \"service\" {\n  family                = \"service\"\n  container_definitions = file(\"task-definitions/service.json\")\n\n  volume {\n    name = \"service-storage\"\n\n    docker_volume_configuration {\n      scope         = \"shared\"\n      autoprovision = true\n      driver        = \"local\"\n\n      driver_opts = {\n        \"type\"   = \"nfs\"\n        \"device\" = \"${aws_efs_file_system.fs.dns_name}:/\"\n        \"o\"      = \"addr=${aws_efs_file_system.fs.dns_name},rsize=1048576,wsize=1048576,hard,timeo=600,retrans=2,noresvport\"\n      }\n    }\n  }\n}"
            },
            {
                "name": "Example Using `efs_volume_configuration`",
                "code_block": "resource \"aws_ecs_task_definition\" \"service\" {\n  family                = \"service\"\n  container_definitions = file(\"task-definitions/service.json\")\n\n  volume {\n    name = \"service-storage\"\n\n    efs_volume_configuration {\n      file_system_id          = aws_efs_file_system.fs.id\n      root_directory          = \"/opt/data\"\n      transit_encryption      = \"ENABLED\"\n      transit_encryption_port = 2999\n      authorization_config {\n        access_point_id = aws_efs_access_point.test.id\n        iam             = \"ENABLED\"\n      }\n    }\n  }\n}"
            },
            {
                "name": "Example Using `fsx_windows_file_server_volume_configuration`",
                "code_block": "resource \"aws_ecs_task_definition\" \"service\" {\n  family                = \"service\"\n  container_definitions = file(\"task-definitions/service.json\")\n\n  volume {\n    name = \"service-storage\"\n\n    fsx_windows_file_server_volume_configuration {\n      file_system_id = aws_fsx_windows_file_system.test.id\n      root_directory = \"\\\\data\"\n\n      authorization_config {\n        credentials_parameter = aws_secretsmanager_secret_version.test.arn\n        domain                = aws_directory_service_directory.test.name\n      }\n    }\n  }\n}\n\nresource \"aws_secretsmanager_secret_version\" \"test\" {\n  secret_id     = aws_secretsmanager_secret.test.id\n  secret_string = jsonencode({ username : \"admin\", password : aws_directory_service_directory.test.password })\n}"
            },
            {
                "name": "Example Using `container_definitions`",
                "code_block": "resource \"aws_ecs_task_definition\" \"test\" {\n  family                = \"test\"\n  container_definitions = <<TASK_DEFINITION\n[\n  {\n    \"cpu\": 10,\n    \"command\": [\"sleep\", \"10\"],\n    \"entryPoint\": [\"/\"],\n    \"environment\": [\n      {\"name\": \"VARNAME\", \"value\": \"VARVAL\"}\n    ],\n    \"essential\": true,\n    \"image\": \"jenkins\",\n    \"memory\": 128,\n    \"name\": \"jenkins\",\n    \"portMappings\": [\n      {\n        \"containerPort\": 80,\n        \"hostPort\": 8080\n      }\n    ]\n  }\n]\nTASK_DEFINITION\n}"
            },
            {
                "name": "Example Using `runtime_platform` and `fargate`",
                "code_block": "resource \"aws_ecs_task_definition\" \"test\" {\n  family                   = \"test\"\n  requires_compatibilities = [\"FARGATE\"]\n  network_mode             = \"awsvpc\"\n  cpu                      = 1024\n  memory                   = 2048\n  container_definitions    = <<TASK_DEFINITION\n[\n  {\n    \"name\": \"iis\",\n    \"image\": \"mcr.microsoft.com/windows/servercore/iis\",\n    \"cpu\": 1024,\n    \"memory\": 2048,\n    \"essential\": true\n  }\n]\nTASK_DEFINITION\n\n  runtime_platform {\n    operating_system_family = \"WINDOWS_SERVER_2019_CORE\"\n    cpu_architecture        = \"X86_64\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'family', label: 'Family', type: 'string', required: true, description: 'A unique name for your task definition.' },
            { name: 'container_definitions', label: 'Container Defs', type: 'string', required: true, description: 'JSON string of container definitions' },
            { name: 'cpu', label: 'CPU', type: 'string', required: false, defaultValue: '256', description: 'Number of cpu units used by the task. If the `requires_compatibilities` is `FARGATE` this field is required.' },
            { name: 'memory', label: 'Memory', type: 'string', required: false, defaultValue: '512', description: 'Amount (in MiB) of memory used by the task. If the `requires_compatibilities` is `FARGATE` this field is required.' },
            { name: 'network_mode', label: 'Network Mode', type: 'select', required: false, options: ['bridge', 'host', 'awsvpc', 'none'], defaultValue: 'awsvpc', description: 'Docker networking mode to use for the containers in the task. Valid values are `none`, `bridge`, `awsvpc`, and `host`.' },
            { name: 'requires_compatibilities', label: 'Compatibilities', type: 'string', required: false, description: 'List e.g. ["FARGATE"]' }
        ]
    },
    'aws-ecs-capacity-provider': {
        type: 'aws-ecs-capacity-provider',
        label: 'Capacity Provider',
        category: 'Ecs',
        service: 'Ecs',
        icon: 'aws-ecs',
        color: '#ea580c',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/ecs_capacity_provider',
        examples: [
            {
                "name": "Auto Scaling Group Provider",
                "code_block": "resource \"aws_autoscaling_group\" \"example\" {\n  # ... other configuration, including potentially other tags ...\n\n  tag {\n    key                 = \"AmazonECSManaged\"\n    value               = true\n    propagate_at_launch = true\n  }\n}\n\nresource \"aws_ecs_capacity_provider\" \"example\" {\n  name = \"example\"\n\n  auto_scaling_group_provider {\n    auto_scaling_group_arn         = aws_autoscaling_group.example.arn\n    managed_termination_protection = \"ENABLED\"\n\n    managed_scaling {\n      maximum_scaling_step_size = 1000\n      minimum_scaling_step_size = 1\n      status                    = \"ENABLED\"\n      target_capacity           = 10\n    }\n  }\n}"
            },
            {
                "name": "Managed Instances Provider",
                "code_block": "resource \"aws_ecs_capacity_provider\" \"example\" {\n  name    = \"example\"\n  cluster = \"my-cluster\"\n\n  managed_instances_provider {\n    infrastructure_role_arn = aws_iam_role.ecs_infrastructure.arn\n    propagate_tags          = \"CAPACITY_PROVIDER\"\n\n    instance_launch_template {\n      ec2_instance_profile_arn = aws_iam_instance_profile.ecs_instance.arn\n      monitoring               = \"ENABLED\"\n\n      network_configuration {\n        subnets         = [aws_subnet.example.id]\n        security_groups = [aws_security_group.example.id]\n      }\n\n      storage_configuration {\n        storage_size_gib = 30\n      }\n\n      instance_requirements {\n        memory_mib {\n          min = 1024\n          max = 8192\n        }\n\n        vcpu_count {\n          min = 1\n          max = 4\n        }\n\n        instance_generations = [\"current\"]\n        cpu_manufacturers    = [\"intel\", \"amd\"]\n      }\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the capacity provider.' },
            { name: 'auto_scaling_group_provider', label: 'ASG Provider', type: 'string', required: true, description: 'ASG ARN' }
        ]
    },
    'aws-ecr-repository': {
        type: 'aws-ecr-repository',
        label: 'ECR Repository',
        category: 'Ecr',
        service: 'Ecr',
        icon: 'aws-ecr',
        color: '#ea580c',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/ecr_repository',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_ecr_repository\" \"foo\" {\n  name                 = \"bar\"\n  image_tag_mutability = \"MUTABLE\"\n\n  image_scanning_configuration {\n    scan_on_push = true\n  }\n}"
            },
            {
                "name": "With Image Tag Mutability Exclusion",
                "code_block": "resource \"aws_ecr_repository\" \"example\" {\n  name                 = \"example-repo\"\n  image_tag_mutability = \"IMMUTABLE_WITH_EXCLUSION\"\n\n  image_tag_mutability_exclusion_filter {\n    filter      = \"latest*\"\n    filter_type = \"WILDCARD\"\n  }\n\n  image_tag_mutability_exclusion_filter {\n    filter      = \"dev-*\"\n    filter_type = \"WILDCARD\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the repository.' },
            { name: 'image_tag_mutability', label: 'Tag Mutability', type: 'select', required: false, options: ['MUTABLE', 'IMMUTABLE'], defaultValue: 'MUTABLE', description: 'The tag mutability setting for the repository. Must be one of: `MUTABLE`, `IMMUTABLE`, `IMMUTABLE_WITH_EXCLUSION`, or `MUTABLE_WITH_EXCLUSION`. Defaults to `MUTABLE`.' },
            { name: 'force_delete', label: 'Force Delete', type: 'boolean', required: false, defaultValue: false, description: 'If `true`, will delete the repository even if it contains images. Defaults to `false`.' }
        ]
    },

    // Storage
    'aws-s3-bucket': {
        type: 'aws-s3-bucket',
        label: 'S3 Bucket',
        category: 'S3',
        service: 'S3',
        icon: 'aws-s3',
        color: '#22c55e',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/s3_bucket',
        examples: [
            {
                "name": "Private Bucket With Tags",
                "code_block": "resource \"aws_s3_bucket\" \"example\" {\n  bucket = \"my-tf-test-bucket\"\n\n  tags = {\n    Name        = \"My bucket\"\n    Environment = \"Dev\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'bucket', label: 'Bucket Name', type: 'string', required: true, description: 'ARN of the S3 bucket where you want Amazon S3 to store replicas of the object identified by the rule.' },
            { name: 'force_destroy', label: 'Force Destroy', type: 'boolean', required: false, defaultValue: false },
            { name: 'tags', label: 'Tags', type: 'string', required: false, description: 'JSON object of tags' }
        ]
    },
    'aws-ebs-volume': {
        type: 'aws-ebs-volume',
        label: 'EBS Volume',
        category: 'Ebs',
        service: 'Ebs',
        icon: 'aws-ebs-volume',
        color: '#22c55e',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/ebs_volume',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_ebs_volume\" \"example\" {\n  availability_zone = \"us-west-2a\"\n  size              = 40\n\n  tags = {\n    Name = \"HelloWorld\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'availability_zone', label: 'Availability Zone', type: 'string', required: true, description: 'Availability zone where the EBS volume will exist.' },
            { name: 'size', label: 'Size (GB)', type: 'number', required: true, defaultValue: 8, description: 'Size of the drive in GiBs.' },
            { name: 'type', label: 'Volume Type', type: 'select', required: false, options: ['gp2', 'gp3', 'io1', 'io2', 'st1', 'sc1'], defaultValue: 'gp3', description: 'Type of EBS volume. Can be `standard`, `gp2`, `gp3`, `io1`, `io2`, `sc1` or `st1` (Default: `gp2`).' },
            { name: 'encrypted', label: 'Encrypted', type: 'boolean', required: false, defaultValue: true, description: 'If true, the disk will be encrypted.' }
        ]
    },

    // Database
    'aws-rds': {
        type: 'aws-rds',
        label: 'RDS Instance',
        category: 'Db',
        service: 'Db',
        icon: 'aws-rds',
        color: '#3b82f6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/db_instance',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_db_instance\" \"default\" {\n  allocated_storage    = 10\n  db_name              = \"mydb\"\n  engine               = \"mysql\"\n  engine_version       = \"8.0\"\n  instance_class       = \"db.t3.micro\"\n  username             = \"foo\"\n  password             = \"foobarbaz\"\n  parameter_group_name = \"default.mysql8.0\"\n  skip_final_snapshot  = true\n}"
            },
            {
                "name": "RDS Custom for Oracle Usage with Replica",
                "code_block": "# Lookup the available instance classes for the custom engine for the region being operated in\ndata \"aws_rds_orderable_db_instance\" \"custom-oracle\" {\n  engine                     = \"custom-oracle-ee\" # CEV engine to be used\n  engine_version             = \"19.c.ee.002\"      # CEV engine version to be used\n  license_model              = \"bring-your-own-license\"\n  storage_type               = \"gp3\"\n  preferred_instance_classes = [\"db.r5.xlarge\", \"db.r5.2xlarge\", \"db.r5.4xlarge\"]\n}\n\n# The RDS instance resource requires an ARN. Look up the ARN of the KMS key associated with the CEV.\ndata \"aws_kms_key\" \"by_id\" {\n  key_id = \"example-ef278353ceba4a5a97de6784565b9f78\" # KMS key associated with the CEV\n}\n\nresource \"aws_db_instance\" \"default\" {\n  allocated_storage           = 50\n  auto_minor_version_upgrade  = false                         # Custom for Oracle does not support minor version upgrades\n  custom_iam_instance_profile = \"AWSRDSCustomInstanceProfile\" # Instance profile is required for Custom for Oracle. See: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-setup-orcl.html#custom-setup-orcl.iam-vpc\n  backup_retention_period     = 7\n  db_subnet_group_name        = local.db_subnet_group_name\n  engine                      = data.aws_rds_orderable_db_instance.custom-oracle.engine\n  engine_version              = data.aws_rds_orderable_db_instance.custom-oracle.engine_version\n  identifier                  = \"ee-instance-demo\"\n  instance_class              = data.aws_rds_orderable_db_instance.custom-oracle.instance_class\n  kms_key_id                  = data.aws_kms_key.by_id.arn\n  license_model               = data.aws_rds_orderable_db_instance.custom-oracle.license_model\n  multi_az                    = false # Custom for Oracle does not support multi-az\n  password                    = \"avoid-plaintext-passwords\"\n  username                    = \"test\"\n  storage_encrypted           = true\n\n  timeouts {\n    create = \"3h\"\n    delete = \"3h\"\n    update = \"3h\"\n  }\n}\n\nresource \"aws_db_instance\" \"test-replica\" {\n  replicate_source_db         = aws_db_instance.default.identifier\n  replica_mode                = \"mounted\"\n  auto_minor_version_upgrade  = false\n  custom_iam_instance_profile = \"AWSRDSCustomInstanceProfile\" # Instance profile is required for Custom for Oracle. See: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-setup-orcl.html#custom-setup-orcl.iam-vpc\n  backup_retention_period     = 7\n  identifier                  = \"ee-instance-replica\"\n  instance_class              = data.aws_rds_orderable_db_instance.custom-oracle.instance_class\n  kms_key_id                  = data.aws_kms_key.by_id.arn\n  multi_az                    = false # Custom for Oracle does not support multi-az\n  skip_final_snapshot         = true\n  storage_encrypted           = true\n\n  timeouts {\n    create = \"3h\"\n    delete = \"3h\"\n    update = \"3h\"\n  }\n}"
            },
            {
                "name": "RDS Custom for SQL Server",
                "code_block": "# Lookup the available instance classes for the custom engine for the region being operated in\ndata \"aws_rds_orderable_db_instance\" \"custom-sqlserver\" {\n  engine                     = \"custom-sqlserver-se\" # CEV engine to be used\n  engine_version             = \"15.00.4249.2.v1\"     # CEV engine version to be used\n  storage_type               = \"gp3\"\n  preferred_instance_classes = [\"db.r5.xlarge\", \"db.r5.2xlarge\", \"db.r5.4xlarge\"]\n}\n\n# The RDS instance resource requires an ARN. Look up the ARN of the KMS key.\ndata \"aws_kms_key\" \"by_id\" {\n  key_id = \"example-ef278353ceba4a5a97de6784565b9f78\" # KMS key\n}\n\nresource \"aws_db_instance\" \"example\" {\n  allocated_storage           = 500\n  auto_minor_version_upgrade  = false                                  # Custom for SQL Server does not support minor version upgrades\n  custom_iam_instance_profile = \"AWSRDSCustomSQLServerInstanceProfile\" # Instance profile is required for Custom for SQL Server. See: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-setup-sqlserver.html#custom-setup-sqlserver.iam\n  backup_retention_period     = 7\n  db_subnet_group_name        = local.db_subnet_group_name # Copy the subnet group from the RDS Console\n  engine                      = data.aws_rds_orderable_db_instance.custom-sqlserver.engine\n  engine_version              = data.aws_rds_orderable_db_instance.custom-sqlserver.engine_version\n  identifier                  = \"sql-instance-demo\"\n  instance_class              = data.aws_rds_orderable_db_instance.custom-sqlserver.instance_class\n  kms_key_id                  = data.aws_kms_key.by_id.arn\n  multi_az                    = false # Custom for SQL Server does support multi-az\n  password                    = \"avoid-plaintext-passwords\"\n  storage_encrypted           = true\n  username                    = \"test\"\n\n  timeouts {\n    create = \"3h\"\n    delete = \"3h\"\n    update = \"3h\"\n  }\n}"
            },
            {
                "name": "RDS Db2 Usage",
                "code_block": "# Lookup the default version for the engine. Db2 Standard Edition is `db2-se`, Db2 Advanced Edition is `db2-ae`.\ndata \"aws_rds_engine_version\" \"default\" {\n  engine = \"db2-se\" #Standard Edition\n}\n\n# Lookup the available instance classes for the engine in the region being operated in\ndata \"aws_rds_orderable_db_instance\" \"example\" {\n  engine                     = data.aws_rds_engine_version.default.engine\n  engine_version             = data.aws_rds_engine_version.default.version\n  license_model              = \"bring-your-own-license\"\n  storage_type               = \"gp3\"\n  preferred_instance_classes = [\"db.t3.small\", \"db.r6i.large\", \"db.m6i.large\"]\n}\n\n# The RDS Db2 instance resource requires licensing information. Create a new parameter group using the default paramater group as a source, and set license information.\nresource \"aws_db_parameter_group\" \"example\" {\n  name   = \"db-db2-params\"\n  family = data.aws_rds_engine_version.default.parameter_group_family\n\n  parameter {\n    apply_method = \"immediate\"\n    name         = \"rds.ibm_customer_id\"\n    value        = 0000000000\n  }\n  parameter {\n    apply_method = \"immediate\"\n    name         = \"rds.ibm_site_id\"\n    value        = 0000000000\n  }\n}\n\n# Create the RDS Db2 instance, use the data sources defined to set attributes\nresource \"aws_db_instance\" \"example\" {\n  allocated_storage       = 100\n  backup_retention_period = 7\n  db_name                 = \"test\"\n  engine                  = data.aws_rds_orderable_db_instance.example.engine\n  engine_version          = data.aws_rds_orderable_db_instance.example.engine_version\n  identifier              = \"db2-instance-demo\"\n  instance_class          = data.aws_rds_orderable_db_instance.example.instance_class\n  parameter_group_name    = aws_db_parameter_group.example.name\n  password                = \"avoid-plaintext-passwords\"\n  username                = \"test\"\n}"
            },
            {
                "name": "Storage Autoscaling",
                "code_block": "resource \"aws_db_instance\" \"example\" {\n  # ... other configuration ...\n\n  allocated_storage     = 50\n  max_allocated_storage = 100\n}"
            },
            {
                "name": "Managed Master Passwords via Secrets Manager, default KMS Key",
                "code_block": "resource \"aws_db_instance\" \"default\" {\n  allocated_storage           = 10\n  db_name                     = \"mydb\"\n  engine                      = \"mysql\"\n  engine_version              = \"8.0\"\n  instance_class              = \"db.t3.micro\"\n  manage_master_user_password = true\n  username                    = \"foo\"\n  parameter_group_name        = \"default.mysql8.0\"\n}"
            },
            {
                "name": "Managed Master Passwords via Secrets Manager, specific KMS Key",
                "code_block": "resource \"aws_kms_key\" \"example\" {\n  description = \"Example KMS Key\"\n}\n\nresource \"aws_db_instance\" \"default\" {\n  allocated_storage             = 10\n  db_name                       = \"mydb\"\n  engine                        = \"mysql\"\n  engine_version                = \"8.0\"\n  instance_class                = \"db.t3.micro\"\n  manage_master_user_password   = true\n  master_user_secret_kms_key_id = aws_kms_key.example.key_id\n  username                      = \"foo\"\n  parameter_group_name          = \"default.mysql8.0\"\n}"
            }
        ],
        fields: [
            { name: 'identifier', label: 'Identifier', type: 'string', required: true, description: 'The name of the RDS instance, if omitted, Terraform will assign a random, unique identifier. Required if `restore_to_point_in_time` is specified.' },
            { name: 'allocated_storage', label: 'Storage (GB)', type: 'number', required: true, defaultValue: 20 },
            { name: 'storage_type', label: 'Storage Type', type: 'select', required: false, options: ['gp2', 'gp3', 'io1'], defaultValue: 'gp2', description: 'One of "standard" (magnetic), "gp2" (general purpose SSD), "gp3" (general purpose SSD that needs `iops` independently) "io1" (provisioned IOPS SSD) or "io2" (block express storage provisioned IOPS SSD). The default is "io1" if `iops` is specified, "gp2" if not.' },
            { name: 'engine', label: 'Engine', type: 'select', required: true, options: ['mysql', 'postgres', 'mariadb'], defaultValue: 'mysql' },
            { name: 'engine_version', label: 'Engine Version', type: 'string', required: false, description: 'The engine version to use. If `auto_minor_version_upgrade` is enabled, you can provide a prefix of the version such as `8.0` (for `8.0.36`). The actual engine version used is returned in the attribute `engine_version_actual`, see [Attribute Reference](#attribute-reference) below. For supported values, see the EngineVersion parameter in [API action CreateDBInstance](https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_CreateDBInstance.html). Note that for Amazon Aurora instances the engine version must match the [DB cluster](/docs/providers/aws/r/rds_cluster.html)\'s engine version\'.' },
            { name: 'instance_class', label: 'Instance Class', type: 'string', required: true, defaultValue: 'db.t3.micro', description: 'The instance type of the RDS instance.' },
            { name: 'username', label: 'Username', type: 'string', required: true },
            { name: 'password', label: 'Password', type: 'string', required: true },
            { name: 'multi_az', label: 'Multi-AZ', type: 'boolean', required: false, defaultValue: false, description: 'Specifies if the RDS instance is multi-AZ' },
            { name: 'publicly_accessible', label: 'Public Access', type: 'boolean', required: false, defaultValue: false, description: 'Bool to control if instance is publicly accessible. Default is `false`.' },
            { name: 'backup_retention_period', label: 'Backup Retention', type: 'number', required: false, defaultValue: 7, description: 'The days to retain backups for. Must be between `0` and `35`. Default is `0`. Must be greater than `0` if the database is used as a source for a [Read Replica][instance-replication], uses [low-downtime updates](#low-downtime-updates), or will use [RDS Blue/Green deployments][blue-green].' },
            { name: 'skip_final_snapshot', label: 'Skip Final Snapshot', type: 'boolean', required: false, defaultValue: true, description: 'Determines whether a final DB snapshot is created before the DB instance is deleted. If true is specified, no DBSnapshot is created. If false is specified, a DB snapshot is created before the DB instance is deleted, using the value from `final_snapshot_identifier`. Default is `false`.' }
        ]
    },
    'aws-db-subnet-group': {
        type: 'aws-db-subnet-group',
        label: 'DB Subnet Group',
        category: 'Db',
        service: 'Db',
        icon: 'aws-rds',
        color: '#3b82f6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/db_subnet_group',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_db_subnet_group\" \"default\" {\n  name       = \"main\"\n  subnet_ids = [aws_subnet.frontend.id, aws_subnet.backend.id]\n\n  tags = {\n    Name = \"My DB subnet group\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true },
            { name: 'subnet_ids', label: 'Subnet IDs', type: 'string', required: true, description: 'List of subnet IDs' },
            { name: 'tags', label: 'Tags', type: 'string', required: false, description: 'JSON object of tags' }
        ]
    },
    'aws-db-parameter-group': {
        type: 'aws-db-parameter-group',
        label: 'DB Parameter Group',
        category: 'Db',
        service: 'Db',
        icon: 'aws-rds',
        color: '#3b82f6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/db_parameter_group',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_db_parameter_group\" \"default\" {\n  name   = \"rds-pg\"\n  family = \"mysql5.6\"\n\n  parameter {\n    name  = \"character_set_server\"\n    value = \"utf8\"\n  }\n\n  parameter {\n    name  = \"character_set_client\"\n    value = \"utf8\"\n  }\n}"
            },
            {
                "name": "`create_before_destroy` Lifecycle Configuration",
                "code_block": "resource \"aws_db_parameter_group\" \"example\" {\n  name_prefix = \"my-pg\"\n  family      = \"postgres13\"\n\n  parameter {\n    name  = \"log_connections\"\n    value = \"1\"\n  }\n\n  lifecycle {\n    create_before_destroy = true\n  }\n}\n\nresource \"aws_db_instance\" \"example\" {\n  # other attributes\n  parameter_group_name = aws_db_parameter_group.example.name\n  apply_immediately    = true\n}"
            },
            {
                "name": "Problematic Plan Changes",
                "code_block": "resource \"aws_db_parameter_group\" \"test\" {\n  name   = \"random-test-parameter\"\n  family = \"mysql5.7\"\n\n  parameter {\n    # By default, the apply_method is being set to \"immediate\"\n    name  = \"default_password_lifetime\" # same as AWS default\n    value = \"0\"                         # same as AWS default\n  }\n}"
            },
            {
                "name": "Problematic Plan Changes",
                "code_block": "resource \"aws_db_parameter_group\" \"test\" {\n  name   = \"random-test-parameter\"\n  family = \"mysql5.7\"\n}"
            },
            {
                "name": "Problematic Plan Changes",
                "code_block": "resource \"aws_db_parameter_group\" \"test\" {\n  name   = \"random-test-parameter\"\n  family = \"mysql5.7\"\n\n  parameter {\n    # Because of the default, the apply_method will also be changed from `pending-reboot` to `immediate`\n    name  = \"default_password_lifetime\" # same as AWS default\n    value = \"1\"                         # different from AWS default, \"0\"\n  }\n}"
            },
            {
                "name": "Problematic Plan Changes",
                "code_block": "resource \"aws_db_parameter_group\" \"test\" {\n  name   = \"random-test-parameter\"\n  family = \"mysql5.7\"\n\n  parameter {\n    apply_method = \"pending-reboot\"            # same as AWS default\n    name         = \"default_password_lifetime\" # same as AWS default\n    value        = \"0\"                         # same as AWS default\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The name of the DB parameter.' },
            { name: 'family', label: 'Family', type: 'string', required: true, defaultValue: 'mysql5.7' },
            { name: 'parameter', label: 'Parameters', type: 'string', required: false, description: 'List of parameters' }
        ]
    },
    'aws-dynamodb': {
        type: 'aws-dynamodb',
        label: 'DynamoDB Table',
        category: 'Dynamodb',
        service: 'Dynamodb',
        icon: 'aws-dynamodb',
        color: '#3b82f6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/dynamodb_table',
        examples: [
            {
                "name": "Basic Example",
                "code_block": "resource \"aws_dynamodb_table\" \"basic-dynamodb-table\" {\n  name           = \"GameScores\"\n  billing_mode   = \"PROVISIONED\"\n  read_capacity  = 20\n  write_capacity = 20\n  hash_key       = \"UserId\"\n  range_key      = \"GameTitle\"\n\n  attribute {\n    name = \"UserId\"\n    type = \"S\"\n  }\n\n  attribute {\n    name = \"GameTitle\"\n    type = \"S\"\n  }\n\n  attribute {\n    name = \"TopScore\"\n    type = \"N\"\n  }\n\n  ttl {\n    attribute_name = \"TimeToExist\"\n    enabled        = true\n  }\n\n  global_secondary_index {\n    name               = \"GameTitleIndex\"\n    hash_key           = \"GameTitle\"\n    range_key          = \"TopScore\"\n    write_capacity     = 10\n    read_capacity      = 10\n    projection_type    = \"INCLUDE\"\n    non_key_attributes = [\"UserId\"]\n  }\n\n  tags = {\n    Name        = \"dynamodb-table-1\"\n    Environment = \"production\"\n  }\n}"
            },
            {
                "name": "Global Tables",
                "code_block": "resource \"aws_dynamodb_table\" \"example\" {\n  name             = \"example\"\n  hash_key         = \"TestTableHashKey\"\n  billing_mode     = \"PAY_PER_REQUEST\"\n  stream_enabled   = true\n  stream_view_type = \"NEW_AND_OLD_IMAGES\"\n\n  attribute {\n    name = \"TestTableHashKey\"\n    type = \"S\"\n  }\n\n  replica {\n    region_name = \"us-east-2\"\n  }\n\n  replica {\n    region_name = \"us-west-2\"\n  }\n}"
            },
            {
                "name": "Global Tables",
                "code_block": "resource \"aws_dynamodb_table\" \"example\" {\n  name             = \"example\"\n  hash_key         = \"TestTableHashKey\"\n  billing_mode     = \"PAY_PER_REQUEST\"\n  stream_enabled   = true\n  stream_view_type = \"NEW_AND_OLD_IMAGES\"\n\n  attribute {\n    name = \"TestTableHashKey\"\n    type = \"S\"\n  }\n\n  replica {\n    region_name      = \"us-east-2\"\n    consistency_mode = \"STRONG\"\n  }\n\n  replica {\n    region_name      = \"us-west-2\"\n    consistency_mode = \"STRONG\"\n  }\n}"
            },
            {
                "name": "Global Tables",
                "code_block": "resource \"aws_dynamodb_table\" \"example\" {\n  name             = \"example\"\n  hash_key         = \"TestTableHashKey\"\n  billing_mode     = \"PAY_PER_REQUEST\"\n  stream_enabled   = true\n  stream_view_type = \"NEW_AND_OLD_IMAGES\"\n\n  attribute {\n    name = \"TestTableHashKey\"\n    type = \"S\"\n  }\n\n  replica {\n    region_name      = \"us-east-2\"\n    consistency_mode = \"STRONG\"\n  }\n\n  global_table_witness {\n    region_name = \"us-west-2\"\n  }\n}"
            },
            {
                "name": "Replica Tagging",
                "code_block": "provider \"aws\" {\n  region = \"us-west-2\"\n}\n\nprovider \"awsalternate\" {\n  region = \"us-east-1\"\n}\n\nprovider \"awsthird\" {\n  region = \"us-east-2\"\n}\n\ndata \"aws_region\" \"current\" {}\n\ndata \"aws_region\" \"alternate\" {\n  provider = \"awsalternate\"\n}\n\ndata \"aws_region\" \"third\" {\n  provider = \"awsthird\"\n}\n\nresource \"aws_dynamodb_table\" \"example\" {\n  billing_mode     = \"PAY_PER_REQUEST\"\n  hash_key         = \"TestTableHashKey\"\n  name             = \"example-13281\"\n  stream_enabled   = true\n  stream_view_type = \"NEW_AND_OLD_IMAGES\"\n\n  attribute {\n    name = \"TestTableHashKey\"\n    type = \"S\"\n  }\n\n  replica {\n    region_name = data.aws_region.alternate.name\n  }\n\n  replica {\n    region_name    = data.aws_region.third.name\n    propagate_tags = true\n  }\n\n  tags = {\n    Architect = \"Eleanor\"\n    Zone      = \"SW\"\n  }\n}\n\nresource \"aws_dynamodb_tag\" \"example\" {\n  resource_arn = replace(aws_dynamodb_table.example.arn, data.aws_region.current.region, data.aws_region.alternate.name)\n  key          = \"Architect\"\n  value        = \"Gigi\"\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Table Name', type: 'string', required: true, description: 'Unique within a region name of the table.' },
            { name: 'billing_mode', label: 'Billing Mode', type: 'select', required: false, options: ['PROVISIONED', 'PAY_PER_REQUEST'], defaultValue: 'PAY_PER_REQUEST', description: 'Controls how you are charged for read and write throughput and how you manage capacity. The valid values are `PROVISIONED` and `PAY_PER_REQUEST`. Defaults to `PROVISIONED`.' },
            { name: 'hash_key', label: 'Hash Key', type: 'string', required: true, description: 'Name of the hash key in the index; must be defined as an attribute in the resource.' },
            { name: 'range_key', label: 'Range Key', type: 'string', required: false, description: 'Name of the range key; must be defined' },
            { name: 'read_capacity', label: 'Read Capacity', type: 'number', required: false, defaultValue: 5, description: 'Number of read units for this table. If the `billing_mode` is `PROVISIONED`, this field is required.' },
            { name: 'write_capacity', label: 'Write Capacity', type: 'number', required: false, defaultValue: 5, description: 'Number of write units for this table. If the `billing_mode` is `PROVISIONED`, this field is required.' },
            { name: 'stream_enabled', label: 'Stream Enabled', type: 'boolean', required: false, defaultValue: false, description: 'Whether Streams are enabled.' },
            { name: 'stream_view_type', label: 'Stream View', type: 'select', required: false, options: ['NEW_IMAGE', 'OLD_IMAGE', 'NEW_AND_OLD_IMAGES', 'KEYS_ONLY'], defaultValue: 'NEW_AND_OLD_IMAGES', description: 'When an item in the table is modified, StreamViewType determines what information is written to the table\'s stream. Valid values are `KEYS_ONLY`, `NEW_IMAGE`, `OLD_IMAGE`, `NEW_AND_OLD_IMAGES`.' },
            { name: 'ttl', label: 'TTL', type: 'string', required: false, description: 'JSON object (attribute_name, enabled)' }
        ]
    },

    // Security
    'aws-iam-role': {
        type: 'aws-iam-role',
        label: 'IAM Role',
        category: 'Iam',
        service: 'Iam',
        icon: 'aws-iam-role',
        color: '#ef4444',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/iam_role',
        examples: [
            {
                "name": "Basic Example",
                "code_block": "resource \"aws_iam_role\" \"test_role\" {\n  name = \"test_role\"\n\n  # Terraform's \"jsonencode\" function converts a\n  # Terraform expression result to valid JSON syntax.\n  assume_role_policy = jsonencode({\n    Version = \"2012-10-17\"\n    Statement = [\n      {\n        Action = \"sts:AssumeRole\"\n        Effect = \"Allow\"\n        Sid    = \"\"\n        Principal = {\n          Service = \"ec2.amazonaws.com\"\n        }\n      },\n    ]\n  })\n\n  tags = {\n    tag-key = \"tag-value\"\n  }\n}"
            },
            {
                "name": "Example of Using Data Source for Assume Role Policy",
                "code_block": "data \"aws_iam_policy_document\" \"instance_assume_role_policy\" {\n  statement {\n    actions = [\"sts:AssumeRole\"]\n\n    principals {\n      type        = \"Service\"\n      identifiers = [\"ec2.amazonaws.com\"]\n    }\n  }\n}\n\nresource \"aws_iam_role\" \"instance\" {\n  name               = \"instance_role\"\n  path               = \"/system/\"\n  assume_role_policy = data.aws_iam_policy_document.instance_assume_role_policy.json\n}"
            },
            {
                "name": "Example of Exclusive Inline Policies",
                "code_block": "resource \"aws_iam_role\" \"example\" {\n  name               = \"yak_role\"\n  assume_role_policy = data.aws_iam_policy_document.instance_assume_role_policy.json # (not shown)\n\n  inline_policy {\n    name = \"my_inline_policy\"\n\n    policy = jsonencode({\n      Version = \"2012-10-17\"\n      Statement = [\n        {\n          Action   = [\"ec2:Describe*\"]\n          Effect   = \"Allow\"\n          Resource = \"*\"\n        },\n      ]\n    })\n  }\n\n  inline_policy {\n    name   = \"policy-8675309\"\n    policy = data.aws_iam_policy_document.inline_policy.json\n  }\n}\n\ndata \"aws_iam_policy_document\" \"inline_policy\" {\n  statement {\n    actions   = [\"ec2:DescribeAccountAttributes\"]\n    resources = [\"*\"]\n  }\n}"
            },
            {
                "name": "Example of Removing Inline Policies",
                "code_block": "resource \"aws_iam_role\" \"example\" {\n  name               = \"yak_role\"\n  assume_role_policy = data.aws_iam_policy_document.instance_assume_role_policy.json # (not shown)\n\n  inline_policy {}\n}"
            },
            {
                "name": "Example of Exclusive Managed Policies",
                "code_block": "resource \"aws_iam_role\" \"example\" {\n  name                = \"yak_role\"\n  assume_role_policy  = data.aws_iam_policy_document.instance_assume_role_policy.json # (not shown)\n  managed_policy_arns = [aws_iam_policy.policy_one.arn, aws_iam_policy.policy_two.arn]\n}\n\nresource \"aws_iam_policy\" \"policy_one\" {\n  name = \"policy-618033\"\n\n  policy = jsonencode({\n    Version = \"2012-10-17\"\n    Statement = [\n      {\n        Action   = [\"ec2:Describe*\"]\n        Effect   = \"Allow\"\n        Resource = \"*\"\n      },\n    ]\n  })\n}\n\nresource \"aws_iam_policy\" \"policy_two\" {\n  name = \"policy-381966\"\n\n  policy = jsonencode({\n    Version = \"2012-10-17\"\n    Statement = [\n      {\n        Action   = [\"s3:ListAllMyBuckets\", \"s3:ListBucket\", \"s3:HeadBucket\"]\n        Effect   = \"Allow\"\n        Resource = \"*\"\n      },\n    ]\n  })\n}"
            },
            {
                "name": "Example of Removing Managed Policies",
                "code_block": "resource \"aws_iam_role\" \"example\" {\n  name                = \"yak_role\"\n  assume_role_policy  = data.aws_iam_policy_document.instance_assume_role_policy.json # (not shown)\n  managed_policy_arns = []\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Role Name', type: 'string', required: true, description: 'Name of the role policy.' },
            { name: 'assume_role_policy', label: 'Assume Role Policy', type: 'string', required: true, description: 'JSON policy document' }
        ]
    },
    'aws-iam-policy': {
        type: 'aws-iam-policy',
        label: 'IAM Policy',
        category: 'Iam',
        service: 'Iam',
        icon: 'aws-iam-role',
        color: '#ef4444',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/iam_policy',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_iam_policy\" \"policy\" {\n  name        = \"test_policy\"\n  path        = \"/\"\n  description = \"My test policy\"\n\n  # Terraform's \"jsonencode\" function converts a\n  # Terraform expression result to valid JSON syntax.\n  policy = jsonencode({\n    Version = \"2012-10-17\"\n    Statement = [\n      {\n        Action = [\n          \"ec2:Describe*\",\n        ]\n        Effect   = \"Allow\"\n        Resource = \"*\"\n      },\n    ]\n  })\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Policy Name', type: 'string', required: true },
            { name: 'policy', label: 'Policy Document', type: 'string', required: true, description: 'JSON policy document' }
        ]
    },
    'aws-iam-user': {
        type: 'aws-iam-user',
        label: 'IAM User',
        category: 'Iam',
        service: 'Iam',
        icon: 'aws-iam-user',
        color: '#ef4444',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/iam_user',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_iam_user\" \"lb\" {\n  name = \"loadbalancer\"\n  path = \"/system/\"\n\n  tags = {\n    tag-key = \"tag-value\"\n  }\n}\n\nresource \"aws_iam_access_key\" \"lb\" {\n  user = aws_iam_user.lb.name\n}\n\ndata \"aws_iam_policy_document\" \"lb_ro\" {\n  statement {\n    effect    = \"Allow\"\n    actions   = [\"ec2:Describe*\"]\n    resources = [\"*\"]\n  }\n}\n\nresource \"aws_iam_user_policy\" \"lb_ro\" {\n  name   = \"test\"\n  user   = aws_iam_user.lb.name\n  policy = data.aws_iam_policy_document.lb_ro.json\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'User Name', type: 'string', required: true, description: 'The user\'s name. The name must consist of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: `=,.@-_.`. User names are not distinguished by case. For example, you cannot create users named both "TESTUSER" and "testuser".' },
            { name: 'path', label: 'Path', type: 'string', required: false, defaultValue: '/' },
            { name: 'force_destroy', label: 'Force Destroy', type: 'boolean', required: false, defaultValue: false }
        ]
    },
    'aws-s3-bucket-policy': {
        type: 'aws-s3-bucket-policy',
        label: 'Bucket Policy',
        category: 'S3',
        service: 'S3',
        icon: 'aws-s3',
        color: '#22c55e',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/s3_bucket_policy',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_s3_bucket\" \"example\" {\n  bucket = \"my-tf-test-bucket\"\n}\n\nresource \"aws_s3_bucket_policy\" \"allow_access_from_another_account\" {\n  bucket = aws_s3_bucket.example.id\n  policy = data.aws_iam_policy_document.allow_access_from_another_account.json\n}\n\ndata \"aws_iam_policy_document\" \"allow_access_from_another_account\" {\n  statement {\n    principals {\n      type        = \"AWS\"\n      identifiers = [\"123456789012\"]\n    }\n\n    actions = [\n      \"s3:GetObject\",\n      \"s3:ListBucket\",\n    ]\n\n    resources = [\n      aws_s3_bucket.example.arn,\n      \"${aws_s3_bucket.example.arn}/*\",\n    ]\n  }\n}"
            }
        ],
        fields: [
            { name: 'bucket', label: 'Bucket', type: 'string', required: true, description: 'Name of the bucket to which to apply the policy.' },
            { name: 'policy', label: 'Policy JSON', type: 'json', required: true, description: 'Text of the policy. Although this is a bucket policy rather than an IAM policy, the [`aws_iam_policy_document`](https://registry.terraform.io/providers/hashicorp/aws/latest/docs/data-sources/iam_policy_document) data source may be used, so long as it specifies a principal. For more information about building AWS IAM policy documents with Terraform, see the [AWS IAM Policy Document Guide](https://learn.hashicorp.com/terraform/aws/iam-policy). Note: Bucket policies are limited to 20 KB in size.' }
        ]
    },
    'aws-s3-bucket-versioning': {
        type: 'aws-s3-bucket-versioning',
        label: 'Bucket Versioning',
        category: 'S3',
        service: 'S3',
        icon: 'aws-s3',
        color: '#22c55e',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/s3_bucket_versioning',
        examples: [
            {
                "name": "With Versioning Enabled",
                "code_block": "resource \"aws_s3_bucket\" \"example\" {\n  bucket = \"example-bucket\"\n}\n\nresource \"aws_s3_bucket_acl\" \"example\" {\n  bucket = aws_s3_bucket.example.id\n  acl    = \"private\"\n}\n\nresource \"aws_s3_bucket_versioning\" \"versioning_example\" {\n  bucket = aws_s3_bucket.example.id\n  versioning_configuration {\n    status = \"Enabled\"\n  }\n}"
            },
            {
                "name": "With Versioning Disabled",
                "code_block": "resource \"aws_s3_bucket\" \"example\" {\n  bucket = \"example-bucket\"\n}\n\nresource \"aws_s3_bucket_acl\" \"example\" {\n  bucket = aws_s3_bucket.example.id\n  acl    = \"private\"\n}\n\nresource \"aws_s3_bucket_versioning\" \"versioning_example\" {\n  bucket = aws_s3_bucket.example.id\n  versioning_configuration {\n    status = \"Disabled\"\n  }\n}"
            },
            {
                "name": "Object Dependency On Versioning",
                "code_block": "resource \"aws_s3_bucket\" \"example\" {\n  bucket = \"yotto\"\n}\n\nresource \"aws_s3_bucket_versioning\" \"example\" {\n  bucket = aws_s3_bucket.example.id\n\n  versioning_configuration {\n    status = \"Enabled\"\n  }\n}\n\nresource \"aws_s3_object\" \"example\" {\n  bucket = aws_s3_bucket_versioning.example.id\n  key    = \"droeloe\"\n  source = \"example.txt\"\n}"
            }
        ],
        fields: [
            { name: 'bucket', label: 'Bucket', type: 'string', required: true },
            { name: 'versioning_configuration', label: 'Configuration', type: 'string', required: true, description: 'JSON config (status="Enabled")' }
        ]
    },
    'aws-s3-bucket-server-side-encryption-configuration': {
        type: 'aws-s3-bucket-server-side-encryption-configuration',
        label: 'Bucket Encryption',
        category: 'S3',
        service: 'S3',
        icon: 'aws-s3',
        color: '#22c55e',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/s3_bucket_server_side_encryption_configuration',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_kms_key\" \"mykey\" {\n  description             = \"This key is used to encrypt bucket objects\"\n  deletion_window_in_days = 10\n}\n\nresource \"aws_s3_bucket\" \"mybucket\" {\n  bucket = \"mybucket\"\n}\n\nresource \"aws_s3_bucket_server_side_encryption_configuration\" \"example\" {\n  bucket = aws_s3_bucket.mybucket.id\n\n  rule {\n    apply_server_side_encryption_by_default {\n      kms_master_key_id = aws_kms_key.mykey.arn\n      sse_algorithm     = \"aws:kms\"\n    }\n  }\n}"
            },
            {
                "name": "Blocking SSE-C Uploads",
                "code_block": "resource \"aws_kms_key\" \"mykey\" {\n  description             = \"This key is used to encrypt bucket objects\"\n  deletion_window_in_days = 10\n}\n\nresource \"aws_s3_bucket\" \"mybucket\" {\n  bucket = \"mybucket\"\n}\n\nresource \"aws_s3_bucket_server_side_encryption_configuration\" \"example\" {\n  bucket = aws_s3_bucket.mybucket.id\n\n  rule {\n    apply_server_side_encryption_by_default {\n      kms_master_key_id = aws_kms_key.mykey.arn\n      sse_algorithm     = \"aws:kms\"\n    }\n    bucket_key_enabled       = true\n    blocked_encryption_types = [\"SSE-C\"]\n  }\n}"
            }
        ],
        fields: [
            { name: 'bucket', label: 'Bucket', type: 'string', required: true },
            { name: 'rule', label: 'Rule', type: 'string', required: true, description: 'JSON rule' }
        ]
    },
    'aws-s3-bucket-lifecycle-configuration': {
        type: 'aws-s3-bucket-lifecycle-configuration',
        label: 'Lifecycle Config',
        category: 'S3',
        service: 'S3',
        icon: 'aws-s3',
        color: '#22c55e',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/s3_bucket_lifecycle_configuration',
        examples: [
            {
                "name": "With neither a filter nor prefix specified",
                "code_block": "resource \"aws_s3_bucket_lifecycle_configuration\" \"example\" {\n  bucket = aws_s3_bucket.bucket.id\n\n  rule {\n    id = \"rule-1\"\n\n    # ... other transition/expiration actions ...\n\n    status = \"Enabled\"\n  }\n}"
            },
            {
                "name": "Specifying an empty filter",
                "code_block": "resource \"aws_s3_bucket_lifecycle_configuration\" \"example\" {\n  bucket = aws_s3_bucket.bucket.id\n\n  rule {\n    id = \"rule-1\"\n\n    filter {}\n\n    # ... other transition/expiration actions ...\n\n    status = \"Enabled\"\n  }\n}"
            },
            {
                "name": "Specifying a filter using key prefixes",
                "code_block": "resource \"aws_s3_bucket_lifecycle_configuration\" \"example\" {\n  bucket = aws_s3_bucket.bucket.id\n\n  rule {\n    id = \"rule-1\"\n\n    filter {\n      prefix = \"logs/\"\n    }\n\n    # ... other transition/expiration actions ...\n\n    status = \"Enabled\"\n  }\n}"
            },
            {
                "name": "Specifying a filter using key prefixes",
                "code_block": "resource \"aws_s3_bucket_lifecycle_configuration\" \"example\" {\n  bucket = aws_s3_bucket.bucket.id\n\n  rule {\n    id = \"rule-1\"\n\n    filter {\n      prefix = \"logs/\"\n    }\n\n    # ... other transition/expiration actions ...\n\n    status = \"Enabled\"\n  }\n\n  rule {\n    id = \"rule-2\"\n\n    filter {\n      prefix = \"tmp/\"\n    }\n\n    # ... other transition/expiration actions ...\n\n    status = \"Enabled\"\n  }\n}"
            },
            {
                "name": "Specifying a filter based on an object tag",
                "code_block": "resource \"aws_s3_bucket_lifecycle_configuration\" \"example\" {\n  bucket = aws_s3_bucket.bucket.id\n\n  rule {\n    id = \"rule-1\"\n\n    filter {\n      tag {\n        key   = \"Name\"\n        value = \"Staging\"\n      }\n    }\n\n    # ... other transition/expiration actions ...\n\n    status = \"Enabled\"\n  }\n}"
            },
            {
                "name": "Specifying a filter based on multiple tags",
                "code_block": "resource \"aws_s3_bucket_lifecycle_configuration\" \"example\" {\n  bucket = aws_s3_bucket.bucket.id\n\n  rule {\n    id = \"rule-1\"\n\n    filter {\n      and {\n        tags = {\n          Key1 = \"Value1\"\n          Key2 = \"Value2\"\n        }\n      }\n    }\n\n    # ... other transition/expiration actions ...\n\n    status = \"Enabled\"\n  }\n}"
            },
            {
                "name": "Specifying a filter based on both prefix and one or more tags",
                "code_block": "resource \"aws_s3_bucket_lifecycle_configuration\" \"example\" {\n  bucket = aws_s3_bucket.bucket.id\n\n  rule {\n    id = \"rule-1\"\n\n    filter {\n      and {\n        prefix = \"logs/\"\n        tags = {\n          Key1 = \"Value1\"\n          Key2 = \"Value2\"\n        }\n      }\n    }\n\n    # ... other transition/expiration actions ...\n\n    status = \"Enabled\"\n  }\n}"
            },
            {
                "name": "Specifying a filter based on object size",
                "code_block": "resource \"aws_s3_bucket_lifecycle_configuration\" \"example\" {\n  bucket = aws_s3_bucket.bucket.id\n\n  rule {\n    id = \"Allow small object transitions\"\n\n    filter {\n      object_size_greater_than = 1\n    }\n\n    status = \"Enabled\"\n\n    transition {\n      days          = 365\n      storage_class = \"GLACIER_IR\"\n    }\n  }\n}"
            },
            {
                "name": "Specifying a filter based on object size range and prefix",
                "code_block": "resource \"aws_s3_bucket_lifecycle_configuration\" \"example\" {\n  bucket = aws_s3_bucket.bucket.id\n\n  rule {\n    id = \"rule-1\"\n\n    filter {\n      and {\n        prefix                   = \"logs/\"\n        object_size_greater_than = 500\n        object_size_less_than    = 64000\n      }\n    }\n\n    # ... other transition/expiration actions ...\n\n    status = \"Enabled\"\n  }\n}"
            },
            {
                "name": "Creating a Lifecycle Configuration for a bucket with versioning",
                "code_block": "resource \"aws_s3_bucket\" \"bucket\" {\n  bucket = \"my-bucket\"\n}\n\nresource \"aws_s3_bucket_acl\" \"bucket_acl\" {\n  bucket = aws_s3_bucket.bucket.id\n  acl    = \"private\"\n}\n\nresource \"aws_s3_bucket_lifecycle_configuration\" \"bucket-config\" {\n  bucket = aws_s3_bucket.bucket.id\n\n  rule {\n    id = \"log\"\n\n    expiration {\n      days = 90\n    }\n\n    filter {\n      and {\n        prefix = \"log/\"\n\n        tags = {\n          rule      = \"log\"\n          autoclean = \"true\"\n        }\n      }\n    }\n\n    status = \"Enabled\"\n\n    transition {\n      days          = 30\n      storage_class = \"STANDARD_IA\"\n    }\n\n    transition {\n      days          = 60\n      storage_class = \"GLACIER\"\n    }\n  }\n\n  rule {\n    id = \"tmp\"\n\n    filter {\n      prefix = \"tmp/\"\n    }\n\n    expiration {\n      date = \"2023-01-13T00:00:00Z\"\n    }\n\n    status = \"Enabled\"\n  }\n}\n\nresource \"aws_s3_bucket\" \"versioning_bucket\" {\n  bucket = \"my-versioning-bucket\"\n}\n\nresource \"aws_s3_bucket_acl\" \"versioning_bucket_acl\" {\n  bucket = aws_s3_bucket.versioning_bucket.id\n  acl    = \"private\"\n}\n\nresource \"aws_s3_bucket_versioning\" \"versioning\" {\n  bucket = aws_s3_bucket.versioning_bucket.id\n  versioning_configuration {\n    status = \"Enabled\"\n  }\n}\n\nresource \"aws_s3_bucket_lifecycle_configuration\" \"versioning-bucket-config\" {\n  # Must have bucket versioning enabled first\n  depends_on = [aws_s3_bucket_versioning.versioning]\n\n  bucket = aws_s3_bucket.versioning_bucket.id\n\n  rule {\n    id = \"config\"\n\n    filter {\n      prefix = \"config/\"\n    }\n\n    noncurrent_version_expiration {\n      noncurrent_days = 90\n    }\n\n    noncurrent_version_transition {\n      noncurrent_days = 30\n      storage_class   = \"STANDARD_IA\"\n    }\n\n    noncurrent_version_transition {\n      noncurrent_days = 60\n      storage_class   = \"GLACIER\"\n    }\n\n    status = \"Enabled\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'bucket', label: 'Bucket', type: 'string', required: true, description: 'Name of the source S3 bucket you want Amazon S3 to monitor.' },
            { name: 'rule', label: 'Rule', type: 'string', required: true, description: 'JSON list of rules' }
        ]
    },
    'aws-s3-bucket-website-configuration': {
        type: 'aws-s3-bucket-website-configuration',
        label: 'Website Config',
        category: 'S3',
        service: 'S3',
        icon: 'aws-s3',
        color: '#22c55e',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/s3_bucket_website_configuration',
        examples: [
            {
                "name": "With `routing_rule` configured",
                "code_block": "resource \"aws_s3_bucket_website_configuration\" \"example\" {\n  bucket = aws_s3_bucket.example.id\n\n  index_document {\n    suffix = \"index.html\"\n  }\n\n  error_document {\n    key = \"error.html\"\n  }\n\n  routing_rule {\n    condition {\n      key_prefix_equals = \"docs/\"\n    }\n    redirect {\n      replace_key_prefix_with = \"documents/\"\n    }\n  }\n}"
            },
            {
                "name": "With `routing_rules` configured",
                "code_block": "resource \"aws_s3_bucket_website_configuration\" \"example\" {\n  bucket = aws_s3_bucket.example.id\n\n  index_document {\n    suffix = \"index.html\"\n  }\n\n  error_document {\n    key = \"error.html\"\n  }\n\n  routing_rules = <<EOF\n[{\n    \"Condition\": {\n        \"KeyPrefixEquals\": \"docs/\"\n    },\n    \"Redirect\": {\n        \"ReplaceKeyPrefixWith\": \"\"\n    }\n}]\nEOF\n}"
            }
        ],
        fields: [
            { name: 'bucket', label: 'Bucket', type: 'string', required: true },
            { name: 'index_document', label: 'Index Document', type: 'string', required: false },
            { name: 'error_document', label: 'Error Document', type: 'string', required: false }
        ]
    },
    'aws-s3-bucket-cors-configuration': {
        type: 'aws-s3-bucket-cors-configuration',
        label: 'CORS Config',
        category: 'S3',
        service: 'S3',
        icon: 'aws-s3',
        color: '#22c55e',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/s3_bucket_cors_configuration',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_s3_bucket\" \"example\" {\n  bucket = \"mybucket\"\n}\n\nresource \"aws_s3_bucket_cors_configuration\" \"example\" {\n  bucket = aws_s3_bucket.example.id\n\n  cors_rule {\n    allowed_headers = [\"*\"]\n    allowed_methods = [\"PUT\", \"POST\"]\n    allowed_origins = [\"https://s3-website-test.hashicorp.com\"]\n    expose_headers  = [\"ETag\"]\n    max_age_seconds = 3000\n  }\n\n  cors_rule {\n    allowed_methods = [\"GET\"]\n    allowed_origins = [\"*\"]\n  }\n}"
            }
        ],
        fields: [
            { name: 'bucket', label: 'Bucket', type: 'string', required: true },
            { name: 'cors_rule', label: 'CORS Rule', type: 'string', required: true, description: 'JSON list of rules' }
        ]
    },
    'aws-s3-object': {
        type: 'aws-s3-object',
        label: 'S3 Object',
        category: 'S3',
        service: 'S3',
        icon: 'aws-s3',
        color: '#22c55e',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/s3_object',
        examples: [
            {
                "name": "Uploading a file to a bucket",
                "code_block": "resource \"aws_s3_object\" \"object\" {\n  bucket = \"your_bucket_name\"\n  key    = \"new_object_key\"\n  source = \"path/to/file\"\n\n  # The filemd5() function is available in Terraform 0.11.12 and later\n  # For Terraform 0.11.11 and earlier, use the md5() function and the file() function:\n  # etag = \"${md5(file(\"path/to/file\"))}\"\n  etag = filemd5(\"path/to/file\")\n}"
            },
            {
                "name": "Encrypting with KMS Key",
                "code_block": "resource \"aws_kms_key\" \"examplekms\" {\n  description             = \"KMS key 1\"\n  deletion_window_in_days = 7\n}\n\nresource \"aws_s3_bucket\" \"examplebucket\" {\n  bucket = \"examplebuckettftest\"\n}\n\nresource \"aws_s3_bucket_acl\" \"example\" {\n  bucket = aws_s3_bucket.examplebucket.id\n  acl    = \"private\"\n}\n\nresource \"aws_s3_object\" \"example\" {\n  key        = \"someobject\"\n  bucket     = aws_s3_bucket.examplebucket.id\n  source     = \"index.html\"\n  kms_key_id = aws_kms_key.examplekms.arn\n}"
            },
            {
                "name": "Server Side Encryption with S3 Default Master Key",
                "code_block": "resource \"aws_s3_bucket\" \"examplebucket\" {\n  bucket = \"examplebuckettftest\"\n}\n\nresource \"aws_s3_bucket_acl\" \"example\" {\n  bucket = aws_s3_bucket.examplebucket.id\n  acl    = \"private\"\n}\n\nresource \"aws_s3_object\" \"example\" {\n  key                    = \"someobject\"\n  bucket                 = aws_s3_bucket.examplebucket.id\n  source                 = \"index.html\"\n  server_side_encryption = \"aws:kms\"\n}"
            },
            {
                "name": "Server Side Encryption with AWS-Managed Key",
                "code_block": "resource \"aws_s3_bucket\" \"examplebucket\" {\n  bucket = \"examplebuckettftest\"\n}\n\nresource \"aws_s3_bucket_acl\" \"example\" {\n  bucket = aws_s3_bucket.examplebucket.id\n  acl    = \"private\"\n}\n\nresource \"aws_s3_object\" \"example\" {\n  key                    = \"someobject\"\n  bucket                 = aws_s3_bucket.examplebucket.id\n  source                 = \"index.html\"\n  server_side_encryption = \"AES256\"\n}"
            },
            {
                "name": "S3 Object Lock",
                "code_block": "resource \"aws_s3_bucket\" \"examplebucket\" {\n  bucket = \"examplebuckettftest\"\n\n  object_lock_enabled = true\n}\n\nresource \"aws_s3_bucket_acl\" \"example\" {\n  bucket = aws_s3_bucket.examplebucket.id\n  acl    = \"private\"\n}\n\nresource \"aws_s3_bucket_versioning\" \"example\" {\n  bucket = aws_s3_bucket.examplebucket.id\n  versioning_configuration {\n    status = \"Enabled\"\n  }\n}\n\nresource \"aws_s3_object\" \"examplebucket_object\" {\n  # Must have bucket versioning enabled first\n  depends_on = [aws_s3_bucket_versioning.example]\n\n  key    = \"someobject\"\n  bucket = aws_s3_bucket.examplebucket.id\n  source = \"important.txt\"\n\n  object_lock_legal_hold_status = \"ON\"\n  object_lock_mode              = \"GOVERNANCE\"\n  object_lock_retain_until_date = \"2021-12-31T23:59:60Z\"\n\n  force_destroy = true\n}"
            },
            {
                "name": "Ignoring Provider `default_tags`",
                "code_block": "resource \"aws_s3_bucket\" \"examplebucket\" {\n  bucket = \"examplebuckettftest\"\n}\n\nresource \"aws_s3_object\" \"examplebucket_object\" {\n  key    = \"someobject\"\n  bucket = aws_s3_bucket.examplebucket.id\n  source = \"important.txt\"\n\n  tags = {\n    Env = \"test\"\n  }\n\n  override_provider {\n    default_tags {\n      tags = {}\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'bucket', label: 'Bucket', type: 'string', required: true, description: 'Name of the bucket to put the file in. Alternatively, an [S3 access point](https://docs.aws.amazon.com/AmazonS3/latest/dev/using-access-points.html) ARN can be specified.' },
            { name: 'key', label: 'Key', type: 'string', required: true, description: 'Name of the object once it is in the bucket.' },
            { name: 'source', label: 'Source', type: 'string', required: false },
            { name: 'content', label: 'Content', type: 'string', required: false }
        ]
    },
    'aws-iam-group': {
        type: 'aws-iam-group',
        label: 'IAM Group',
        category: 'Iam',
        service: 'Iam',
        icon: 'aws-iam-user', // Reusing user icon or similar
        color: '#ef4444',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/iam_group',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_iam_group\" \"developers\" {\n  name = \"developers\"\n  path = \"/users/\"\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Group Name', type: 'string', required: true, description: 'The group\'s name. The name must consist of upper and lowercase alphanumeric characters with no spaces. You can also include any of the following characters: `=,.@-_.`. Group names are not distinguished by case. For example, you cannot create groups named both "ADMINS" and "admins".' },
            { name: 'path', label: 'Path', type: 'string', required: false, defaultValue: '/' }
        ]
    },
    'aws-iam-role-policy-attachment': {
        type: 'aws-iam-role-policy-attachment',
        label: 'Role Policy Attachment',
        category: 'Iam',
        service: 'Iam',
        icon: 'aws-iam-role',
        color: '#ef4444',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/iam_role_policy_attachment',
        examples: [
            {
                "name": "Example 1",
                "code_block": "data \"aws_iam_policy_document\" \"assume_role\" {\n  statement {\n    effect = \"Allow\"\n\n    principals {\n      type        = \"Service\"\n      identifiers = [\"ec2.amazonaws.com\"]\n    }\n\n    actions = [\"sts:AssumeRole\"]\n  }\n}\n\nresource \"aws_iam_role\" \"role\" {\n  name               = \"test-role\"\n  assume_role_policy = data.aws_iam_policy_document.assume_role.json\n}\n\ndata \"aws_iam_policy_document\" \"policy\" {\n  statement {\n    effect    = \"Allow\"\n    actions   = [\"ec2:Describe*\"]\n    resources = [\"*\"]\n  }\n}\n\nresource \"aws_iam_policy\" \"policy\" {\n  name        = \"test-policy\"\n  description = \"A test policy\"\n  policy      = data.aws_iam_policy_document.policy.json\n}\n\nresource \"aws_iam_role_policy_attachment\" \"test-attach\" {\n  role       = aws_iam_role.role.name\n  policy_arn = aws_iam_policy.policy.arn\n}"
            }
        ],
        fields: [
            { name: 'role', label: 'Role', type: 'string', required: true },
            { name: 'policy_arn', label: 'Policy ARN', type: 'string', required: true }
        ]
    },
    'aws-iam-instance-profile': {
        type: 'aws-iam-instance-profile',
        label: 'Instance Profile',
        category: 'Iam',
        service: 'Iam',
        icon: 'aws-iam-role',
        color: '#ef4444',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/iam_instance_profile',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_iam_instance_profile\" \"test_profile\" {\n  name = \"test_profile\"\n  role = aws_iam_role.role.name\n}\n\ndata \"aws_iam_policy_document\" \"assume_role\" {\n  statement {\n    effect = \"Allow\"\n\n    principals {\n      type        = \"Service\"\n      identifiers = [\"ec2.amazonaws.com\"]\n    }\n\n    actions = [\"sts:AssumeRole\"]\n  }\n}\n\nresource \"aws_iam_role\" \"role\" {\n  name               = \"test_role\"\n  path               = \"/\"\n  assume_role_policy = data.aws_iam_policy_document.assume_role.json\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true },
            { name: 'role', label: 'Role', type: 'string', required: true, description: 'Name of the role to add to the profile.' }
        ]
    },

    // Application
    'aws-sqs-queue': {
        type: 'aws-sqs-queue',
        label: 'SQS Queue',
        category: 'Sqs',
        service: 'Sqs',
        icon: 'aws-sqs-queue',
        color: '#f43f5e',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/sqs_queue',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_sqs_queue\" \"terraform_queue\" {\n  name                      = \"terraform-example-queue\"\n  delay_seconds             = 90\n  max_message_size          = 2048\n  message_retention_seconds = 86400\n  receive_wait_time_seconds = 10\n  redrive_policy = jsonencode({\n    deadLetterTargetArn = aws_sqs_queue.terraform_queue_deadletter.arn\n    maxReceiveCount     = 4\n  })\n\n  tags = {\n    Environment = \"production\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Queue Name', type: 'string', required: false, description: 'Name of the queue. Queue names must be made up of only uppercase and lowercase ASCII letters, numbers, underscores, and hyphens, and must be between 1 and 80 characters long. For a FIFO (first-in-first-out) queue, the name must end with the `.fifo` suffix. If omitted, Terraform will assign a random, unique name. Conflicts with `name_prefix`.' },
            { name: 'delay_seconds', label: 'Delay Seconds', type: 'number', required: false, defaultValue: 0, description: 'Time in seconds that the delivery of all messages in the queue will be delayed. An integer from 0 to 900 (15 minutes). The default for this attribute is 0 seconds.' },
            { name: 'max_message_size', label: 'Max Message Size', type: 'number', required: false, defaultValue: 262144, description: 'Limit of how many bytes a message can contain before Amazon SQS rejects it. An integer from 1024 bytes (1 KiB) up to 1048576 bytes (1024 KiB). The default for this attribute is 262144 (256 KiB).' },
            { name: 'message_retention_seconds', label: 'Message Retention', type: 'number', required: false, defaultValue: 345600, description: 'Number of seconds Amazon SQS retains a message. Integer representing seconds, from 60 (1 minute) to 1209600 (14 days). The default for this attribute is 345600 (4 days).' },
            { name: 'receive_wait_time_seconds', label: 'Receive Wait Time', type: 'number', required: false, defaultValue: 0, description: 'Time for which a ReceiveMessage call will wait for a message to arrive (long polling) before returning. An integer from 0 to 20 (seconds). The default for this attribute is 0, meaning that the call will return immediately.' },
            { name: 'fifo_queue', label: 'FIFO Queue', type: 'boolean', required: false, defaultValue: false, description: 'Boolean designating a FIFO queue. If not set, it defaults to `false` making it standard.' },
            { name: 'content_based_deduplication', label: 'Content Deduplication', type: 'boolean', required: false, defaultValue: false, description: 'Enables content-based deduplication for FIFO queues. For more information, see the [related documentation](http://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues.html#FIFO-queues-exactly-once-processing).' },
            { name: 'redrive_policy', label: 'Redrive Policy', type: 'string', required: false, description: 'JSON redrive policy' }
        ]
    },
    'aws-sqs-queue-policy': {
        type: 'aws-sqs-queue-policy',
        label: 'SQS Queue Policy',
        category: 'Sqs',
        service: 'Sqs',
        icon: 'aws-sqs-queue',
        color: '#f43f5e',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/sqs_queue_policy',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_sqs_queue\" \"q\" {\n  name = \"examplequeue\"\n}\n\ndata \"aws_iam_policy_document\" \"test\" {\n  statement {\n    sid    = \"First\"\n    effect = \"Allow\"\n\n    principals {\n      type        = \"*\"\n      identifiers = [\"*\"]\n    }\n\n    actions   = [\"sqs:SendMessage\"]\n    resources = [aws_sqs_queue.q.arn]\n\n    condition {\n      test     = \"ArnEquals\"\n      variable = \"aws:SourceArn\"\n      values   = [aws_sns_topic.example.arn]\n    }\n  }\n}\n\nresource \"aws_sqs_queue_policy\" \"test\" {\n  queue_url = aws_sqs_queue.q.id\n  policy    = data.aws_iam_policy_document.test.json\n}"
            },
            {
                "name": "Timeout Problems Creating/Updating",
                "code_block": "resource \"aws_s3_bucket\" \"example\" {\n  bucket = \"brodobaggins\"\n}\n\nresource \"aws_sqs_queue\" \"example\" {\n  name = \"be-giant\"\n}\n\nresource \"aws_sqs_queue_policy\" \"example\" {\n  queue_url = aws_sqs_queue.example.id\n\n  policy = jsonencode({\n    Version = \"2012-10-17\" # !! Important !!\n    Statement = [{\n      Sid    = \"Cejuwdam\"\n      Effect = \"Allow\"\n      Principal = {\n        Service = \"s3.amazonaws.com\"\n      }\n      Action   = \"SQS:SendMessage\"\n      Resource = aws_sqs_queue.example.arn\n      Condition = {\n        ArnLike = {\n          \"aws:SourceArn\" = aws_s3_bucket.example.arn\n        }\n      }\n    }]\n  })\n}"
            }
        ],
        fields: [
            { name: 'queue_url', label: 'Queue URL', type: 'string', required: true, description: 'URL of the SQS Queue to which to attach the policy.' },
            { name: 'policy', label: 'Policy JSON', type: 'string', required: true, description: 'JSON policy for the SQS queue. For more information about building AWS IAM policy documents with Terraform, see the [AWS IAM Policy Document Guide](https://learn.hashicorp.com/terraform/aws/iam-policy). Ensure that `Version = "2012-10-17"` is set in the policy or AWS may hang in creating the queue.' }
        ]
    },
    'aws-sns-topic': {
        type: 'aws-sns-topic',
        label: 'SNS Topic',
        category: 'Sns',
        service: 'Sns',
        icon: 'aws-sns-topic',
        color: '#f43f5e',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/sns_topic',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_sns_topic\" \"user_updates\" {\n  name = \"user-updates-topic\"\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Topic Name', type: 'string', required: false, description: 'The name of the topic. Topic names must be made up of only uppercase and lowercase ASCII letters, numbers, underscores, and hyphens, and must be between 1 and 256 characters long. For a FIFO (first-in-first-out) topic, the name must end with the `.fifo` suffix. If omitted, Terraform will assign a random, unique name. Conflicts with `name_prefix`' },
            { name: 'display_name', label: 'Display Name', type: 'string', required: false, description: 'The display name for the topic' },
            { name: 'fifo_topic', label: 'FIFO Topic', type: 'boolean', required: false, defaultValue: false, description: 'Boolean indicating whether or not to create a FIFO (first-in-first-out) topic. FIFO topics can\'t deliver messages to customer managed endpoints, such as email addresses, mobile apps, SMS, or HTTP(S) endpoints. These endpoint types aren\'t guaranteed to preserve strict message ordering. Default is `false`.' },
            { name: 'content_based_deduplication', label: 'Content Deduplication', type: 'boolean', required: false, defaultValue: false, description: 'Enables content-based deduplication for FIFO topics. For more information, see the [related documentation](https://docs.aws.amazon.com/sns/latest/dg/fifo-message-dedup.html)' },
            { name: 'kms_master_key_id', label: 'KMS Key ID', type: 'string', required: false, description: 'The ID of an AWS-managed customer master key (CMK) for Amazon SNS or a custom CMK. For more information, see [Key Terms](https://docs.aws.amazon.com/sns/latest/dg/sns-server-side-encryption.html#sse-key-terms)' }
        ]
    },
    'aws-sns-topic-subscription': {
        type: 'aws-sns-topic-subscription',
        label: 'SNS Subscription',
        category: 'Sns',
        service: 'Sns',
        icon: 'aws-sns-topic',
        color: '#f43f5e',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/sns_topic_subscription',
        examples: [
            {
                "name": "Basic usage",
                "code_block": "resource \"aws_sns_topic\" \"user_updates\" {\n  name = \"user-updates-topic\"\n}\n\nresource \"aws_sqs_queue\" \"user_updates_queue\" {\n  name   = \"user-updates-queue\"\n  policy = data.aws_iam_policy_document.sqs_queue_policy.json\n}\n\nresource \"aws_sns_topic_subscription\" \"user_updates_sqs_target\" {\n  topic_arn = aws_sns_topic.user_updates.arn\n  protocol  = \"sqs\"\n  endpoint  = aws_sqs_queue.user_updates_queue.arn\n}\n\ndata \"aws_iam_policy_document\" \"sqs_queue_policy\" {\n  policy_id = \"arn:aws:sqs:us-west-2:123456789012:user_updates_queue/SQSDefaultPolicy\"\n\n  statement {\n    sid    = \"user_updates_sqs_target\"\n    effect = \"Allow\"\n\n    principals {\n      type        = \"Service\"\n      identifiers = [\"sns.amazonaws.com\"]\n    }\n\n    actions = [\n      \"SQS:SendMessage\",\n    ]\n\n    resources = [\n      \"arn:aws:sqs:us-west-2:123456789012:user-updates-queue\",\n    ]\n\n    condition {\n      test     = \"ArnEquals\"\n      variable = \"aws:SourceArn\"\n\n      values = [\n        aws_sns_topic.user_updates.arn,\n      ]\n    }\n  }\n}"
            },
            {
                "name": "Example Cross-account Subscription",
                "code_block": "variable \"sns\" {\n  default = {\n    account-id   = \"111111111111\"\n    role-name    = \"service/service-hashicorp-terraform\"\n    name         = \"example-sns-topic\"\n    display_name = \"example\"\n    region       = \"us-west-1\"\n  }\n}\n\nvariable \"sqs\" {\n  default = {\n    account-id = \"222222222222\"\n    role-name  = \"service/service-hashicorp-terraform\"\n    name       = \"example-sqs-queue\"\n    region     = \"us-east-1\"\n  }\n}\n\ndata \"aws_iam_policy_document\" \"sns_topic_policy\" {\n  policy_id = \"__default_policy_ID\"\n\n  statement {\n    actions = [\n      \"SNS:Subscribe\",\n      \"SNS:SetTopicAttributes\",\n      \"SNS:RemovePermission\",\n      \"SNS:Publish\",\n      \"SNS:ListSubscriptionsByTopic\",\n      \"SNS:GetTopicAttributes\",\n      \"SNS:DeleteTopic\",\n      \"SNS:AddPermission\",\n    ]\n\n    condition {\n      test     = \"StringEquals\"\n      variable = \"AWS:SourceOwner\"\n\n      values = [\n        var.sns[\"account-id\"],\n      ]\n    }\n\n    effect = \"Allow\"\n\n    principals {\n      type        = \"AWS\"\n      identifiers = [\"*\"]\n    }\n\n    resources = [\n      \"arn:aws:sns:${var.sns[\"region\"]}:${var.sns[\"account-id\"]}:${var.sns[\"name\"]}\",\n    ]\n\n    sid = \"__default_statement_ID\"\n  }\n\n  statement {\n    actions = [\n      \"SNS:Subscribe\",\n      \"SNS:Receive\",\n    ]\n\n    condition {\n      test     = \"StringLike\"\n      variable = \"SNS:Endpoint\"\n\n      values = [\n        \"arn:aws:sqs:${var.sqs[\"region\"]}:${var.sqs[\"account-id\"]}:${var.sqs[\"name\"]}\",\n      ]\n    }\n\n    effect = \"Allow\"\n\n    principals {\n      type        = \"AWS\"\n      identifiers = [\"*\"]\n    }\n\n    resources = [\n      \"arn:aws:sns:${var.sns[\"region\"]}:${var.sns[\"account-id\"]}:${var.sns[\"name\"]}\",\n    ]\n\n    sid = \"__console_sub_0\"\n  }\n}\n\ndata \"aws_iam_policy_document\" \"sqs_queue_policy\" {\n  policy_id = \"arn:aws:sqs:${var.sqs[\"region\"]}:${var.sqs[\"account-id\"]}:${var.sqs[\"name\"]}/SQSDefaultPolicy\"\n\n  statement {\n    sid    = \"example-sns-topic\"\n    effect = \"Allow\"\n\n    principals {\n      type        = \"AWS\"\n      identifiers = [\"*\"]\n    }\n\n    actions = [\n      \"SQS:SendMessage\",\n    ]\n\n    resources = [\n      \"arn:aws:sqs:${var.sqs[\"region\"]}:${var.sqs[\"account-id\"]}:${var.sqs[\"name\"]}\",\n    ]\n\n    condition {\n      test     = \"ArnEquals\"\n      variable = \"aws:SourceArn\"\n\n      values = [\n        \"arn:aws:sns:${var.sns[\"region\"]}:${var.sns[\"account-id\"]}:${var.sns[\"name\"]}\",\n      ]\n    }\n  }\n}\n\n# provider to manage SNS topics\nprovider \"aws\" {\n  alias  = \"sns\"\n  region = var.sns[\"region\"]\n\n  assume_role {\n    role_arn     = \"arn:aws:iam::${var.sns[\"account-id\"]}:role/${var.sns[\"role-name\"]}\"\n    session_name = \"sns-${var.sns[\"region\"]}\"\n  }\n}\n\n# provider to manage SQS queues\nprovider \"aws\" {\n  alias  = \"sqs\"\n  region = var.sqs[\"region\"]\n\n  assume_role {\n    role_arn     = \"arn:aws:iam::${var.sqs[\"account-id\"]}:role/${var.sqs[\"role-name\"]}\"\n    session_name = \"sqs-${var.sqs[\"region\"]}\"\n  }\n}\n\n# provider to subscribe SQS to SNS (using the SQS account but the SNS region)\nprovider \"aws\" {\n  alias  = \"sns2sqs\"\n  region = var.sns[\"region\"]\n\n  assume_role {\n    role_arn     = \"arn:aws:iam::${var.sqs[\"account-id\"]}:role/${var.sqs[\"role-name\"]}\"\n    session_name = \"sns2sqs-${var.sns[\"region\"]}\"\n  }\n}\n\nresource \"aws_sns_topic\" \"sns_topic\" {\n  provider     = aws.sns\n  name         = var.sns[\"name\"]\n  display_name = var.sns[\"display_name\"]\n  policy       = data.aws_iam_policy_document.sns_topic_policy.json\n}\n\nresource \"aws_sqs_queue\" \"sqs_queue\" {\n  provider = aws.sqs\n  name     = var.sqs[\"name\"]\n  policy   = data.aws_iam_policy_document.sqs_queue_policy.json\n}\n\nresource \"aws_sns_topic_subscription\" \"sns_topic\" {\n  provider  = aws.sns2sqs\n  topic_arn = aws_sns_topic.sns_topic.arn\n  protocol  = \"sqs\"\n  endpoint  = aws_sqs_queue.sqs_queue.arn\n}"
            },
            {
                "name": "Example with Delivery Policy",
                "code_block": "resource \"aws_sns_topic_subscription\" \"example_with_delivery_policy\" {\n  topic_arn            = \"arn:aws:sns:us-west-2:123456789012:my-topic\"\n  protocol             = \"https\"\n  endpoint             = \"https://example.com/endpoint\"\n  raw_message_delivery = true\n\n  delivery_policy = <<EOF\n{\n  \"healthyRetryPolicy\": {\n    \"minDelayTarget\": 20,\n    \"maxDelayTarget\": 20,\n    \"numRetries\": 3,\n    \"numMaxDelayRetries\": 0,\n    \"numNoDelayRetries\": 0,\n    \"numMinDelayRetries\": 0,\n    \"backoffFunction\": \"linear\"\n  },\n  \"sicklyRetryPolicy\": null,\n  \"throttlePolicy\": null,\n  \"requestPolicy\": {\n    \"headerContentType\": \"text/plain; application/json\"\n  },\n  \"guaranteed\": false\n}\nEOF\n}"
            }
        ],
        fields: [
            { name: 'topic_arn', label: 'Topic ARN', type: 'string', required: true, description: 'ARN of the SNS topic to subscribe to.' },
            { name: 'protocol', label: 'Protocol', type: 'select', required: true, options: ['sqs', 'lambda', 'email', 'http', 'https', 'sms'], defaultValue: 'sqs', description: 'Protocol to use. Valid values are: `sqs`, `sms`, `lambda`, `firehose`, and `application`. Protocols `email`, `email-json`, `http` and `https` are also valid but partially supported. See details below.' },
            { name: 'endpoint', label: 'Endpoint', type: 'string', required: true, description: 'Endpoint to send data to. The contents vary with the protocol. See details below.' },
            { name: 'filter_policy', label: 'Filter Policy', type: 'string', required: false, description: 'JSON filter policy' }
        ]
    },

    // Route53
    'aws-route53-zone': {
        type: 'aws-route53-zone',
        label: 'Route53 Zone',
        category: 'Route53',
        service: 'Route53',
        icon: 'aws-route53',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/route53_zone',
        examples: [
            {
                "name": "Public Zone",
                "code_block": "resource \"aws_route53_zone\" \"primary\" {\n  name = \"example.com\"\n}"
            },
            {
                "name": "Public Subdomain Zone",
                "code_block": "resource \"aws_route53_zone\" \"main\" {\n  name = \"example.com\"\n}\n\nresource \"aws_route53_zone\" \"dev\" {\n  name = \"dev.example.com\"\n\n  tags = {\n    Environment = \"dev\"\n  }\n}\n\nresource \"aws_route53_record\" \"dev-ns\" {\n  zone_id = aws_route53_zone.main.zone_id\n  name    = \"dev.example.com\"\n  type    = \"NS\"\n  ttl     = \"30\"\n  records = aws_route53_zone.dev.name_servers\n}"
            },
            {
                "name": "Private Zone",
                "code_block": "resource \"aws_vpc\" \"primary\" {\n  cidr_block           = \"10.6.0.0/16\"\n  enable_dns_hostnames = true\n  enable_dns_support   = true\n}\n\nresource \"aws_vpc\" \"secondary\" {\n  cidr_block           = \"10.7.0.0/16\"\n  enable_dns_hostnames = true\n  enable_dns_support   = true\n}\n\nresource \"aws_route53_zone\" \"private\" {\n  name = \"example.com\"\n\n  vpc {\n    vpc_id = aws_vpc.primary.id\n  }\n\n  # Add multiple `vpc` blocks to associate additional VPCs\n  vpc {\n    vpc_id = aws_vpc.secondary.id\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Domain Name', type: 'string', required: true, description: 'This is the name of the hosted zone.' },
            { name: 'vpc', label: 'VPC Config', type: 'string', required: false, description: 'JSON object for private zone VPC association' },
            { name: 'comment', label: 'Comment', type: 'string', required: false, description: 'A comment for the hosted zone. Defaults to \'Managed by Terraform\'.' },
            { name: 'force_destroy', label: 'Force Destroy', type: 'boolean', required: false, defaultValue: false, description: 'Whether to destroy all records (possibly managed outside of Terraform) in the zone when destroying the zone.' },
            { name: 'tags', label: 'Tags', type: 'string', required: false, description: 'JSON object of tags' }
        ]
    },
    'aws-route53-record': {
        type: 'aws-route53-record',
        label: 'Route53 Record',
        category: 'Route53',
        service: 'Route53',
        icon: 'aws-route53',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/route53_record',
        examples: [
            {
                "name": "Simple routing policy",
                "code_block": "resource \"aws_route53_record\" \"www\" {\n  zone_id = aws_route53_zone.primary.zone_id\n  name    = \"www.example.com\"\n  type    = \"A\"\n  ttl     = 300\n  records = [aws_eip.lb.public_ip]\n}"
            },
            {
                "name": "Weighted routing policy",
                "code_block": "resource \"aws_route53_record\" \"www-dev\" {\n  zone_id = aws_route53_zone.primary.zone_id\n  name    = \"www\"\n  type    = \"CNAME\"\n  ttl     = 5\n\n  weighted_routing_policy {\n    weight = 10\n  }\n\n  set_identifier = \"dev\"\n  records        = [\"dev.example.com\"]\n}\n\nresource \"aws_route53_record\" \"www-live\" {\n  zone_id = aws_route53_zone.primary.zone_id\n  name    = \"www\"\n  type    = \"CNAME\"\n  ttl     = 5\n\n  weighted_routing_policy {\n    weight = 90\n  }\n\n  set_identifier = \"live\"\n  records        = [\"live.example.com\"]\n}"
            },
            {
                "name": "Geoproximity routing policy",
                "code_block": "resource \"aws_route53_record\" \"www\" {\n  zone_id = aws_route53_zone.primary.zone_id\n  name    = \"www.example.com\"\n  type    = \"CNAME\"\n  ttl     = 300\n  geoproximity_routing_policy {\n    coordinates {\n      latitude  = \"49.22\"\n      longitude = \"-74.01\"\n    }\n  }\n  set_identifier = \"dev\"\n  records        = [\"dev.example.com\"]\n}"
            },
            {
                "name": "Alias record",
                "code_block": "resource \"aws_elb\" \"main\" {\n  name               = \"foobar-terraform-elb\"\n  availability_zones = [\"us-east-1c\"]\n\n  listener {\n    instance_port     = 80\n    instance_protocol = \"http\"\n    lb_port           = 80\n    lb_protocol       = \"http\"\n  }\n}\n\nresource \"aws_route53_record\" \"www\" {\n  zone_id = aws_route53_zone.primary.zone_id\n  name    = \"example.com\"\n  type    = \"A\"\n\n  alias {\n    name                   = aws_elb.main.dns_name\n    zone_id                = aws_elb.main.zone_id\n    evaluate_target_health = true\n  }\n}"
            },
            {
                "name": "Alias record for AWS Global Accelerator",
                "code_block": "resource \"aws_globalaccelerator_accelerator\" \"main\" {\n  name            = \"foobar-terraform-accelerator\"\n  enabled         = true\n  ip_address_type = \"IPV4\"\n}\n\nresource \"aws_route53_record\" \"www\" {\n  zone_id = aws_route53_zone.primary.zone_id\n  name    = \"example.com\"\n  type    = \"A\"\n\n  alias {\n    name                   = aws_globalaccelerator_accelerator.main.dns_name\n    zone_id                = aws_globalaccelerator_accelerator.main.hosted_zone_id\n    evaluate_target_health = false\n  }\n}"
            },
            {
                "name": "NS and SOA Record Management",
                "code_block": "resource \"aws_route53_zone\" \"example\" {\n  name = \"test.example.com\"\n}\n\nresource \"aws_route53_record\" \"example\" {\n  allow_overwrite = true\n  name            = \"test.example.com\"\n  ttl             = 172800\n  type            = \"NS\"\n  zone_id         = aws_route53_zone.example.zone_id\n\n  records = [\n    aws_route53_zone.example.name_servers[0],\n    aws_route53_zone.example.name_servers[1],\n    aws_route53_zone.example.name_servers[2],\n    aws_route53_zone.example.name_servers[3],\n  ]\n}"
            }
        ],
        fields: [
            { name: 'zone_id', label: 'Zone ID', type: 'string', required: true, description: 'The ID of the hosted zone to contain this record.' },
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The name of the record.' },
            { name: 'type', label: 'Type', type: 'select', required: true, options: ['A', 'AAAA', 'CNAME', 'MX', 'NS', 'PTR', 'SOA', 'SRV', 'TXT'], defaultValue: 'A', description: 'The record type. Valid values are `A`, `AAAA`, `CAA`, `CNAME`, `DS`, `HTTPS`, `MX`, `NAPTR`, `NS`, `PTR`, `SOA`, `SPF`, `SRV`, `SSHFP`, `SVCB`, `TLSA`, and `TXT`.' },
            { name: 'ttl', label: 'TTL', type: 'number', required: false, defaultValue: 300 },
            { name: 'records', label: 'Records', type: 'string', required: false, description: 'List of records' },
            { name: 'alias', label: 'Alias', type: 'string', required: false, description: 'JSON object for alias' }
        ]
    },
    'aws-route53-health-check': {
        type: 'aws-route53-health-check',
        label: 'Health Check',
        category: 'Route53',
        service: 'Route53',
        icon: 'aws-route53',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/route53_health_check',
        examples: [
            {
                "name": "Connectivity and HTTP Status Code Check",
                "code_block": "resource \"aws_route53_health_check\" \"example\" {\n  fqdn              = \"example.com\"\n  port              = 80\n  type              = \"HTTP\"\n  resource_path     = \"/\"\n  failure_threshold = \"5\"\n  request_interval  = \"30\"\n\n  tags = {\n    Name = \"tf-test-health-check\"\n  }\n}"
            },
            {
                "name": "Connectivity and String Matching Check",
                "code_block": "resource \"aws_route53_health_check\" \"example\" {\n  failure_threshold = \"5\"\n  fqdn              = \"example.com\"\n  port              = 443\n  request_interval  = \"30\"\n  resource_path     = \"/\"\n  search_string     = \"example\"\n  type              = \"HTTPS_STR_MATCH\"\n}"
            },
            {
                "name": "Aggregate Check",
                "code_block": "resource \"aws_route53_health_check\" \"parent\" {\n  type                   = \"CALCULATED\"\n  child_health_threshold = 1\n  child_healthchecks     = [aws_route53_health_check.child.id]\n\n  tags = {\n    Name = \"tf-test-calculated-health-check\"\n  }\n}"
            },
            {
                "name": "CloudWatch Alarm Check",
                "code_block": "resource \"aws_cloudwatch_metric_alarm\" \"foobar\" {\n  alarm_name          = \"terraform-test-foobar5\"\n  comparison_operator = \"GreaterThanOrEqualToThreshold\"\n  evaluation_periods  = \"2\"\n  metric_name         = \"CPUUtilization\"\n  namespace           = \"AWS/EC2\"\n  period              = \"120\"\n  statistic           = \"Average\"\n  threshold           = \"80\"\n  alarm_description   = \"This metric monitors ec2 cpu utilization\"\n}\n\nresource \"aws_route53_health_check\" \"foo\" {\n  type                            = \"CLOUDWATCH_METRIC\"\n  cloudwatch_alarm_name           = aws_cloudwatch_metric_alarm.foobar.alarm_name\n  cloudwatch_alarm_region         = \"us-west-2\"\n  insufficient_data_health_status = \"Healthy\"\n}"
            },
            {
                "name": "CloudWatch Alarm Check With Triggers",
                "code_block": "resource \"aws_cloudwatch_metric_alarm\" \"example\" {\n  alarm_name          = \"example\"\n  comparison_operator = \"GreaterThanOrEqualToThreshold\"\n  evaluation_periods  = \"2\"\n  metric_name         = \"CPUUtilization\"\n  namespace           = \"AWS/EC2\"\n  period              = \"120\"\n  statistic           = \"Average\"\n  threshold           = \"80\"\n  alarm_description   = \"This metric monitors ec2 cpu utilization\"\n}\n\nresource \"aws_route53_health_check\" \"example\" {\n  type                            = \"CLOUDWATCH_METRIC\"\n  cloudwatch_alarm_name           = aws_cloudwatch_metric_alarm.example.alarm_name\n  cloudwatch_alarm_region         = \"us-west-2\"\n  insufficient_data_health_status = \"Healthy\"\n\n  triggers = {\n    threshold = aws_cloudwatch_metric_alarm.example.threshold\n  }\n}"
            }
        ],
        fields: [
            { name: 'fqdn', label: 'FQDN', type: 'string', required: false, description: 'The fully qualified domain name of the endpoint to be checked. If a value is set for `ip_address`, the value set for `fqdn` will be passed in the `Host` header.' },
            { name: 'port', label: 'Port', type: 'number', required: false, defaultValue: 80, description: 'The port of the endpoint to be checked.' },
            { name: 'type', label: 'Type', type: 'select', required: true, options: ['HTTP', 'HTTPS', 'HTTP_STR_MATCH', 'HTTPS_STR_MATCH', 'TCP', 'CALCULATED', 'CLOUDWATCH_METRIC'], defaultValue: 'HTTP', description: 'The protocol to use when performing health checks. Valid values are `HTTP`, `HTTPS`, `HTTP_STR_MATCH`, `HTTPS_STR_MATCH`, `TCP`, `CALCULATED`, `CLOUDWATCH_METRIC` and `RECOVERY_CONTROL`.' },
            { name: 'resource_path', label: 'Resource Path', type: 'string', required: false, defaultValue: '/', description: 'The path that you want Amazon Route 53 to request when performing health checks.' },
            { name: 'failure_threshold', label: 'Failure Threshold', type: 'number', required: false, defaultValue: 3, description: 'The number of consecutive health checks that an endpoint must pass or fail.' },
            { name: 'request_interval', label: 'Request Interval', type: 'number', required: false, defaultValue: 30, description: 'The number of seconds between the time that Amazon Route 53 gets a response from your endpoint and the time that it sends the next health-check request.' }
        ]
    },
    // Generic Resource
    'aws-generic': {
        type: 'aws-generic',
        label: 'Generic Resource',
        category: 'Other',
        service: 'Other',
        icon: 'aws-cloudformation',
        color: '#64748b',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs',
        fields: [
            { name: 'terraform_type', label: 'Terraform Type', type: 'string', required: true, placeholder: 'e.g. aws_app_mesh_mesh' },
            { name: 'resource_name', label: 'Resource Name', type: 'string', required: true, placeholder: 'my_resource' },
            { name: 'config_json', label: 'Configuration (JSON)', type: 'string', required: true, description: 'JSON object of resource configuration', defaultValue: '{}' }
        ]
    },
    'aws-acm-certificate': {
        type: 'aws-acm-certificate',
        label: 'ACM Certificate',
        category: 'Acm',
        service: 'Acm',
        icon: 'aws-acm',
        color: '#667eea',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/acm_certificate',
        examples: [
            {
                "name": "Create Certificate",
                "code_block": "resource \"aws_acm_certificate\" \"cert\" {\n  domain_name       = \"example.com\"\n  validation_method = \"DNS\"\n\n  tags = {\n    Environment = \"test\"\n  }\n\n  lifecycle {\n    create_before_destroy = true\n  }\n}"
            },
            {
                "name": "Custom Domain Validation Options",
                "code_block": "resource \"aws_acm_certificate\" \"cert\" {\n  domain_name       = \"testing.example.com\"\n  validation_method = \"EMAIL\"\n\n  validation_option {\n    domain_name       = \"testing.example.com\"\n    validation_domain = \"example.com\"\n  }\n}"
            },
            {
                "name": "Existing Certificate Body Import",
                "code_block": "resource \"tls_private_key\" \"example\" {\n  algorithm = \"RSA\"\n}\n\nresource \"tls_self_signed_cert\" \"example\" {\n  key_algorithm   = \"RSA\"\n  private_key_pem = tls_private_key.example.private_key_pem\n\n  subject {\n    common_name  = \"example.com\"\n    organization = \"ACME Examples, Inc\"\n  }\n\n  validity_period_hours = 12\n\n  allowed_uses = [\n    \"key_encipherment\",\n    \"digital_signature\",\n    \"server_auth\",\n  ]\n}\n\nresource \"aws_acm_certificate\" \"cert\" {\n  private_key      = tls_private_key.example.private_key_pem\n  certificate_body = tls_self_signed_cert.example.cert_pem\n}"
            },
            {
                "name": "Referencing domain_validation_options With for_each Based Resources",
                "code_block": "resource \"aws_route53_record\" \"example\" {\n  for_each = {\n    for dvo in aws_acm_certificate.example.domain_validation_options : dvo.domain_name => {\n      name   = dvo.resource_record_name\n      record = dvo.resource_record_value\n      type   = dvo.resource_record_type\n    }\n  }\n\n  allow_overwrite = true\n  name            = each.value.name\n  records         = [each.value.record]\n  ttl             = 60\n  type            = each.value.type\n  zone_id         = aws_route53_zone.example.zone_id\n}"
            }
        ],
        fields: [
            { name: 'domain_name', label: 'Domain Name', type: 'string', required: true, description: 'Domain name for which the certificate should be issued' },
            { name: 'validation_method', label: 'Validation Method', type: 'select', required: true, options: ['DNS', 'EMAIL'], defaultValue: 'DNS', description: 'Which method to use for validation. `DNS` or `EMAIL` are valid. This parameter must not be set for certificates that were imported into ACM and then into Terraform.' },
            { name: 'subject_alternative_names', label: 'Alt Names', type: 'string', required: false, description: 'List of alternative domains' },
            { name: 'tags', label: 'Tags', type: 'string', required: false, description: 'JSON object of tags' }
        ]
    },
    'aws-acm-certificate-validation': {
        type: 'aws-acm-certificate-validation',
        label: 'Cert Validation',
        category: 'Acm',
        service: 'Acm',
        icon: 'aws-acm',
        color: '#667eea',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/acm_certificate_validation',
        examples: [
            {
                "name": "DNS Validation with Route 53",
                "code_block": "resource \"aws_acm_certificate\" \"example\" {\n  domain_name       = \"example.com\"\n  validation_method = \"DNS\"\n}\n\ndata \"aws_route53_zone\" \"example\" {\n  name         = \"example.com\"\n  private_zone = false\n}\n\nresource \"aws_route53_record\" \"example\" {\n  for_each = {\n    for dvo in aws_acm_certificate.example.domain_validation_options : dvo.domain_name => {\n      name   = dvo.resource_record_name\n      record = dvo.resource_record_value\n      type   = dvo.resource_record_type\n    }\n  }\n\n  allow_overwrite = true\n  name            = each.value.name\n  records         = [each.value.record]\n  ttl             = 60\n  type            = each.value.type\n  zone_id         = data.aws_route53_zone.example.zone_id\n}\n\nresource \"aws_acm_certificate_validation\" \"example\" {\n  certificate_arn         = aws_acm_certificate.example.arn\n  validation_record_fqdns = [for record in aws_route53_record.example : record.fqdn]\n}\n\nresource \"aws_lb_listener\" \"example\" {\n  # ... other configuration ...\n\n  certificate_arn = aws_acm_certificate_validation.example.certificate_arn\n}"
            },
            {
                "name": "Alternative Domains DNS Validation with Route 53",
                "code_block": "resource \"aws_acm_certificate\" \"example\" {\n  domain_name               = \"example.com\"\n  subject_alternative_names = [\"www.example.com\", \"example.org\"]\n  validation_method         = \"DNS\"\n}\n\ndata \"aws_route53_zone\" \"example_com\" {\n  name         = \"example.com\"\n  private_zone = false\n}\n\ndata \"aws_route53_zone\" \"example_org\" {\n  name         = \"example.org\"\n  private_zone = false\n}\n\nresource \"aws_route53_record\" \"example\" {\n  for_each = {\n    for dvo in aws_acm_certificate.example.domain_validation_options : dvo.domain_name => {\n      name    = dvo.resource_record_name\n      record  = dvo.resource_record_value\n      type    = dvo.resource_record_type\n      zone_id = dvo.domain_name == \"example.org\" ? data.aws_route53_zone.example_org.zone_id : data.aws_route53_zone.example_com.zone_id\n    }\n  }\n\n  allow_overwrite = true\n  name            = each.value.name\n  records         = [each.value.record]\n  ttl             = 60\n  type            = each.value.type\n  zone_id         = each.value.zone_id\n}\n\nresource \"aws_acm_certificate_validation\" \"example\" {\n  certificate_arn         = aws_acm_certificate.example.arn\n  validation_record_fqdns = [for record in aws_route53_record.example : record.fqdn]\n}\n\nresource \"aws_lb_listener\" \"example\" {\n  # ... other configuration ...\n\n  certificate_arn = aws_acm_certificate_validation.example.certificate_arn\n}"
            },
            {
                "name": "Email Validation",
                "code_block": "resource \"aws_acm_certificate\" \"example\" {\n  domain_name       = \"example.com\"\n  validation_method = \"EMAIL\"\n}\n\nresource \"aws_acm_certificate_validation\" \"example\" {\n  certificate_arn = aws_acm_certificate.example.arn\n}"
            }
        ],
        fields: [
            { name: 'certificate_arn', label: 'Certificate ARN', type: 'string', required: true, description: 'ARN of the certificate that is being validated.' },
            { name: 'validation_record_fqdns', label: 'Validation FQDNs', type: 'string', required: false, description: 'List of FQDNs' }
        ]
    },
    'aws-acmpca-certificate-authority': {
        type: 'aws-acmpca-certificate-authority',
        label: 'Private CA',
        category: 'Acmpca',
        service: 'Acmpca',
        icon: 'aws-acm-pca',
        color: '#667eea',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/acmpca_certificate_authority',
        examples: [
            {
                "name": "Basic",
                "code_block": "resource \"aws_acmpca_certificate_authority\" \"example\" {\n  certificate_authority_configuration {\n    key_algorithm     = \"RSA_4096\"\n    signing_algorithm = \"SHA512WITHRSA\"\n\n    subject {\n      common_name = \"example.com\"\n    }\n  }\n\n  permanent_deletion_time_in_days = 7\n}"
            },
            {
                "name": "Short-lived certificate",
                "code_block": "resource \"aws_acmpca_certificate_authority\" \"example\" {\n  usage_mode = \"SHORT_LIVED_CERTIFICATE\"\n  certificate_authority_configuration {\n    key_algorithm     = \"RSA_4096\"\n    signing_algorithm = \"SHA512WITHRSA\"\n\n    subject {\n      common_name = \"example.com\"\n    }\n  }\n}"
            },
            {
                "name": "Enable Certificate Revocation List",
                "code_block": "resource \"aws_s3_bucket\" \"example\" {\n  bucket        = \"example\"\n  force_destroy = true\n}\n\ndata \"aws_iam_policy_document\" \"acmpca_bucket_access\" {\n  statement {\n    actions = [\n      \"s3:GetBucketAcl\",\n      \"s3:GetBucketLocation\",\n      \"s3:PutObject\",\n      \"s3:PutObjectAcl\",\n    ]\n\n    resources = [\n      aws_s3_bucket.example.arn,\n      \"${aws_s3_bucket.example.arn}/*\",\n    ]\n\n    principals {\n      identifiers = [\"acm-pca.amazonaws.com\"]\n      type        = \"Service\"\n    }\n  }\n}\n\nresource \"aws_s3_bucket_policy\" \"example\" {\n  bucket = aws_s3_bucket.example.id\n  policy = data.aws_iam_policy_document.acmpca_bucket_access.json\n}\n\nresource \"aws_acmpca_certificate_authority\" \"example\" {\n  certificate_authority_configuration {\n    key_algorithm     = \"RSA_4096\"\n    signing_algorithm = \"SHA512WITHRSA\"\n\n    subject {\n      common_name = \"example.com\"\n    }\n  }\n\n  revocation_configuration {\n    crl_configuration {\n      custom_cname       = \"crl.example.com\"\n      enabled            = true\n      expiration_in_days = 7\n      s3_bucket_name     = aws_s3_bucket.example.id\n      s3_object_acl      = \"BUCKET_OWNER_FULL_CONTROL\"\n    }\n  }\n\n  depends_on = [aws_s3_bucket_policy.example]\n}"
            }
        ],
        fields: [
            { name: 'type', label: 'Type', type: 'select', required: true, options: ['ROOT', 'SUBORDINATE'], defaultValue: 'ROOT', description: 'Type of the certificate authority. Defaults to `SUBORDINATE`. Valid values: `ROOT` and `SUBORDINATE`.' },
            { name: 'common_name', label: 'Common Name', type: 'string', required: true, description: 'Fully qualified domain name (FQDN) associated with the certificate subject. Must be less than or equal to 64 characters in length.' },
            { name: 'organization', label: 'Organization', type: 'string', required: true, description: 'Legal name of the organization with which the certificate subject is affiliated. Must be less than or equal to 64 characters in length.' },
            { name: 'country', label: 'Country', type: 'string', required: true, defaultValue: 'US', description: 'Two digit code that specifies the country in which the certificate subject located. Must be less than or equal to 2 characters in length.' },
            { name: 'key_algorithm', label: 'Key Algorithm', type: 'select', required: true, options: ['RSA_2048', 'RSA_4096', 'EC_prime256v1', 'EC_secp384r1'], defaultValue: 'RSA_4096', description: 'Type of the public key algorithm and size, in bits, of the key pair that your key pair creates when it issues a certificate. Valid values can be found in the [ACM PCA Documentation](https://docs.aws.amazon.com/privateca/latest/APIReference/API_CertificateAuthorityConfiguration.html).' },
            { name: 'signing_algorithm', label: 'Signing Algo', type: 'select', required: true, options: ['SHA256WITHRSA', 'SHA384WITHRSA', 'SHA512WITHRSA', 'SHA256WITHECDSA', 'SHA384WITHECDSA', 'SHA512WITHECDSA'], defaultValue: 'SHA256WITHRSA', description: 'Name of the algorithm your private CA uses to sign certificate requests. Valid values can be found in the [ACM PCA Documentation](https://docs.aws.amazon.com/privateca/latest/APIReference/API_CertificateAuthorityConfiguration.html).' },
            { name: 'validity_days', label: 'Validity (Days)', type: 'number', required: true, defaultValue: 3650 }
        ]
    },
    'aws-acmpca-certificate': {
        type: 'aws-acmpca-certificate',
        label: 'Private Cert',
        category: 'Acmpca',
        service: 'Acmpca',
        icon: 'aws-acm-pca',
        color: '#667eea',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/acmpca_certificate',
        examples: [
            {
                "name": "Basic",
                "code_block": "resource \"aws_acmpca_certificate\" \"example\" {\n  certificate_authority_arn   = aws_acmpca_certificate_authority.example.arn\n  certificate_signing_request = tls_cert_request.csr.cert_request_pem\n  signing_algorithm           = \"SHA256WITHRSA\"\n  validity {\n    type  = \"YEARS\"\n    value = 1\n  }\n}\n\nresource \"aws_acmpca_certificate_authority\" \"example\" {\n  certificate_authority_configuration {\n    key_algorithm     = \"RSA_4096\"\n    signing_algorithm = \"SHA512WITHRSA\"\n\n    subject {\n      common_name = \"example.com\"\n    }\n  }\n\n  permanent_deletion_time_in_days = 7\n}\n\nresource \"tls_private_key\" \"key\" {\n  algorithm = \"RSA\"\n}\n\nresource \"tls_cert_request\" \"csr\" {\n  private_key_pem = tls_private_key.key.private_key_pem\n\n  subject {\n    common_name = \"example\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'certificate_authority_arn', label: 'CA ARN', type: 'string', required: true, description: 'ARN of the certificate authority.' },
            { name: 'domain_name', label: 'Domain Name', type: 'string', required: true },
            { name: 'signing_algorithm', label: 'Signing Algo', type: 'select', required: true, options: ['SHA256WITHRSA', 'SHA384WITHRSA', 'SHA512WITHRSA', 'SHA256WITHECDSA', 'SHA384WITHECDSA', 'SHA512WITHECDSA'], defaultValue: 'SHA256WITHRSA', description: 'Algorithm to use to sign certificate requests. Valid values: `SHA256WITHRSA`, `SHA256WITHECDSA`, `SHA384WITHRSA`, `SHA384WITHECDSA`, `SHA512WITHRSA`, `SHA512WITHECDSA`.' },
            { name: 'validity_days', label: 'Validity (Days)', type: 'number', required: true, defaultValue: 365 }
        ]
    },
    'aws-acmpca-certificate-authority-certificate': {
        type: 'aws-acmpca-certificate-authority-certificate',
        label: 'CA Activation',
        category: 'Acmpca',
        service: 'Acmpca',
        icon: 'aws-acm-pca',
        color: '#667eea',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/acmpca_certificate_authority_certificate',
        examples: [
            {
                "name": "Self-Signed Root Certificate Authority Certificate",
                "code_block": "resource \"aws_acmpca_certificate_authority_certificate\" \"example\" {\n  certificate_authority_arn = aws_acmpca_certificate_authority.example.arn\n\n  certificate       = aws_acmpca_certificate.example.certificate\n  certificate_chain = aws_acmpca_certificate.example.certificate_chain\n}\n\nresource \"aws_acmpca_certificate\" \"example\" {\n  certificate_authority_arn   = aws_acmpca_certificate_authority.example.arn\n  certificate_signing_request = aws_acmpca_certificate_authority.example.certificate_signing_request\n  signing_algorithm           = \"SHA512WITHRSA\"\n\n  template_arn = \"arn:${data.aws_partition.current.partition}:acm-pca:::template/RootCACertificate/V1\"\n\n  validity {\n    type  = \"YEARS\"\n    value = 1\n  }\n}\n\nresource \"aws_acmpca_certificate_authority\" \"example\" {\n  type = \"ROOT\"\n\n  certificate_authority_configuration {\n    key_algorithm     = \"RSA_4096\"\n    signing_algorithm = \"SHA512WITHRSA\"\n\n    subject {\n      common_name = \"example.com\"\n    }\n  }\n}\n\ndata \"aws_partition\" \"current\" {}"
            },
            {
                "name": "Certificate for Subordinate Certificate Authority",
                "code_block": "resource \"aws_acmpca_certificate_authority_certificate\" \"subordinate\" {\n  certificate_authority_arn = aws_acmpca_certificate_authority.subordinate.arn\n\n  certificate       = aws_acmpca_certificate.subordinate.certificate\n  certificate_chain = aws_acmpca_certificate.subordinate.certificate_chain\n}\n\nresource \"aws_acmpca_certificate\" \"subordinate\" {\n  certificate_authority_arn   = aws_acmpca_certificate_authority.root.arn\n  certificate_signing_request = aws_acmpca_certificate_authority.subordinate.certificate_signing_request\n  signing_algorithm           = \"SHA512WITHRSA\"\n\n  template_arn = \"arn:${data.aws_partition.current.partition}:acm-pca:::template/SubordinateCACertificate_PathLen0/V1\"\n\n  validity {\n    type  = \"YEARS\"\n    value = 1\n  }\n}\n\nresource \"aws_acmpca_certificate_authority\" \"subordinate\" {\n  type = \"SUBORDINATE\"\n\n  certificate_authority_configuration {\n    key_algorithm     = \"RSA_2048\"\n    signing_algorithm = \"SHA512WITHRSA\"\n\n    subject {\n      common_name = \"sub.example.com\"\n    }\n  }\n}\n\nresource \"aws_acmpca_certificate_authority\" \"root\" {\n  # ...\n}\n\nresource \"aws_acmpca_certificate_authority_certificate\" \"root\" {\n  # ...\n}\n\nresource \"aws_acmpca_certificate\" \"root\" {\n  # ...\n}\n\ndata \"aws_partition\" \"current\" {}"
            }
        ],
        fields: [
            { name: 'certificate_authority_arn', label: 'CA ARN', type: 'string', required: true, description: 'ARN of the Certificate Authority.' },
            { name: 'certificate', label: 'Certificate', type: 'string', required: true, description: 'PEM encoded certificate' },
            { name: 'certificate_chain', label: 'Chain', type: 'string', required: false, description: 'PEM encoded chain' }
        ]
    },
    'aws-iam-access-analyzer': {
        type: 'aws-iam-access-analyzer',
        label: 'IAM Access Analyzer',
        category: 'Security & Identity',
        service: 'Security & Identity',
        icon: 'aws-iam-access-analyzer',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-kms-key': {
        type: 'aws-kms-key',
        label: 'KMS Key',
        category: 'Kms',
        service: 'Kms',
        icon: 'aws-kms',
        color: '#667eea',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/kms_key',
        examples: [
            {
                "name": "Symmetric Encryption KMS Key",
                "code_block": "data \"aws_caller_identity\" \"current\" {}\n\nresource \"aws_kms_key\" \"example\" {\n  description             = \"An example symmetric encryption KMS key\"\n  enable_key_rotation     = true\n  deletion_window_in_days = 20\n  policy = jsonencode({\n    Version = \"2012-10-17\"\n    Id      = \"key-default-1\"\n    Statement = [\n      {\n        Sid    = \"Enable IAM User Permissions\"\n        Effect = \"Allow\"\n        Principal = {\n          AWS = \"arn:aws:iam::${data.aws_caller_identity.current.account_id}:root\"\n        },\n        Action   = \"kms:*\"\n        Resource = \"*\"\n      },\n      {\n        Sid    = \"Allow administration of the key\"\n        Effect = \"Allow\"\n        Principal = {\n          AWS = \"arn:aws:iam::${data.aws_caller_identity.current.account_id}:user/Alice\"\n        },\n        Action = [\n          \"kms:ReplicateKey\",\n          \"kms:Create*\",\n          \"kms:Describe*\",\n          \"kms:Enable*\",\n          \"kms:List*\",\n          \"kms:Put*\",\n          \"kms:Update*\",\n          \"kms:Revoke*\",\n          \"kms:Disable*\",\n          \"kms:Get*\",\n          \"kms:Delete*\",\n          \"kms:ScheduleKeyDeletion\",\n          \"kms:CancelKeyDeletion\"\n        ],\n        Resource = \"*\"\n      },\n      {\n        Sid    = \"Allow use of the key\"\n        Effect = \"Allow\"\n        Principal = {\n          AWS = \"arn:aws:iam::${data.aws_caller_identity.current.account_id}:user/Bob\"\n        },\n        Action = [\n          \"kms:DescribeKey\",\n          \"kms:Encrypt\",\n          \"kms:Decrypt\",\n          \"kms:ReEncrypt*\",\n          \"kms:GenerateDataKey\",\n          \"kms:GenerateDataKeyWithoutPlaintext\"\n        ],\n        Resource = \"*\"\n      }\n    ]\n  })\n}"
            },
            {
                "name": "Symmetric Encryption KMS Key With Standalone Policy Resource",
                "code_block": "data \"aws_caller_identity\" \"current\" {}\n\nresource \"aws_kms_key\" \"example\" {\n  description             = \"An example symmetric encryption KMS key\"\n  enable_key_rotation     = true\n  deletion_window_in_days = 20\n}\n\nresource \"aws_kms_key_policy\" \"example\" {\n  key_id = aws_kms_key.example.id\n  policy = jsonencode({\n    Version = \"2012-10-17\"\n    Id      = \"key-default-1\"\n    Statement = [\n      {\n        Sid    = \"Enable IAM User Permissions\"\n        Effect = \"Allow\"\n        Principal = {\n          AWS = \"arn:aws:iam::${data.aws_caller_identity.current.account_id}:root\"\n        },\n        Action   = \"kms:*\"\n        Resource = \"*\"\n      }\n    ]\n  })\n}"
            },
            {
                "name": "Asymmetric KMS Key",
                "code_block": "data \"aws_caller_identity\" \"current\" {}\n\nresource \"aws_kms_key\" \"example\" {\n  description              = \"RSA-3072 asymmetric KMS key for signing and verification\"\n  customer_master_key_spec = \"RSA_3072\"\n  key_usage                = \"SIGN_VERIFY\"\n  enable_key_rotation      = false\n  policy = jsonencode({\n    Version = \"2012-10-17\"\n    Id      = \"key-default-1\"\n    Statement = [\n      {\n        Sid    = \"Enable IAM User Permissions\"\n        Effect = \"Allow\"\n        Principal = {\n          AWS = \"arn:aws:iam::${data.aws_caller_identity.current.account_id}:root\"\n        },\n        Action   = \"kms:*\"\n        Resource = \"*\"\n      },\n      {\n        Sid    = \"Allow administration of the key\"\n        Effect = \"Allow\"\n        Principal = {\n          AWS = \"arn:aws:iam::${data.aws_caller_identity.current.account_id}:role/Admin\"\n        },\n        Action = [\n          \"kms:Create*\",\n          \"kms:Describe*\",\n          \"kms:Enable*\",\n          \"kms:List*\",\n          \"kms:Put*\",\n          \"kms:Update*\",\n          \"kms:Revoke*\",\n          \"kms:Disable*\",\n          \"kms:Get*\",\n          \"kms:Delete*\",\n          \"kms:ScheduleKeyDeletion\",\n          \"kms:CancelKeyDeletion\"\n        ],\n        Resource = \"*\"\n      },\n      {\n        Sid    = \"Allow use of the key\"\n        Effect = \"Allow\"\n        Principal = {\n          AWS = \"arn:aws:iam::${data.aws_caller_identity.current.account_id}:role/Developer\"\n        },\n        Action = [\n          \"kms:Sign\",\n          \"kms:Verify\",\n          \"kms:DescribeKey\"\n        ],\n        Resource = \"*\"\n      }\n    ]\n  })\n}"
            },
            {
                "name": "HMAC KMS key",
                "code_block": "data \"aws_caller_identity\" \"current\" {}\n\nresource \"aws_kms_key\" \"example\" {\n  description              = \"HMAC_384 key for tokens\"\n  customer_master_key_spec = \"HMAC_384\"\n  key_usage                = \"GENERATE_VERIFY_MAC\"\n  enable_key_rotation      = false\n  policy = jsonencode({\n    Version = \"2012-10-17\"\n    Id      = \"key-default-1\"\n    Statement = [\n      {\n        Sid    = \"Enable IAM User Permissions\"\n        Effect = \"Allow\"\n        Principal = {\n          AWS = \"arn:aws:iam::${data.aws_caller_identity.current.account_id}:root\"\n        },\n        Action   = \"kms:*\"\n        Resource = \"*\"\n      },\n      {\n        Sid    = \"Allow administration of the key\"\n        Effect = \"Allow\"\n        Principal = {\n          AWS = \"arn:aws:iam::${data.aws_caller_identity.current.account_id}:role/Admin\"\n        },\n        Action = [\n          \"kms:Create*\",\n          \"kms:Describe*\",\n          \"kms:Enable*\",\n          \"kms:List*\",\n          \"kms:Put*\",\n          \"kms:Update*\",\n          \"kms:Revoke*\",\n          \"kms:Disable*\",\n          \"kms:Get*\",\n          \"kms:Delete*\",\n          \"kms:ScheduleKeyDeletion\",\n          \"kms:CancelKeyDeletion\"\n        ],\n        Resource = \"*\"\n      },\n      {\n        Sid    = \"Allow use of the key\"\n        Effect = \"Allow\"\n        Principal = {\n          AWS = \"arn:aws:iam::${data.aws_caller_identity.current.account_id}:role/Developer\"\n        },\n        Action = [\n          \"kms:GenerateMac\",\n          \"kms:VerifyMac\",\n          \"kms:DescribeKey\"\n        ],\n        Resource = \"*\"\n      }\n    ]\n  })\n}"
            },
            {
                "name": "Multi-Region Primary Key",
                "code_block": "data \"aws_caller_identity\" \"current\" {}\n\nresource \"aws_kms_key\" \"example\" {\n  description             = \"An example multi-Region primary key\"\n  multi_region            = true\n  enable_key_rotation     = true\n  deletion_window_in_days = 10\n  policy = jsonencode({\n    Version = \"2012-10-17\"\n    Id      = \"key-default-1\"\n    Statement = [\n      {\n        Sid    = \"Enable IAM User Permissions\"\n        Effect = \"Allow\"\n        Principal = {\n          AWS = \"arn:aws:iam::${data.aws_caller_identity.current.account_id}:root\"\n        },\n        Action   = \"kms:*\"\n        Resource = \"*\"\n      },\n      {\n        Sid    = \"Allow administration of the key\"\n        Effect = \"Allow\"\n        Principal = {\n          AWS = \"arn:aws:iam::${data.aws_caller_identity.current.account_id}:user/Alice\"\n        },\n        Action = [\n          \"kms:ReplicateKey\",\n          \"kms:Create*\",\n          \"kms:Describe*\",\n          \"kms:Enable*\",\n          \"kms:List*\",\n          \"kms:Put*\",\n          \"kms:Update*\",\n          \"kms:Revoke*\",\n          \"kms:Disable*\",\n          \"kms:Get*\",\n          \"kms:Delete*\",\n          \"kms:ScheduleKeyDeletion\",\n          \"kms:CancelKeyDeletion\"\n        ],\n        Resource = \"*\"\n      },\n      {\n        Sid    = \"Allow use of the key\"\n        Effect = \"Allow\"\n        Principal = {\n          AWS = \"arn:aws:iam::${data.aws_caller_identity.current.account_id}:user/Bob\"\n        },\n        Action = [\n          \"kms:DescribeKey\",\n          \"kms:Encrypt\",\n          \"kms:Decrypt\",\n          \"kms:ReEncrypt*\",\n          \"kms:GenerateDataKey\",\n          \"kms:GenerateDataKeyWithoutPlaintext\"\n        ],\n        Resource = \"*\"\n      }\n    ]\n  })\n}"
            }
        ],
        fields: [
            { name: 'description', label: 'Description', type: 'string', required: false, description: 'The description of the key as viewed in AWS console.' },
            { name: 'key_usage', label: 'Key Usage', type: 'select', required: false, options: ['ENCRYPT_DECRYPT', 'SIGN_VERIFY'], defaultValue: 'ENCRYPT_DECRYPT', description: 'Specifies the intended use of the key. Valid values: `ENCRYPT_DECRYPT`, `SIGN_VERIFY`, or `GENERATE_VERIFY_MAC`. Defaults to `ENCRYPT_DECRYPT`.' },
            { name: 'enable_key_rotation', label: 'Key Rotation', type: 'boolean', required: false, defaultValue: false },
            { name: 'deletion_window_in_days', label: 'Deletion Window', type: 'number', required: false, defaultValue: 30, description: 'The waiting period, specified in number of days. After the waiting period ends, AWS KMS deletes the KMS key. If you specify a value, it must be between `7` and `30`, inclusive. If you do not specify a value, it defaults to `30`. If the KMS key is a multi-Region primary key with replicas, the waiting period begins when the last of its replica keys is deleted. Otherwise, the waiting period begins immediately.' },
            { name: 'policy', label: 'Key Policy', type: 'string', required: false, description: 'JSON policy' }
        ]
    },
    'aws-kms-alias': {
        type: 'aws-kms-alias',
        label: 'KMS Alias',
        category: 'Kms',
        service: 'Kms',
        icon: 'aws-kms',
        color: '#667eea',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/kms_alias',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_kms_key\" \"a\" {}\n\nresource \"aws_kms_alias\" \"a\" {\n  name          = \"alias/my-key-alias\"\n  target_key_id = aws_kms_key.a.key_id\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Alias Name', type: 'string', required: true, placeholder: 'alias/my-key', description: 'The display name of the alias. The name must start with the word "alias" followed by a forward slash (alias/)' },
            { name: 'target_key_id', label: 'Target Key ID', type: 'string', required: true, description: 'Identifier for the key for which the alias is for, can be either an ARN or key_id.' }
        ]
    },
    'aws-secrets-manager': {
        type: 'aws-secrets-manager',
        label: 'Secrets Manager',
        category: 'Security & Identity',
        service: 'Security & Identity',
        icon: 'aws-secrets-manager',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-shield': {
        type: 'aws-shield',
        label: 'Shield',
        category: 'Security & Identity',
        service: 'Security & Identity',
        icon: 'aws-shield',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-waf': {
        type: 'aws-waf',
        label: 'WAF',
        category: 'Security & Identity',
        service: 'Security & Identity',
        icon: 'aws-waf',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-guardduty': {
        type: 'aws-guardduty',
        label: 'GuardDuty',
        category: 'Security & Identity',
        service: 'Security & Identity',
        icon: 'aws-guardduty',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-inspector': {
        type: 'aws-inspector',
        label: 'Inspector',
        category: 'Security & Identity',
        service: 'Security & Identity',
        icon: 'aws-inspector',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-macie': {
        type: 'aws-macie',
        label: 'Macie',
        category: 'Security & Identity',
        service: 'Security & Identity',
        icon: 'aws-macie',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-security-hub': {
        type: 'aws-security-hub',
        label: 'Security Hub',
        category: 'Security & Identity',
        service: 'Security & Identity',
        icon: 'aws-security-hub',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-sso-admin': {
        type: 'aws-sso-admin',
        label: 'Single Sign-On',
        category: 'Security & Identity',
        service: 'Security & Identity',
        icon: 'aws-sso-admin',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-prometheus-workspace': {
        type: 'aws-prometheus-workspace',
        label: 'Prometheus (AMP)',
        category: 'Prometheus',
        service: 'Prometheus',
        icon: 'aws-cloudwatch', // Using generic observability icon
        color: '#ec4899',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/prometheus_workspace',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_prometheus_workspace\" \"example\" {\n  alias = \"example\"\n\n  tags = {\n    Environment = \"production\"\n  }\n}"
            },
            {
                "name": "CloudWatch Logging",
                "code_block": "resource \"aws_cloudwatch_log_group\" \"example\" {\n  name = \"example\"\n}\n\nresource \"aws_prometheus_workspace\" \"example\" {\n  logging_configuration {\n    log_group_arn = \"${aws_cloudwatch_log_group.example.arn}:*\"\n  }\n}"
            },
            {
                "name": "AWS KMS Customer Managed Keys (CMK)",
                "code_block": "resource \"aws_prometheus_workspace\" \"example\" {\n  alias       = \"example\"\n  kms_key_arn = aws_kms_key.example.arn\n}\n\nresource \"aws_kms_key\" \"example\" {\n  description             = \"example\"\n  deletion_window_in_days = 7\n}"
            }
        ],
        fields: [
            { name: 'alias', label: 'Alias', type: 'string', required: false, description: 'The alias of the prometheus workspace. See more [in AWS Docs](https://docs.aws.amazon.com/prometheus/latest/userguide/AMP-onboard-create-workspace.html).' },
            { name: 'tags', label: 'Tags', type: 'string', required: false, description: 'JSON object of tags' }
        ]
    },
    'aws-prometheus-rule-group-namespace': {
        type: 'aws-prometheus-rule-group-namespace',
        label: 'Prometheus Rule Group',
        category: 'Prometheus',
        service: 'Prometheus',
        icon: 'aws-cloudwatch',
        color: '#ec4899',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/prometheus_rule_group_namespace',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_prometheus_workspace\" \"demo\" {\n}\n\nresource \"aws_prometheus_rule_group_namespace\" \"demo\" {\n  name         = \"rules\"\n  workspace_id = aws_prometheus_workspace.demo.id\n  data         = <<EOF\ngroups:\n  - name: test\n    rules:\n    - record: metric:recording_rule\n      expr: avg(rate(container_cpu_usage_seconds_total[5m]))\nEOF\n}"
            }
        ],
        fields: [
            { name: 'workspace_id', label: 'Workspace ID', type: 'string', required: true, description: 'ID of the prometheus workspace the rule group namespace should be linked to.' },
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The name of the rule group namespace.' },
            { name: 'data', label: 'Rule Data', type: 'string', required: true, description: 'YAML rule definition' }
        ]
    },
    'aws-prometheus-alert-manager-definition': {
        type: 'aws-prometheus-alert-manager-definition',
        label: 'Alert Manager Def',
        category: 'Prometheus',
        service: 'Prometheus',
        icon: 'aws-cloudwatch',
        color: '#ec4899',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/prometheus_alert_manager_definition',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_prometheus_workspace\" \"demo\" {\n}\n\nresource \"aws_prometheus_alert_manager_definition\" \"demo\" {\n  workspace_id = aws_prometheus_workspace.demo.id\n  definition   = <<EOF\nalertmanager_config: |\n  route:\n    receiver: 'default'\n  receivers:\n    - name: 'default'\nEOF\n}"
            }
        ],
        fields: [
            { name: 'workspace_id', label: 'Workspace ID', type: 'string', required: true, description: 'ID of the prometheus workspace the alert manager definition should be linked to' },
            { name: 'definition', label: 'Definition', type: 'string', required: true, description: 'YAML alert definition' }
        ]
    },
    'aws-grafana-workspace': {
        type: 'aws-grafana-workspace',
        label: 'Grafana (AMG)',
        category: 'Grafana',
        service: 'Grafana',
        icon: 'aws-cloudwatch',
        color: '#ec4899',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/grafana_workspace',
        examples: [
            {
                "name": "Basic configuration",
                "code_block": "resource \"aws_grafana_workspace\" \"example\" {\n  account_access_type      = \"CURRENT_ACCOUNT\"\n  authentication_providers = [\"SAML\"]\n  permission_type          = \"SERVICE_MANAGED\"\n  role_arn                 = aws_iam_role.assume.arn\n}\n\nresource \"aws_iam_role\" \"assume\" {\n  name = \"grafana-assume\"\n  assume_role_policy = jsonencode({\n    Version = \"2012-10-17\"\n    Statement = [\n      {\n        Action = \"sts:AssumeRole\"\n        Effect = \"Allow\"\n        Sid    = \"\"\n        Principal = {\n          Service = \"grafana.amazonaws.com\"\n        }\n      },\n    ]\n  })\n}"
            },
            {
                "name": "Workspace configuration options",
                "code_block": "resource \"aws_grafana_workspace\" \"example\" {\n  account_access_type      = \"CURRENT_ACCOUNT\"\n  authentication_providers = [\"SAML\"]\n  permission_type          = \"SERVICE_MANAGED\"\n  role_arn                 = aws_iam_role.assume.arn\n\n  configuration = jsonencode(\n    {\n      \"plugins\" = {\n        \"pluginAdminEnabled\" = true\n      },\n      \"unifiedAlerting\" = {\n        \"enabled\" = false\n      }\n    }\n  )\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The Grafana workspace name.' },
            { name: 'account_access_type', label: 'Access Type', type: 'select', required: true, options: ['CURRENT_ACCOUNT', 'ORGANIZATION'], defaultValue: 'CURRENT_ACCOUNT', description: 'The type of account access for the workspace. Valid values are `CURRENT_ACCOUNT` and `ORGANIZATION`. If `ORGANIZATION` is specified, then `organizational_units` must also be present.' },
            { name: 'authentication_providers', label: 'Auth Providers', type: 'string', required: true, description: 'List of providers (e.g., ["AWS_SSO"])' },
            { name: 'permission_type', label: 'Permission Type', type: 'select', required: true, options: ['CUSTOMER_MANAGED', 'SERVICE_MANAGED'], defaultValue: 'SERVICE_MANAGED', description: 'The permission type of the workspace. If `SERVICE_MANAGED` is specified, the IAM roles and IAM policy attachments are generated automatically. If `CUSTOMER_MANAGED` is specified, the IAM roles and IAM policy attachments will not be created.' },
            { name: 'role_arn', label: 'Role ARN', type: 'string', required: true, description: 'The IAM role ARN that the workspace assumes.' }
        ]
    },



    'aws-elastic-beanstalk': {
        type: 'aws-elastic-beanstalk',
        label: 'Elastic Beanstalk',
        category: 'Compute',
        service: 'EC2',
        icon: 'aws-elastic-beanstalk',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-lightsail': {
        type: 'aws-lightsail',
        label: 'Lightsail',
        category: 'Compute',
        service: 'EC2',
        icon: 'aws-lightsail',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-outposts': {
        type: 'aws-outposts',
        label: 'Outposts',
        category: 'Compute',
        service: 'EC2',
        icon: 'aws-outposts',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-wavelength': {
        type: 'aws-wavelength',
        label: 'Wavelength',
        category: 'Compute',
        service: 'EC2',
        icon: 'aws-wavelength',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-eks-cluster': {
        type: 'aws-eks-cluster',
        label: 'EKS Cluster',
        category: 'Eks',
        service: 'Eks',
        icon: 'aws-eks',
        color: '#667eea',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/eks_cluster',
        examples: [
            {
                "name": "EKS Cluster",
                "code_block": "resource \"aws_eks_cluster\" \"example\" {\n  name = \"example\"\n\n  access_config {\n    authentication_mode = \"API\"\n  }\n\n  role_arn = aws_iam_role.cluster.arn\n  version  = \"1.31\"\n\n  vpc_config {\n    subnet_ids = [\n      aws_subnet.az1.id,\n      aws_subnet.az2.id,\n      aws_subnet.az3.id,\n    ]\n  }\n\n  # Ensure that IAM Role permissions are created before and deleted\n  # after EKS Cluster handling. Otherwise, EKS will not be able to\n  # properly delete EKS managed EC2 infrastructure such as Security Groups.\n  depends_on = [\n    aws_iam_role_policy_attachment.cluster_AmazonEKSClusterPolicy,\n  ]\n}\n\nresource \"aws_iam_role\" \"cluster\" {\n  name = \"eks-cluster-example\"\n  assume_role_policy = jsonencode({\n    Version = \"2012-10-17\"\n    Statement = [\n      {\n        Action = [\n          \"sts:AssumeRole\",\n          \"sts:TagSession\"\n        ]\n        Effect = \"Allow\"\n        Principal = {\n          Service = \"eks.amazonaws.com\"\n        }\n      },\n    ]\n  })\n}\n\nresource \"aws_iam_role_policy_attachment\" \"cluster_AmazonEKSClusterPolicy\" {\n  policy_arn = \"arn:aws:iam::aws:policy/AmazonEKSClusterPolicy\"\n  role       = aws_iam_role.cluster.name\n}"
            },
            {
                "name": "EKS Cluster with EKS Auto Mode",
                "code_block": "resource \"aws_eks_cluster\" \"example\" {\n  name = \"example\"\n\n  access_config {\n    authentication_mode = \"API\"\n  }\n\n  role_arn = aws_iam_role.cluster.arn\n  version  = \"1.31\"\n\n  bootstrap_self_managed_addons = false\n\n  compute_config {\n    enabled       = true\n    node_pools    = [\"general-purpose\"]\n    node_role_arn = aws_iam_role.node.arn\n  }\n\n  kubernetes_network_config {\n    elastic_load_balancing {\n      enabled = true\n    }\n  }\n\n  storage_config {\n    block_storage {\n      enabled = true\n    }\n  }\n\n  vpc_config {\n    endpoint_private_access = true\n    endpoint_public_access  = true\n\n    subnet_ids = [\n      aws_subnet.az1.id,\n      aws_subnet.az2.id,\n      aws_subnet.az3.id,\n    ]\n  }\n\n  # Ensure that IAM Role permissions are created before and deleted\n  # after EKS Cluster handling. Otherwise, EKS will not be able to\n  # properly delete EKS managed EC2 infrastructure such as Security Groups.\n  depends_on = [\n    aws_iam_role_policy_attachment.cluster_AmazonEKSClusterPolicy,\n    aws_iam_role_policy_attachment.cluster_AmazonEKSComputePolicy,\n    aws_iam_role_policy_attachment.cluster_AmazonEKSBlockStoragePolicy,\n    aws_iam_role_policy_attachment.cluster_AmazonEKSLoadBalancingPolicy,\n    aws_iam_role_policy_attachment.cluster_AmazonEKSNetworkingPolicy,\n  ]\n}\n\nresource \"aws_iam_role\" \"node\" {\n  name = \"eks-auto-node-example\"\n  assume_role_policy = jsonencode({\n    Version = \"2012-10-17\"\n    Statement = [\n      {\n        Action = [\"sts:AssumeRole\"]\n        Effect = \"Allow\"\n        Principal = {\n          Service = \"ec2.amazonaws.com\"\n        }\n      },\n    ]\n  })\n}\n\nresource \"aws_iam_role_policy_attachment\" \"node_AmazonEKSWorkerNodeMinimalPolicy\" {\n  policy_arn = \"arn:aws:iam::aws:policy/AmazonEKSWorkerNodeMinimalPolicy\"\n  role       = aws_iam_role.node.name\n}\n\nresource \"aws_iam_role_policy_attachment\" \"node_AmazonEC2ContainerRegistryPullOnly\" {\n  policy_arn = \"arn:aws:iam::aws:policy/AmazonEC2ContainerRegistryPullOnly\"\n  role       = aws_iam_role.node.name\n}\n\nresource \"aws_iam_role\" \"cluster\" {\n  name = \"eks-cluster-example\"\n  assume_role_policy = jsonencode({\n    Version = \"2012-10-17\"\n    Statement = [\n      {\n        Action = [\n          \"sts:AssumeRole\",\n          \"sts:TagSession\"\n        ]\n        Effect = \"Allow\"\n        Principal = {\n          Service = \"eks.amazonaws.com\"\n        }\n      },\n    ]\n  })\n}\n\nresource \"aws_iam_role_policy_attachment\" \"cluster_AmazonEKSClusterPolicy\" {\n  policy_arn = \"arn:aws:iam::aws:policy/AmazonEKSClusterPolicy\"\n  role       = aws_iam_role.cluster.name\n}\n\nresource \"aws_iam_role_policy_attachment\" \"cluster_AmazonEKSComputePolicy\" {\n  policy_arn = \"arn:aws:iam::aws:policy/AmazonEKSComputePolicy\"\n  role       = aws_iam_role.cluster.name\n}\n\nresource \"aws_iam_role_policy_attachment\" \"cluster_AmazonEKSBlockStoragePolicy\" {\n  policy_arn = \"arn:aws:iam::aws:policy/AmazonEKSBlockStoragePolicy\"\n  role       = aws_iam_role.cluster.name\n}\n\nresource \"aws_iam_role_policy_attachment\" \"cluster_AmazonEKSLoadBalancingPolicy\" {\n  policy_arn = \"arn:aws:iam::aws:policy/AmazonEKSLoadBalancingPolicy\"\n  role       = aws_iam_role.cluster.name\n}\n\nresource \"aws_iam_role_policy_attachment\" \"cluster_AmazonEKSNetworkingPolicy\" {\n  policy_arn = \"arn:aws:iam::aws:policy/AmazonEKSNetworkingPolicy\"\n  role       = aws_iam_role.cluster.name\n}"
            },
            {
                "name": "EKS Cluster with EKS Hybrid Nodes",
                "code_block": "resource \"aws_eks_cluster\" \"example\" {\n  name = \"example\"\n\n  access_config {\n    authentication_mode = \"API\"\n  }\n\n  role_arn = aws_iam_role.cluster.arn\n  version  = \"1.31\"\n\n  remote_network_config {\n    remote_node_networks {\n      cidrs = [\"172.16.0.0/18\"]\n    }\n    remote_pod_networks {\n      cidrs = [\"172.16.64.0/18\"]\n    }\n  }\n\n  vpc_config {\n    endpoint_private_access = true\n    endpoint_public_access  = true\n\n    subnet_ids = [\n      aws_subnet.az1.id,\n      aws_subnet.az2.id,\n      aws_subnet.az3.id,\n    ]\n  }\n\n  # Ensure that IAM Role permissions are created before and deleted\n  # after EKS Cluster handling. Otherwise, EKS will not be able to\n  # properly delete EKS managed EC2 infrastructure such as Security Groups.\n  depends_on = [\n    aws_iam_role_policy_attachment.cluster_AmazonEKSClusterPolicy,\n  ]\n}\n\nresource \"aws_iam_role\" \"cluster\" {\n  name = \"eks-cluster-example\"\n  assume_role_policy = jsonencode({\n    Version = \"2012-10-17\"\n    Statement = [\n      {\n        Action = [\n          \"sts:AssumeRole\",\n          \"sts:TagSession\"\n        ]\n        Effect = \"Allow\"\n        Principal = {\n          Service = \"eks.amazonaws.com\"\n        }\n      },\n    ]\n  })\n}\n\nresource \"aws_iam_role_policy_attachment\" \"cluster_AmazonEKSClusterPolicy\" {\n  policy_arn = \"arn:aws:iam::aws:policy/AmazonEKSClusterPolicy\"\n  role       = aws_iam_role.cluster.name\n}"
            },
            {
                "name": "Local EKS Cluster on AWS Outpost",
                "code_block": "resource \"aws_eks_cluster\" \"example\" {\n  name = \"example\"\n\n  access_config {\n    authentication_mode = \"CONFIG_MAP\"\n  }\n\n  role_arn = aws_iam_role.cluster.arn\n  version  = \"1.31\"\n\n  vpc_config {\n    endpoint_private_access = true\n    endpoint_public_access  = false\n\n    subnet_ids = [\n      aws_subnet.az1.id,\n      aws_subnet.az2.id,\n      aws_subnet.az3.id,\n    ]\n  }\n\n  outpost_config {\n    control_plane_instance_type = \"m5.large\"\n    outpost_arns                = [data.aws_outposts_outpost.example.arn]\n  }\n\n  # Ensure that IAM Role permissions are created before and deleted\n  # after EKS Cluster handling. Otherwise, EKS will not be able to\n  # properly delete EKS managed EC2 infrastructure such as Security Groups.\n  depends_on = [\n    aws_iam_role_policy_attachment.cluster_AmazonEKSLocalOutpostClusterPolicy,\n  ]\n}\n\ndata \"aws_outposts_outpost\" \"example\" {\n  name = \"example\"\n}\n\nresource \"aws_iam_role\" \"cluster\" {\n  name = \"eks-cluster-example\"\n  assume_role_policy = jsonencode({\n    Version = \"2012-10-17\"\n    Statement = [\n      {\n        Action = [\n          \"sts:AssumeRole\",\n          \"sts:TagSession\"\n        ]\n        Effect = \"Allow\"\n        Principal = {\n          Service = [\n            \"eks.amazonaws.com\",\n            \"ec2.amazonaws.com\"\n          ]\n        }\n      },\n    ]\n  })\n}\n\nresource \"aws_iam_role_policy_attachment\" \"cluster_AmazonEKSLocalOutpostClusterPolicy\" {\n  policy_arn = \"arn:aws:iam::aws:policy/AmazonEKSLocalOutpostClusterPolicy\"\n  role       = aws_iam_role.cluster.name\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the cluster. Must be between 1-100 characters in length. Must begin with an alphanumeric character, and must only contain alphanumeric characters, dashes and underscores (`^[0-9A-Za-z][A-Za-z0-9\\-_]*$`).' },
            { name: 'role_arn', label: 'Role ARN', type: 'string', required: true, description: 'ARN of the IAM role that provides permissions for the Kubernetes control plane to make calls to AWS API operations on your behalf. Ensure the resource configuration includes explicit dependencies on the IAM Role permissions by adding [`depends_on`](https://www.terraform.io/docs/configuration/meta-arguments/depends_on.html) if using the [`aws_iam_role_policy` resource](/docs/providers/aws/r/iam_role_policy.html) or [`aws_iam_role_policy_attachment` resource](/docs/providers/aws/r/iam_role_policy_attachment.html), otherwise EKS cannot delete EKS managed EC2 infrastructure such as Security Groups on EKS Cluster deletion.' },
            { name: 'vpc_config', label: 'VPC Config', type: 'string', required: true, description: 'JSON object (subnet_ids, etc.)' },
            { name: 'version', label: 'Version', type: 'string', required: false, defaultValue: '1.27', description: 'Desired Kubernetes master version. If you do not specify a value, the latest available version at resource creation is used and no upgrades will occur except those automatically triggered by EKS. The value must be configured and increased to upgrade the version when desired. Downgrades are not supported by EKS.' }
        ]
    },
    'aws-eks-node-group': {
        type: 'aws-eks-node-group',
        label: 'EKS Node Group',
        category: 'Eks',
        service: 'Eks',
        icon: 'aws-eks',
        color: '#667eea',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/eks_node_group',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_eks_node_group\" \"example\" {\n  cluster_name    = aws_eks_cluster.example.name\n  node_group_name = \"example\"\n  node_role_arn   = aws_iam_role.example.arn\n  subnet_ids      = aws_subnet.example[*].id\n\n  scaling_config {\n    desired_size = 1\n    max_size     = 2\n    min_size     = 1\n  }\n\n  update_config {\n    max_unavailable = 1\n  }\n\n  # Ensure that IAM Role permissions are created before and deleted after EKS Node Group handling.\n  # Otherwise, EKS will not be able to properly delete EC2 Instances and Elastic Network Interfaces.\n  depends_on = [\n    aws_iam_role_policy_attachment.example-AmazonEKSWorkerNodePolicy,\n    aws_iam_role_policy_attachment.example-AmazonEKS_CNI_Policy,\n    aws_iam_role_policy_attachment.example-AmazonEC2ContainerRegistryReadOnly,\n  ]\n}"
            },
            {
                "name": "Ignoring Changes to Desired Size",
                "code_block": "resource \"aws_eks_node_group\" \"example\" {\n  # ... other configurations ...\n\n  scaling_config {\n    # Example: Create EKS Node Group with 2 instances to start\n    desired_size = 2\n\n    # ... other configurations ...\n  }\n\n  # Optional: Allow external changes without Terraform plan difference\n  lifecycle {\n    ignore_changes = [scaling_config[0].desired_size]\n  }\n}"
            },
            {
                "name": "Tracking the latest EKS Node Group AMI releases",
                "code_block": "data \"aws_ssm_parameter\" \"eks_ami_release_version\" {\n  name = \"/aws/service/eks/optimized-ami/${aws_eks_cluster.example.version}/amazon-linux-2023/x86_64/standard/recommended/release_version\"\n}\n\nresource \"aws_eks_node_group\" \"example\" {\n  cluster_name    = aws_eks_cluster.example.name\n  node_group_name = \"example\"\n  version         = aws_eks_cluster.example.version\n  release_version = nonsensitive(data.aws_ssm_parameter.eks_ami_release_version.value)\n  node_role_arn   = aws_iam_role.example.arn\n  subnet_ids      = aws_subnet.example[*].id\n}"
            },
            {
                "name": "Example IAM Role for EKS Node Group",
                "code_block": "resource \"aws_iam_role\" \"example\" {\n  name = \"eks-node-group-example\"\n\n  assume_role_policy = jsonencode({\n    Statement = [{\n      Action = \"sts:AssumeRole\"\n      Effect = \"Allow\"\n      Principal = {\n        Service = \"ec2.amazonaws.com\"\n      }\n    }]\n    Version = \"2012-10-17\"\n  })\n}\n\nresource \"aws_iam_role_policy_attachment\" \"example-AmazonEKSWorkerNodePolicy\" {\n  policy_arn = \"arn:aws:iam::aws:policy/AmazonEKSWorkerNodePolicy\"\n  role       = aws_iam_role.example.name\n}\n\nresource \"aws_iam_role_policy_attachment\" \"example-AmazonEKS_CNI_Policy\" {\n  policy_arn = \"arn:aws:iam::aws:policy/AmazonEKS_CNI_Policy\"\n  role       = aws_iam_role.example.name\n}\n\nresource \"aws_iam_role_policy_attachment\" \"example-AmazonEC2ContainerRegistryReadOnly\" {\n  policy_arn = \"arn:aws:iam::aws:policy/AmazonEC2ContainerRegistryReadOnly\"\n  role       = aws_iam_role.example.name\n}"
            },
            {
                "name": "Example Subnets for EKS Node Group",
                "code_block": "data \"aws_availability_zones\" \"available\" {\n  state = \"available\"\n}\n\nresource \"aws_subnet\" \"example\" {\n  count = 2\n\n  availability_zone = data.aws_availability_zones.available.names[count.index]\n  cidr_block        = cidrsubnet(aws_vpc.example.cidr_block, 8, count.index)\n  vpc_id            = aws_vpc.example.id\n}"
            }
        ],
        fields: [
            { name: 'cluster_name', label: 'Cluster Name', type: 'string', required: true, description: 'Name of the EKS Cluster.' },
            { name: 'node_group_name', label: 'Node Group Name', type: 'string', required: true, description: 'Name of the EKS Node Group. If omitted, Terraform will assign a random, unique name. Conflicts with `node_group_name_prefix`. The node group name can\'t be longer than 63 characters. It must start with a letter or digit, but can also include hyphens and underscores for the remaining characters.' },
            { name: 'node_role_arn', label: 'Node Role ARN', type: 'string', required: true, description: 'Amazon Resource Name (ARN) of the IAM Role that provides permissions for the EKS Node Group.' },
            { name: 'subnet_ids', label: 'Subnet IDs', type: 'string', required: true, description: 'List of subnet IDs' },
            { name: 'scaling_config', label: 'Scaling Config', type: 'string', required: true, description: 'JSON object (desired_size, max_size, min_size)' },
            { name: 'instance_types', label: 'Instance Types', type: 'string', required: false, description: 'List of instance types' }
        ]
    },
    'aws-app-runner': {
        type: 'aws-app-runner',
        label: 'App Runner Service',
        category: 'Apprunner',
        service: 'Apprunner',
        icon: 'aws-app-runner',
        color: '#667eea',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/apprunner_service',
        examples: [
            {
                "name": "Service with a Code Repository Source",
                "code_block": "resource \"aws_apprunner_service\" \"example\" {\n  service_name = \"example\"\n\n  source_configuration {\n    authentication_configuration {\n      connection_arn = aws_apprunner_connection.example.arn\n    }\n    code_repository {\n      code_configuration {\n        code_configuration_values {\n          build_command = \"python setup.py develop\"\n          port          = \"8000\"\n          runtime       = \"PYTHON_3\"\n          start_command = \"python runapp.py\"\n        }\n        configuration_source = \"API\"\n      }\n      repository_url = \"https://github.com/example/my-example-python-app\"\n      source_code_version {\n        type  = \"BRANCH\"\n        value = \"main\"\n      }\n    }\n  }\n\n  network_configuration {\n    egress_configuration {\n      egress_type       = \"VPC\"\n      vpc_connector_arn = aws_apprunner_vpc_connector.connector.arn\n    }\n  }\n\n  tags = {\n    Name = \"example-apprunner-service\"\n  }\n}"
            },
            {
                "name": "Service with an Image Repository Source",
                "code_block": "resource \"aws_apprunner_service\" \"example\" {\n  service_name = \"example\"\n\n  source_configuration {\n    image_repository {\n      image_configuration {\n        port = \"8000\"\n      }\n      image_identifier      = \"public.ecr.aws/aws-containers/hello-app-runner:latest\"\n      image_repository_type = \"ECR_PUBLIC\"\n    }\n    auto_deployments_enabled = false\n  }\n\n  tags = {\n    Name = \"example-apprunner-service\"\n  }\n}"
            },
            {
                "name": "Service with Observability Configuration",
                "code_block": "resource \"aws_apprunner_service\" \"example\" {\n  service_name = \"example\"\n\n  observability_configuration {\n    observability_configuration_arn = aws_apprunner_observability_configuration.example.arn\n    observability_enabled           = true\n  }\n\n  source_configuration {\n    image_repository {\n      image_configuration {\n        port = \"8000\"\n      }\n      image_identifier      = \"public.ecr.aws/aws-containers/hello-app-runner:latest\"\n      image_repository_type = \"ECR_PUBLIC\"\n    }\n    auto_deployments_enabled = false\n  }\n\n  tags = {\n    Name = \"example-apprunner-service\"\n  }\n}\n\nresource \"aws_apprunner_observability_configuration\" \"example\" {\n  observability_configuration_name = \"example\"\n\n  trace_configuration {\n    vendor = \"AWSXRAY\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'service_name', label: 'Service Name', type: 'string', required: true },
            { name: 'image_identifier', label: 'Image URI', type: 'string', required: true, placeholder: 'public.ecr.aws/nginx/nginx:latest', defaultValue: 'public.ecr.aws/aws-containers/hello-app-runner:latest', description: 'Identifier of an image. For an image in Amazon Elastic Container Registry (Amazon ECR), this is an image name. For the image name format, see Pulling an image in the Amazon ECR User Guide.' },
            { name: 'image_repository_type', label: 'Repository Type', type: 'select', required: true, options: ['ECR', 'ECR_PUBLIC'], defaultValue: 'ECR_PUBLIC', description: 'Type of the image repository. This reflects the repository provider and whether the repository is private or public. Valid values: `ECR` , `ECR_PUBLIC`.' },
            { name: 'port', label: 'Port', type: 'string', required: false, defaultValue: '8000', description: 'Port that your application listens to in the container. Defaults to `"8080"`.' },
            { name: 'auto_deployments_enabled', label: 'Auto Deploy', type: 'boolean', required: false, defaultValue: false, description: 'Whether continuous integration from the source repository is enabled for the App Runner service. If set to `true`, each repository change (source code commit or new image version) starts a deployment. Defaults to `true`.' }
        ]
    },
    'aws-app-mesh': {
        type: 'aws-app-mesh',
        label: 'App Mesh',
        category: 'Containers',
        service: 'Containers',
        icon: 'aws-app-mesh',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-cloudfront': {
        type: 'aws-cloudfront',
        label: 'CloudFront',
        category: 'Network',
        service: 'Network',
        icon: 'aws-cloudfront',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    // API Gateway V1 (REST API)
    'aws-api-gateway-rest-api': {
        type: 'aws-api-gateway-rest-api',
        label: 'REST API (APIGW)',
        category: 'Api',
        service: 'Api',
        icon: 'aws-api-gateway',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/api_gateway_rest_api',
        examples: [
            {
                "name": "OpenAPI Specification",
                "code_block": "resource \"aws_api_gateway_rest_api\" \"example\" {\n  body = jsonencode({\n    openapi = \"3.0.1\"\n    info = {\n      title   = \"example\"\n      version = \"1.0\"\n    }\n    paths = {\n      \"/path1\" = {\n        get = {\n          x-amazon-apigateway-integration = {\n            httpMethod           = \"GET\"\n            payloadFormatVersion = \"1.0\"\n            type                 = \"HTTP_PROXY\"\n            uri                  = \"https://ip-ranges.amazonaws.com/ip-ranges.json\"\n          }\n        }\n      }\n    }\n  })\n\n  name = \"example\"\n\n  endpoint_configuration {\n    types = [\"REGIONAL\"]\n  }\n}\n\nresource \"aws_api_gateway_deployment\" \"example\" {\n  rest_api_id = aws_api_gateway_rest_api.example.id\n\n  triggers = {\n    redeployment = sha1(jsonencode(aws_api_gateway_rest_api.example.body))\n  }\n\n  lifecycle {\n    create_before_destroy = true\n  }\n}\n\nresource \"aws_api_gateway_stage\" \"example\" {\n  deployment_id = aws_api_gateway_deployment.example.id\n  rest_api_id   = aws_api_gateway_rest_api.example.id\n  stage_name    = \"example\"\n}"
            },
            {
                "name": "OpenAPI Specification with Private Endpoints",
                "code_block": "data \"aws_availability_zones\" \"available\" {\n  state = \"available\"\n\n  filter {\n    name   = \"opt-in-status\"\n    values = [\"opt-in-not-required\"]\n  }\n}\n\ndata \"aws_region\" \"current\" {}\n\nresource \"aws_vpc\" \"example\" {\n  cidr_block           = \"10.0.0.0/16\"\n  enable_dns_support   = true\n  enable_dns_hostnames = true\n}\n\nresource \"aws_default_security_group\" \"example\" {\n  vpc_id = aws_vpc.example.id\n}\n\nresource \"aws_subnet\" \"example\" {\n  availability_zone = data.aws_availability_zones.available.names[0]\n  cidr_block        = cidrsubnet(aws_vpc.example.cidr_block, 8, 0)\n  vpc_id            = aws_vpc.example.id\n}\n\nresource \"aws_vpc_endpoint\" \"example\" {\n  count = 3\n\n  private_dns_enabled = false\n  security_group_ids  = [aws_default_security_group.example.id]\n  service_name        = \"com.amazonaws.${data.aws_region.current.region}.execute-api\"\n  subnet_ids          = [aws_subnet.example.id]\n  vpc_endpoint_type   = \"Interface\"\n  vpc_id              = aws_vpc.example.id\n}\n\nresource \"aws_api_gateway_rest_api\" \"example\" {\n  body = jsonencode({\n    openapi = \"3.0.1\"\n    info = {\n      title   = \"example\"\n      version = \"1.0\"\n    }\n    paths = {\n      \"/path1\" = {\n        get = {\n          x-amazon-apigateway-integration = {\n            httpMethod           = \"GET\"\n            payloadFormatVersion = \"1.0\"\n            type                 = \"HTTP_PROXY\"\n            uri                  = \"https://ip-ranges.amazonaws.com/ip-ranges.json\"\n          }\n        }\n      }\n    }\n  })\n\n  name              = \"example\"\n  put_rest_api_mode = \"merge\"\n\n  endpoint_configuration {\n    types            = [\"PRIVATE\"]\n    vpc_endpoint_ids = [aws_vpc_endpoint.example[0].id, aws_vpc_endpoint.example[1].id, aws_vpc_endpoint.example[2].id]\n  }\n}\n\nresource \"aws_api_gateway_deployment\" \"example\" {\n  rest_api_id = aws_api_gateway_rest_api.example.id\n\n  triggers = {\n    redeployment = sha1(jsonencode(aws_api_gateway_rest_api.example.body))\n  }\n\n  lifecycle {\n    create_before_destroy = true\n  }\n}\n\nresource \"aws_api_gateway_stage\" \"example\" {\n  deployment_id = aws_api_gateway_deployment.example.id\n  rest_api_id   = aws_api_gateway_rest_api.example.id\n  stage_name    = \"example\"\n}"
            },
            {
                "name": "Terraform Resources",
                "code_block": "resource \"aws_api_gateway_rest_api\" \"example\" {\n  name = \"example\"\n}\n\nresource \"aws_api_gateway_resource\" \"example\" {\n  parent_id   = aws_api_gateway_rest_api.example.root_resource_id\n  path_part   = \"example\"\n  rest_api_id = aws_api_gateway_rest_api.example.id\n}\n\nresource \"aws_api_gateway_method\" \"example\" {\n  authorization = \"NONE\"\n  http_method   = \"GET\"\n  resource_id   = aws_api_gateway_resource.example.id\n  rest_api_id   = aws_api_gateway_rest_api.example.id\n}\n\nresource \"aws_api_gateway_integration\" \"example\" {\n  http_method = aws_api_gateway_method.example.http_method\n  resource_id = aws_api_gateway_resource.example.id\n  rest_api_id = aws_api_gateway_rest_api.example.id\n  type        = \"MOCK\"\n}\n\nresource \"aws_api_gateway_deployment\" \"example\" {\n  rest_api_id = aws_api_gateway_rest_api.example.id\n\n  triggers = {\n    # NOTE: The configuration below will satisfy ordering considerations,\n    #       but not pick up all future REST API changes. More advanced patterns\n    #       are possible, such as using the filesha1() function against the\n    #       Terraform configuration file(s) or removing the .id references to\n    #       calculate a hash against whole resources. Be aware that using whole\n    #       resources will show a difference after the initial implementation.\n    #       It will stabilize to only change when resources change afterwards.\n    redeployment = sha1(jsonencode([\n      aws_api_gateway_resource.example.id,\n      aws_api_gateway_method.example.id,\n      aws_api_gateway_integration.example.id,\n    ]))\n  }\n\n  lifecycle {\n    create_before_destroy = true\n  }\n}\n\nresource \"aws_api_gateway_stage\" \"example\" {\n  deployment_id = aws_api_gateway_deployment.example.id\n  rest_api_id   = aws_api_gateway_rest_api.example.id\n  stage_name    = \"example\"\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the REST API. If importing an OpenAPI specification via the `body` argument, this corresponds to the `info.title` field. If the argument value is different than the OpenAPI value, the argument value will override the OpenAPI value.' },
            { name: 'description', label: 'Description', type: 'string', required: false, description: 'Description of the REST API. If importing an OpenAPI specification via the `body` argument, this corresponds to the `info.description` field. If the argument value is provided and is different than the OpenAPI value, the argument value will override the OpenAPI value.' },
            { name: 'endpoint_configuration', label: 'Endpoint Type', type: 'select', required: true, options: ['EDGE', 'REGIONAL', 'PRIVATE'], defaultValue: 'EDGE', description: 'Configuration block defining API endpoint configuration including endpoint type. Defined below.' }
        ]
    },
    'aws-api-gateway-resource': {
        type: 'aws-api-gateway-resource',
        label: 'Resource (APIGW)',
        category: 'Api',
        service: 'Api',
        icon: 'aws-api-gateway',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/api_gateway_resource',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_api_gateway_rest_api\" \"MyDemoAPI\" {\n  name        = \"MyDemoAPI\"\n  description = \"This is my API for demonstration purposes\"\n}\n\nresource \"aws_api_gateway_resource\" \"MyDemoResource\" {\n  rest_api_id = aws_api_gateway_rest_api.MyDemoAPI.id\n  parent_id   = aws_api_gateway_rest_api.MyDemoAPI.root_resource_id\n  path_part   = \"mydemoresource\"\n}"
            }
        ],
        fields: [
            { name: 'rest_api_id', label: 'REST API ID', type: 'string', required: true, description: 'ID of the associated REST API' },
            { name: 'parent_id', label: 'Parent ID', type: 'string', required: true, description: 'ID of the parent API resource' },
            { name: 'path_part', label: 'Path Part', type: 'string', required: true, description: 'Last path segment of this API resource.' }
        ]
    },
    'aws-api-gateway-method': {
        type: 'aws-api-gateway-method',
        label: 'Method (APIGW)',
        category: 'Api',
        service: 'Api',
        icon: 'aws-api-gateway',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/api_gateway_method',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_api_gateway_rest_api\" \"MyDemoAPI\" {\n  name        = \"MyDemoAPI\"\n  description = \"This is my API for demonstration purposes\"\n}\n\nresource \"aws_api_gateway_resource\" \"MyDemoResource\" {\n  rest_api_id = aws_api_gateway_rest_api.MyDemoAPI.id\n  parent_id   = aws_api_gateway_rest_api.MyDemoAPI.root_resource_id\n  path_part   = \"mydemoresource\"\n}\n\nresource \"aws_api_gateway_method\" \"MyDemoMethod\" {\n  rest_api_id   = aws_api_gateway_rest_api.MyDemoAPI.id\n  resource_id   = aws_api_gateway_resource.MyDemoResource.id\n  http_method   = \"GET\"\n  authorization = \"NONE\"\n}"
            }
        ],
        fields: [
            { name: 'rest_api_id', label: 'REST API ID', type: 'string', required: true, description: 'ID of the associated REST API' },
            { name: 'resource_id', label: 'Resource ID', type: 'string', required: true, description: 'API resource ID' },
            { name: 'http_method', label: 'HTTP Method', type: 'select', required: true, options: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'HEAD', 'OPTIONS', 'ANY'], defaultValue: 'GET', description: 'HTTP Method (`GET`, `POST`, `PUT`, `DELETE`, `HEAD`, `OPTIONS`, `ANY`)' },
            { name: 'authorization', label: 'Authorization', type: 'select', required: true, options: ['NONE', 'AWS_IAM', 'CUSTOM', 'COGNITO_USER_POOLS'], defaultValue: 'NONE', description: 'Type of authorization used for the method (`NONE`, `CUSTOM`, `AWS_IAM`, `COGNITO_USER_POOLS`)' }
        ]
    },
    'aws-api-gateway-integration': {
        type: 'aws-api-gateway-integration',
        label: 'Integration (APIGW)',
        category: 'Api',
        service: 'Api',
        icon: 'aws-api-gateway',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/api_gateway_integration',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_api_gateway_rest_api\" \"MyDemoAPI\" {\n  name        = \"MyDemoAPI\"\n  description = \"This is my API for demonstration purposes\"\n}\n\nresource \"aws_api_gateway_resource\" \"MyDemoResource\" {\n  rest_api_id = aws_api_gateway_rest_api.MyDemoAPI.id\n  parent_id   = aws_api_gateway_rest_api.MyDemoAPI.root_resource_id\n  path_part   = \"mydemoresource\"\n}\n\nresource \"aws_api_gateway_method\" \"MyDemoMethod\" {\n  rest_api_id   = aws_api_gateway_rest_api.MyDemoAPI.id\n  resource_id   = aws_api_gateway_resource.MyDemoResource.id\n  http_method   = \"GET\"\n  authorization = \"NONE\"\n}\n\nresource \"aws_api_gateway_integration\" \"MyDemoIntegration\" {\n  rest_api_id          = aws_api_gateway_rest_api.MyDemoAPI.id\n  resource_id          = aws_api_gateway_resource.MyDemoResource.id\n  http_method          = aws_api_gateway_method.MyDemoMethod.http_method\n  type                 = \"MOCK\"\n  cache_key_parameters = [\"method.request.path.param\"]\n  cache_namespace      = \"foobar\"\n  timeout_milliseconds = 29000\n\n  request_parameters = {\n    \"integration.request.header.X-Authorization\" = \"'static'\"\n  }\n\n  # Transforms the incoming XML request to JSON\n  request_templates = {\n    \"application/xml\" = <<EOF\n{\n   \"body\" : $input.json('$')\n}\nEOF\n  }\n}"
            }
        ],
        fields: [
            { name: 'rest_api_id', label: 'REST API ID', type: 'string', required: true, description: 'ID of the associated REST API.' },
            { name: 'resource_id', label: 'Resource ID', type: 'string', required: true, description: 'API resource ID.' },
            { name: 'http_method', label: 'HTTP Method', type: 'string', required: true, description: 'HTTP method (`GET`, `POST`, `PUT`, `DELETE`, `HEAD`, `OPTION`, `ANY`) when calling the associated resource.' },
            { name: 'type', label: 'Type', type: 'select', required: true, options: ['HTTP', 'AWS', 'MOCK', 'HTTP_PROXY', 'AWS_PROXY'], defaultValue: 'AWS_PROXY', description: 'Integration input\'s [type](https://docs.aws.amazon.com/apigateway/api-reference/resource/integration/). Valid values are `HTTP` (for HTTP backends), `MOCK` (not calling any real backend), `AWS` (for AWS services), `AWS_PROXY` (for Lambda proxy integration) and `HTTP_PROXY` (for HTTP proxy integration). An `HTTP` or `HTTP_PROXY` integration with a `connection_type` of `VPC_LINK` is referred to as a private integration and uses a VpcLink to connect API Gateway to a network load balancer of a VPC.' },
            { name: 'integration_http_method', label: 'Integration HTTP Method', type: 'string', required: false, description: 'Integration HTTP method (`GET`, `POST`, `PUT`, `DELETE`, `HEAD`, `OPTIONs`, `ANY`, `PATCH`) specifying how API Gateway will interact with the back end. **Required** if `type` is `AWS`, `AWS_PROXY`, `HTTP` or `HTTP_PROXY`. Not all methods are compatible with all `AWS` integrations. e.g., Lambda function [can only be invoked](https://github.com/awslabs/aws-apigateway-importer/issues/9#issuecomment-129651005) via `POST`.' },
            { name: 'uri', label: 'URI', type: 'string', required: false, description: 'Lambda ARN or HTTP URL' }
        ]
    },
    'aws-api-gateway-deployment': {
        type: 'aws-api-gateway-deployment',
        label: 'Deployment (APIGW)',
        category: 'Api',
        service: 'Api',
        icon: 'aws-api-gateway',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/api_gateway_deployment',
        examples: [
            {
                "name": "OpenAPI Specification",
                "code_block": "resource \"aws_api_gateway_rest_api\" \"example\" {\n  body = jsonencode({\n    openapi = \"3.0.1\"\n    info = {\n      title   = \"example\"\n      version = \"1.0\"\n    }\n    paths = {\n      \"/path1\" = {\n        get = {\n          x-amazon-apigateway-integration = {\n            httpMethod           = \"GET\"\n            payloadFormatVersion = \"1.0\"\n            type                 = \"HTTP_PROXY\"\n            uri                  = \"https://ip-ranges.amazonaws.com/ip-ranges.json\"\n          }\n        }\n      }\n    }\n  })\n\n  name = \"example\"\n}\n\nresource \"aws_api_gateway_deployment\" \"example\" {\n  rest_api_id = aws_api_gateway_rest_api.example.id\n\n  triggers = {\n    redeployment = sha1(jsonencode(aws_api_gateway_rest_api.example.body))\n  }\n\n  lifecycle {\n    create_before_destroy = true\n  }\n}\n\nresource \"aws_api_gateway_stage\" \"example\" {\n  deployment_id = aws_api_gateway_deployment.example.id\n  rest_api_id   = aws_api_gateway_rest_api.example.id\n  stage_name    = \"example\"\n}"
            },
            {
                "name": "Terraform Resources",
                "code_block": "resource \"aws_api_gateway_rest_api\" \"example\" {\n  name = \"example\"\n}\n\nresource \"aws_api_gateway_resource\" \"example\" {\n  parent_id   = aws_api_gateway_rest_api.example.root_resource_id\n  path_part   = \"example\"\n  rest_api_id = aws_api_gateway_rest_api.example.id\n}\n\nresource \"aws_api_gateway_method\" \"example\" {\n  authorization = \"NONE\"\n  http_method   = \"GET\"\n  resource_id   = aws_api_gateway_resource.example.id\n  rest_api_id   = aws_api_gateway_rest_api.example.id\n}\n\nresource \"aws_api_gateway_integration\" \"example\" {\n  http_method = aws_api_gateway_method.example.http_method\n  resource_id = aws_api_gateway_resource.example.id\n  rest_api_id = aws_api_gateway_rest_api.example.id\n  type        = \"MOCK\"\n}\n\nresource \"aws_api_gateway_deployment\" \"example\" {\n  rest_api_id = aws_api_gateway_rest_api.example.id\n\n  triggers = {\n    # NOTE: The configuration below will satisfy ordering considerations,\n    #       but not pick up all future REST API changes. More advanced patterns\n    #       are possible, such as using the filesha1() function against the\n    #       Terraform configuration file(s) or removing the .id references to\n    #       calculate a hash against whole resources. Be aware that using whole\n    #       resources will show a difference after the initial implementation.\n    #       It will stabilize to only change when resources change afterwards.\n    redeployment = sha1(jsonencode([\n      aws_api_gateway_resource.example.id,\n      aws_api_gateway_method.example.id,\n      aws_api_gateway_integration.example.id,\n    ]))\n  }\n\n  lifecycle {\n    create_before_destroy = true\n  }\n}\n\nresource \"aws_api_gateway_stage\" \"example\" {\n  deployment_id = aws_api_gateway_deployment.example.id\n  rest_api_id   = aws_api_gateway_rest_api.example.id\n  stage_name    = \"example\"\n}"
            }
        ],
        fields: [
            { name: 'rest_api_id', label: 'REST API ID', type: 'string', required: true, description: 'REST API identifier.' },
            { name: 'stage_name', label: 'Stage Name', type: 'string', required: false }
        ]
    },
    'aws-api-gateway-stage': {
        type: 'aws-api-gateway-stage',
        label: 'Stage (APIGW)',
        category: 'Api',
        service: 'Api',
        icon: 'aws-api-gateway',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/api_gateway_stage',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_api_gateway_rest_api\" \"example\" {\n  body = jsonencode({\n    openapi = \"3.0.1\"\n    info = {\n      title   = \"example\"\n      version = \"1.0\"\n    }\n    paths = {\n      \"/path1\" = {\n        get = {\n          x-amazon-apigateway-integration = {\n            httpMethod           = \"GET\"\n            payloadFormatVersion = \"1.0\"\n            type                 = \"HTTP_PROXY\"\n            uri                  = \"https://ip-ranges.amazonaws.com/ip-ranges.json\"\n          }\n        }\n      }\n    }\n  })\n\n  name = \"example\"\n}\n\nresource \"aws_api_gateway_deployment\" \"example\" {\n  rest_api_id = aws_api_gateway_rest_api.example.id\n\n  triggers = {\n    redeployment = sha1(jsonencode(aws_api_gateway_rest_api.example.body))\n  }\n\n  lifecycle {\n    create_before_destroy = true\n  }\n}\n\nresource \"aws_api_gateway_stage\" \"example\" {\n  deployment_id = aws_api_gateway_deployment.example.id\n  rest_api_id   = aws_api_gateway_rest_api.example.id\n  stage_name    = \"example\"\n}\n\nresource \"aws_api_gateway_method_settings\" \"example\" {\n  rest_api_id = aws_api_gateway_rest_api.example.id\n  stage_name  = aws_api_gateway_stage.example.stage_name\n  method_path = \"*/*\"\n\n  settings {\n    metrics_enabled = true\n    logging_level   = \"INFO\"\n  }\n}"
            },
            {
                "name": "Managing the API Logging CloudWatch Log Group",
                "code_block": "variable \"stage_name\" {\n  default = \"example\"\n  type    = string\n}\n\nresource \"aws_api_gateway_rest_api\" \"example\" {\n  # ... other configuration ...\n}\n\nresource \"aws_api_gateway_stage\" \"example\" {\n  depends_on = [aws_cloudwatch_log_group.example]\n\n  stage_name = var.stage_name\n  # ... other configuration ...\n}\n\nresource \"aws_cloudwatch_log_group\" \"example\" {\n  name              = \"API-Gateway-Execution-Logs_${aws_api_gateway_rest_api.example.id}/${var.stage_name}\"\n  retention_in_days = 7\n  # ... potentially other configuration ...\n}"
            }
        ],
        fields: [
            { name: 'rest_api_id', label: 'REST API ID', type: 'string', required: true, description: 'ID of the associated REST API' },
            { name: 'deployment_id', label: 'Deployment ID', type: 'string', required: true, description: 'ID of the deployment that the stage points to' },
            { name: 'stage_name', label: 'Stage Name', type: 'string', required: true, description: 'Name of the stage' }
        ]
    },
    'aws-api-gateway-authorizer': {
        type: 'aws-api-gateway-authorizer',
        label: 'Authorizer (APIGW)',
        category: 'Api',
        service: 'Api',
        icon: 'aws-api-gateway',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/api_gateway_authorizer',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_api_gateway_authorizer\" \"demo\" {\n  name                   = \"demo\"\n  rest_api_id            = aws_api_gateway_rest_api.demo.id\n  authorizer_uri         = aws_lambda_function.authorizer.invoke_arn\n  authorizer_credentials = aws_iam_role.invocation_role.arn\n}\n\nresource \"aws_api_gateway_rest_api\" \"demo\" {\n  name = \"auth-demo\"\n}\n\ndata \"aws_iam_policy_document\" \"invocation_assume_role\" {\n  statement {\n    effect = \"Allow\"\n\n    principals {\n      type        = \"Service\"\n      identifiers = [\"apigateway.amazonaws.com\"]\n    }\n\n    actions = [\"sts:AssumeRole\"]\n  }\n}\n\nresource \"aws_iam_role\" \"invocation_role\" {\n  name               = \"api_gateway_auth_invocation\"\n  path               = \"/\"\n  assume_role_policy = data.aws_iam_policy_document.invocation_assume_role.json\n}\n\ndata \"aws_iam_policy_document\" \"invocation_policy\" {\n  statement {\n    effect    = \"Allow\"\n    actions   = [\"lambda:InvokeFunction\"]\n    resources = [aws_lambda_function.authorizer.arn]\n  }\n}\n\nresource \"aws_iam_role_policy\" \"invocation_policy\" {\n  name   = \"default\"\n  role   = aws_iam_role.invocation_role.id\n  policy = data.aws_iam_policy_document.invocation_policy.json\n}\n\ndata \"aws_iam_policy_document\" \"lambda_assume_role\" {\n  statement {\n    effect  = \"Allow\"\n    actions = [\"sts:AssumeRole\"]\n\n    principals {\n      type        = \"Service\"\n      identifiers = [\"lambda.amazonaws.com\"]\n    }\n  }\n}\n\nresource \"aws_iam_role\" \"lambda\" {\n  name               = \"demo-lambda\"\n  assume_role_policy = data.aws_iam_policy_document.lambda_assume_role.json\n}\n\nresource \"aws_lambda_function\" \"authorizer\" {\n  filename      = \"lambda-function.zip\"\n  function_name = \"api_gateway_authorizer\"\n  role          = aws_iam_role.lambda.arn\n  handler       = \"exports.example\"\n\n  source_code_hash = filebase64sha256(\"lambda-function.zip\")\n}"
            }
        ],
        fields: [
            { name: 'rest_api_id', label: 'REST API ID', type: 'string', required: true, description: 'ID of the associated REST API' },
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the authorizer' },
            { name: 'type', label: 'Type', type: 'select', required: true, options: ['TOKEN', 'REQUEST', 'COGNITO_USER_POOLS'], defaultValue: 'TOKEN', description: 'Type of the authorizer. Possible values are `TOKEN` for a Lambda function using a single authorization token submitted in a custom header, `REQUEST` for a Lambda function using incoming request parameters, or `COGNITO_USER_POOLS` for using an Amazon Cognito user pool. Defaults to `TOKEN`.' }
        ]
    },
    'aws-api-gateway-api-key': {
        type: 'aws-api-gateway-api-key',
        label: 'API Key (APIGW)',
        category: 'Api',
        service: 'Api',
        icon: 'aws-api-gateway',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/api_gateway_api_key',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_api_gateway_api_key\" \"example\" {\n  name = \"example\"\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the API key.' },
            { name: 'enabled', label: 'Enabled', type: 'boolean', required: false, defaultValue: true, description: 'Whether the API key can be used by callers. Defaults to `true`.' }
        ]
    },
    'aws-api-gateway-usage-plan': {
        type: 'aws-api-gateway-usage-plan',
        label: 'Usage Plan (APIGW)',
        category: 'Api',
        service: 'Api',
        icon: 'aws-api-gateway',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/api_gateway_usage_plan',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_api_gateway_rest_api\" \"example\" {\n  body = jsonencode({\n    openapi = \"3.0.1\"\n    info = {\n      title   = \"example\"\n      version = \"1.0\"\n    }\n    paths = {\n      \"/path1\" = {\n        get = {\n          x-amazon-apigateway-integration = {\n            httpMethod           = \"GET\"\n            payloadFormatVersion = \"1.0\"\n            type                 = \"HTTP_PROXY\"\n            uri                  = \"https://ip-ranges.amazonaws.com/ip-ranges.json\"\n          }\n        }\n      }\n    }\n  })\n\n  name = \"example\"\n}\n\nresource \"aws_api_gateway_deployment\" \"example\" {\n  rest_api_id = aws_api_gateway_rest_api.example.id\n\n  triggers = {\n    redeployment = sha1(jsonencode(aws_api_gateway_rest_api.example.body))\n  }\n\n  lifecycle {\n    create_before_destroy = true\n  }\n}\n\nresource \"aws_api_gateway_stage\" \"development\" {\n  deployment_id = aws_api_gateway_deployment.example.id\n  rest_api_id   = aws_api_gateway_rest_api.example.id\n  stage_name    = \"development\"\n}\n\nresource \"aws_api_gateway_stage\" \"production\" {\n  deployment_id = aws_api_gateway_deployment.example.id\n  rest_api_id   = aws_api_gateway_rest_api.example.id\n  stage_name    = \"production\"\n}\n\nresource \"aws_api_gateway_usage_plan\" \"example\" {\n  name         = \"my-usage-plan\"\n  description  = \"my description\"\n  product_code = \"MYCODE\"\n\n  api_stages {\n    api_id = aws_api_gateway_rest_api.example.id\n    stage  = aws_api_gateway_stage.development.stage_name\n  }\n\n  api_stages {\n    api_id = aws_api_gateway_rest_api.example.id\n    stage  = aws_api_gateway_stage.production.stage_name\n  }\n\n  quota_settings {\n    limit  = 20\n    offset = 2\n    period = \"WEEK\"\n  }\n\n  throttle_settings {\n    burst_limit = 5\n    rate_limit  = 10\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the usage plan.' },
            { name: 'description', label: 'Description', type: 'string', required: false, description: 'Description of a usage plan.' }
        ]
    },
    'aws-api-gateway-domain-name': {
        type: 'aws-api-gateway-domain-name',
        label: 'Domain Name (APIGW)',
        category: 'Api',
        service: 'Api',
        icon: 'aws-api-gateway',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/api_gateway_domain_name',
        examples: [
            {
                "name": "Edge Optimized (ACM Certificate)",
                "code_block": "resource \"aws_api_gateway_domain_name\" \"example\" {\n  certificate_arn = aws_acm_certificate_validation.example.certificate_arn\n  domain_name     = \"api.example.com\"\n}\n\n# Example DNS record using Route53.\n# Route53 is not specifically required; any DNS host can be used.\nresource \"aws_route53_record\" \"example\" {\n  name    = aws_api_gateway_domain_name.example.domain_name\n  type    = \"A\"\n  zone_id = aws_route53_zone.example.id\n\n  alias {\n    evaluate_target_health = true\n    name                   = aws_api_gateway_domain_name.example.cloudfront_domain_name\n    zone_id                = aws_api_gateway_domain_name.example.cloudfront_zone_id\n  }\n}"
            },
            {
                "name": "Edge Optimized (IAM Certificate)",
                "code_block": "resource \"aws_api_gateway_domain_name\" \"example\" {\n  domain_name = \"api.example.com\"\n\n  certificate_name        = \"example-api\"\n  certificate_body        = file(\"${path.module}/example.com/example.crt\")\n  certificate_chain       = file(\"${path.module}/example.com/ca.crt\")\n  certificate_private_key = file(\"${path.module}/example.com/example.key\")\n}\n\n# Example DNS record using Route53.\n# Route53 is not specifically required; any DNS host can be used.\nresource \"aws_route53_record\" \"example\" {\n  zone_id = aws_route53_zone.example.id # See aws_route53_zone for how to create this\n\n  name = aws_api_gateway_domain_name.example.domain_name\n  type = \"A\"\n\n  alias {\n    name                   = aws_api_gateway_domain_name.example.cloudfront_domain_name\n    zone_id                = aws_api_gateway_domain_name.example.cloudfront_zone_id\n    evaluate_target_health = true\n  }\n}"
            },
            {
                "name": "Regional (ACM Certificate)",
                "code_block": "resource \"aws_api_gateway_domain_name\" \"example\" {\n  domain_name              = \"api.example.com\"\n  regional_certificate_arn = aws_acm_certificate_validation.example.certificate_arn\n\n  endpoint_configuration {\n    types = [\"REGIONAL\"]\n  }\n}\n\n# Example DNS record using Route53.\n# Route53 is not specifically required; any DNS host can be used.\nresource \"aws_route53_record\" \"example\" {\n  name    = aws_api_gateway_domain_name.example.domain_name\n  type    = \"A\"\n  zone_id = aws_route53_zone.example.id\n\n  alias {\n    evaluate_target_health = true\n    name                   = aws_api_gateway_domain_name.example.regional_domain_name\n    zone_id                = aws_api_gateway_domain_name.example.regional_zone_id\n  }\n}"
            },
            {
                "name": "Regional (IAM Certificate)",
                "code_block": "resource \"aws_api_gateway_domain_name\" \"example\" {\n  certificate_body          = file(\"${path.module}/example.com/example.crt\")\n  certificate_chain         = file(\"${path.module}/example.com/ca.crt\")\n  certificate_private_key   = file(\"${path.module}/example.com/example.key\")\n  domain_name               = \"api.example.com\"\n  regional_certificate_name = \"example-api\"\n\n  endpoint_configuration {\n    types = [\"REGIONAL\"]\n  }\n}\n\n# Example DNS record using Route53.\n# Route53 is not specifically required; any DNS host can be used.\nresource \"aws_route53_record\" \"example\" {\n  name    = aws_api_gateway_domain_name.example.domain_name\n  type    = \"A\"\n  zone_id = aws_route53_zone.example.id\n\n  alias {\n    evaluate_target_health = true\n    name                   = aws_api_gateway_domain_name.example.regional_domain_name\n    zone_id                = aws_api_gateway_domain_name.example.regional_zone_id\n  }\n}"
            }
        ],
        fields: [
            { name: 'domain_name', label: 'Domain Name', type: 'string', required: true, description: 'Fully-qualified domain name to register.' },
            { name: 'certificate_arn', label: 'Certificate ARN', type: 'string', required: true, description: 'ARN for an AWS-managed certificate. AWS Certificate Manager is the only supported source. Used when an edge-optimized domain name is desired. Conflicts with `certificate_name`, `certificate_body`, `certificate_chain`, `certificate_private_key`, `regional_certificate_arn`, and `regional_certificate_name`.' }
        ]
    },
    'aws-api-gateway-vpc-link': {
        type: 'aws-api-gateway-vpc-link',
        label: 'VPC Link (APIGW)',
        category: 'Api',
        service: 'Api',
        icon: 'aws-api-gateway',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/api_gateway_vpc_link',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_lb\" \"example\" {\n  name               = \"example\"\n  internal           = true\n  load_balancer_type = \"network\"\n\n  subnet_mapping {\n    subnet_id = \"12345\"\n  }\n}\n\nresource \"aws_api_gateway_vpc_link\" \"example\" {\n  name        = \"example\"\n  description = \"example description\"\n  target_arns = [aws_lb.example.arn]\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name used to label and identify the VPC link.' },
            { name: 'target_arns', label: 'Target ARNs', type: 'string', required: true, description: 'NLB ARNs' }
        ]
    },
    'aws-api-gateway-model': {
        type: 'aws-api-gateway-model',
        label: 'Model (APIGW)',
        category: 'Api',
        service: 'Api',
        icon: 'aws-api-gateway',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/api_gateway_model',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_api_gateway_rest_api\" \"MyDemoAPI\" {\n  name        = \"MyDemoAPI\"\n  description = \"This is my API for demonstration purposes\"\n}\n\nresource \"aws_api_gateway_model\" \"MyDemoModel\" {\n  rest_api_id  = aws_api_gateway_rest_api.MyDemoAPI.id\n  name         = \"user\"\n  description  = \"a JSON schema\"\n  content_type = \"application/json\"\n\n  schema = jsonencode({\n    type = \"object\"\n  })\n}"
            }
        ],
        fields: [
            { name: 'rest_api_id', label: 'REST API ID', type: 'string', required: true, description: 'ID of the associated REST API' },
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the model' },
            { name: 'content_type', label: 'Content Type', type: 'string', required: true, defaultValue: 'application/json', description: 'Content type of the model' },
            { name: 'schema', label: 'Schema', type: 'string', required: false, description: 'Schema of the model in a JSON form' }
        ]
    },
    'aws-api-gateway-method-response': {
        type: 'aws-api-gateway-method-response',
        label: 'Method Response (APIGW)',
        category: 'Api',
        service: 'Api',
        icon: 'aws-api-gateway',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/api_gateway_method_response',
        examples: [
            {
                "name": "Basic Response",
                "code_block": "resource \"aws_api_gateway_rest_api\" \"MyDemoAPI\" {\n  name        = \"MyDemoAPI\"\n  description = \"This is my API for demonstration purposes\"\n}\n\nresource \"aws_api_gateway_resource\" \"MyDemoResource\" {\n  rest_api_id = aws_api_gateway_rest_api.MyDemoAPI.id\n  parent_id   = aws_api_gateway_rest_api.MyDemoAPI.root_resource_id\n  path_part   = \"mydemoresource\"\n}\n\nresource \"aws_api_gateway_method\" \"MyDemoMethod\" {\n  rest_api_id   = aws_api_gateway_rest_api.MyDemoAPI.id\n  resource_id   = aws_api_gateway_resource.MyDemoResource.id\n  http_method   = \"GET\"\n  authorization = \"NONE\"\n}\n\nresource \"aws_api_gateway_integration\" \"MyDemoIntegration\" {\n  rest_api_id = aws_api_gateway_rest_api.MyDemoAPI.id\n  resource_id = aws_api_gateway_resource.MyDemoResource.id\n  http_method = aws_api_gateway_method.MyDemoMethod.http_method\n  type        = \"MOCK\"\n}\n\nresource \"aws_api_gateway_method_response\" \"response_200\" {\n  rest_api_id = aws_api_gateway_rest_api.MyDemoAPI.id\n  resource_id = aws_api_gateway_resource.MyDemoResource.id\n  http_method = aws_api_gateway_method.MyDemoMethod.http_method\n  status_code = \"200\"\n}"
            },
            {
                "name": "Response with Custom Header and Model",
                "code_block": "resource \"aws_api_gateway_rest_api\" \"MyDemoAPI\" {\n  name        = \"MyDemoAPI\"\n  description = \"This is my API for demonstration purposes\"\n}\n\nresource \"aws_api_gateway_resource\" \"MyDemoResource\" {\n  rest_api_id = aws_api_gateway_rest_api.MyDemoAPI.id\n  parent_id   = aws_api_gateway_rest_api.MyDemoAPI.root_resource_id\n  path_part   = \"mydemoresource\"\n}\n\nresource \"aws_api_gateway_method\" \"MyDemoMethod\" {\n  rest_api_id   = aws_api_gateway_rest_api.MyDemoAPI.id\n  resource_id   = aws_api_gateway_resource.MyDemoResource.id\n  http_method   = \"GET\"\n  authorization = \"NONE\"\n}\n\nresource \"aws_api_gateway_integration\" \"MyDemoIntegration\" {\n  rest_api_id = aws_api_gateway_rest_api.MyDemoAPI.id\n  resource_id = aws_api_gateway_resource.MyDemoResource.id\n  http_method = aws_api_gateway_method.MyDemoMethod.http_method\n  type        = \"MOCK\"\n}\n\nresource \"aws_api_gateway_model\" \"MyDemoResponseModel\" {\n  rest_api_id  = aws_api_gateway_rest_api.MyDemoAPI.id\n  name         = \"MyDemoResponseModel\"\n  description  = \"API response for MyDemoMethod\"\n  content_type = \"application/json\"\n  schema = jsonencode({\n    \"$schema\" = \"http://json-schema.org/draft-04/schema#\"\n    title     = \"MyDemoResponse\"\n    type      = \"object\"\n    properties = {\n      Message = {\n        type = \"string\"\n      }\n    }\n  })\n}\n\nresource \"aws_api_gateway_method_response\" \"response_200\" {\n  rest_api_id = aws_api_gateway_rest_api.MyDemoAPI.id\n  resource_id = aws_api_gateway_resource.MyDemoResource.id\n  http_method = aws_api_gateway_method.MyDemoMethod.http_method\n  status_code = \"200\"\n  response_models = {\n    \"application/json\" = \"MyDemoResponseModel\"\n  }\n  response_parameters = {\n    \"method.response.header.Content-Type\"     = false\n    \"method-response-header.X-My-Demo-Header\" = false\n  }\n}"
            }
        ],
        fields: [
            { name: 'rest_api_id', label: 'REST API ID', type: 'string', required: true, description: 'The string identifier of the associated REST API.' },
            { name: 'resource_id', label: 'Resource ID', type: 'string', required: true, description: 'The Resource identifier for the method resource.' },
            { name: 'http_method', label: 'HTTP Method', type: 'string', required: true, description: 'The HTTP verb of the method resource (`GET`, `POST`, `PUT`, `DELETE`, `HEAD`, `OPTIONS`, `ANY`).' },
            { name: 'status_code', label: 'Status Code', type: 'string', required: true, defaultValue: '200', description: 'The method response\'s status code.' }
        ]
    },
    'aws-api-gateway-integration-response': {
        type: 'aws-api-gateway-integration-response',
        label: 'Integration Response (APIGW)',
        category: 'Api',
        service: 'Api',
        icon: 'aws-api-gateway',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/api_gateway_integration_response',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_api_gateway_rest_api\" \"MyDemoAPI\" {\n  name        = \"MyDemoAPI\"\n  description = \"This is my API for demonstration purposes\"\n}\n\nresource \"aws_api_gateway_resource\" \"MyDemoResource\" {\n  rest_api_id = aws_api_gateway_rest_api.MyDemoAPI.id\n  parent_id   = aws_api_gateway_rest_api.MyDemoAPI.root_resource_id\n  path_part   = \"mydemoresource\"\n}\n\nresource \"aws_api_gateway_method\" \"MyDemoMethod\" {\n  rest_api_id   = aws_api_gateway_rest_api.MyDemoAPI.id\n  resource_id   = aws_api_gateway_resource.MyDemoResource.id\n  http_method   = \"GET\"\n  authorization = \"NONE\"\n}\n\nresource \"aws_api_gateway_integration\" \"MyDemoIntegration\" {\n  rest_api_id = aws_api_gateway_rest_api.MyDemoAPI.id\n  resource_id = aws_api_gateway_resource.MyDemoResource.id\n  http_method = aws_api_gateway_method.MyDemoMethod.http_method\n  type        = \"MOCK\"\n}\n\nresource \"aws_api_gateway_method_response\" \"response_200\" {\n  rest_api_id = aws_api_gateway_rest_api.MyDemoAPI.id\n  resource_id = aws_api_gateway_resource.MyDemoResource.id\n  http_method = aws_api_gateway_method.MyDemoMethod.http_method\n  status_code = \"200\"\n}\n\nresource \"aws_api_gateway_integration_response\" \"MyDemoIntegrationResponse\" {\n  rest_api_id = aws_api_gateway_rest_api.MyDemoAPI.id\n  resource_id = aws_api_gateway_resource.MyDemoResource.id\n  http_method = aws_api_gateway_method.MyDemoMethod.http_method\n  status_code = aws_api_gateway_method_response.response_200.status_code\n\n  # Transforms the backend JSON response to XML\n  response_templates = {\n    \"application/xml\" = <<EOF\n#set($inputRoot = $input.path('$'))\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<message>\n    $inputRoot.body\n</message>\nEOF\n  }\n}"
            }
        ],
        fields: [
            { name: 'rest_api_id', label: 'REST API ID', type: 'string', required: true, description: 'ID of the associated REST API.' },
            { name: 'resource_id', label: 'Resource ID', type: 'string', required: true, description: 'API resource ID.' },
            { name: 'http_method', label: 'HTTP Method', type: 'string', required: true, description: 'HTTP method (`GET`, `POST`, `PUT`, `DELETE`, `HEAD`, `OPTIONS`, `ANY`).' },
            { name: 'status_code', label: 'Status Code', type: 'string', required: true, defaultValue: '200', description: 'HTTP status code.' }
        ]
    },
    'aws-api-gateway-base-path-mapping': {
        type: 'aws-api-gateway-base-path-mapping',
        label: 'Base Path Mapping (APIGW)',
        category: 'Api',
        service: 'Api',
        icon: 'aws-api-gateway',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/api_gateway_base_path_mapping',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_api_gateway_stage\" \"example\" {\n  deployment_id = aws_api_gateway_deployment.example.id\n  rest_api_id   = aws_api_gateway_rest_api.example.id\n  stage_name    = \"example\"\n}\n\nresource \"aws_api_gateway_domain_name\" \"example\" {\n  domain_name = \"example.com\"\n\n  certificate_name        = \"example-api\"\n  certificate_body        = file(\"${path.module}/example.com/example.crt\")\n  certificate_chain       = file(\"${path.module}/example.com/ca.crt\")\n  certificate_private_key = file(\"${path.module}/example.com/example.key\")\n}\n\nresource \"aws_api_gateway_base_path_mapping\" \"example\" {\n  api_id      = aws_api_gateway_rest_api.example.id\n  stage_name  = aws_api_gateway_stage.example.stage_name\n  domain_name = aws_api_gateway_domain_name.example.domain_name\n}"
            }
        ],
        fields: [
            { name: 'api_id', label: 'API ID', type: 'string', required: true, description: 'ID of the API to connect.' },
            { name: 'domain_name', label: 'Domain Name', type: 'string', required: true, description: 'Already-registered domain name to connect the API to.' },
            { name: 'stage_name', label: 'Stage Name', type: 'string', required: false, description: 'Name of a specific deployment stage to expose at the given path. If omitted, callers may select any stage by including its name as a path element after the base path.' }
        ]
    },
    // Account Management
    'aws-account-alternate-contact': {
        type: 'aws-account-alternate-contact',
        label: 'Alternate Contact',
        category: 'Account',
        service: 'Account',
        icon: 'aws-organizations', // Using generic org icon as closest match
        color: '#f59e0b',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/account_alternate_contact',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_account_alternate_contact\" \"operations\" {\n\n  alternate_contact_type = \"OPERATIONS\"\n\n  name          = \"Example\"\n  title         = \"Example\"\n  email_address = \"test@example.com\"\n  phone_number  = \"+1234567890\"\n}"
            }
        ],
        fields: [
            { name: 'alternate_contact_type', label: 'Contact Type', type: 'select', required: true, options: ['BILLING', 'OPERATIONS', 'SECURITY'], defaultValue: 'BILLING', description: 'Type of the alternate contact. Allowed values are: `BILLING`, `OPERATIONS`, `SECURITY`.' },
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the alternate contact.' },
            { name: 'email_address', label: 'Email', type: 'string', required: true, description: 'An email address for the alternate contact.' },
            { name: 'phone_number', label: 'Phone Number', type: 'string', required: true, description: 'Phone number for the alternate contact.' },
            { name: 'title', label: 'Title', type: 'string', required: true, description: 'Title for the alternate contact.' },
            { name: 'account_id', label: 'Account ID', type: 'string', required: false, description: 'Defaults to current account' }
        ]
    },
    'aws-account-primary-contact': {
        type: 'aws-account-primary-contact',
        label: 'Primary Contact',
        category: 'Account',
        service: 'Account',
        icon: 'aws-organizations',
        color: '#f59e0b',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/account_primary_contact',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_account_primary_contact\" \"test\" {\n  address_line_1     = \"123 Any Street\"\n  city               = \"Seattle\"\n  company_name       = \"Example Corp, Inc.\"\n  country_code       = \"US\"\n  district_or_county = \"King\"\n  full_name          = \"My Name\"\n  phone_number       = \"+64211111111\"\n  postal_code        = \"98101\"\n  state_or_region    = \"WA\"\n  website_url        = \"https://www.examplecorp.com\"\n}"
            }
        ],
        fields: [
            { name: 'full_name', label: 'Full Name', type: 'string', required: true, description: 'The full name of the primary contact address.' },
            { name: 'company_name', label: 'Company Name', type: 'string', required: true, description: 'The name of the company associated with the primary contact information, if any.' },
            { name: 'address_line_1', label: 'Address Line 1', type: 'string', required: true, description: 'The first line of the primary contact address.' },
            { name: 'city', label: 'City', type: 'string', required: true, description: 'The city of the primary contact address.' },
            { name: 'country_code', label: 'Country Code', type: 'string', required: true, description: 'The ISO-3166 two-letter country code for the primary contact address.' },
            { name: 'postal_code', label: 'Postal Code', type: 'string', required: true, description: 'The postal code of the primary contact address.' },
            { name: 'phone_number', label: 'Phone Number', type: 'string', required: true, description: 'The phone number of the primary contact information. The number will be validated and, in some countries, checked for activation.' },
            { name: 'account_id', label: 'Account ID', type: 'string', required: false, description: 'The ID of the target account when managing member accounts. Will manage current user\'s account by default if omitted.' }
        ]
    },
    'aws-account-region': {
        type: 'aws-account-region',
        label: 'Account Region',
        category: 'Account',
        service: 'Account',
        icon: 'aws-organizations',
        color: '#f59e0b',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/account_region',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_account_region\" \"example\" {\n  region_name = \"ap-southeast-3\"\n  enabled     = true\n}"
            }
        ],
        fields: [
            { name: 'region_name', label: 'Region Name', type: 'string', required: true, description: 'The region name to manage.' },
            { name: 'enabled', label: 'Enabled', type: 'boolean', required: true, defaultValue: true, description: 'Whether the region is enabled.' },
            { name: 'account_id', label: 'Account ID', type: 'string', required: false, description: 'The ID of the target account when managing member accounts. Will manage current user\'s account by default if omitted. To use this parameter, the caller must be an identity in the organization\'s management account or a delegated administrator account. The specified account ID must also be a member account in the same organization. The organization must have all features enabled, and the organization must have trusted access enabled for the Account Management service, and optionally a delegated admin account assigned.' }
        ]
    },
    // Amazon Q Business
    'aws-qbusiness-application': {
        type: 'aws-qbusiness-application',
        label: 'Q Business App',
        category: 'Qbusiness',
        service: 'Qbusiness',
        icon: 'aws-q', // Assuming generic or specific icon exists, otherwise fallback
        color: '#d946ef',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/qbusiness_application',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_qbusiness_application\" \"example\" {\n  display_name                 = \"example-app\"\n  iam_service_role_arn         = aws_iam_role.example.arn\n  identity_center_instance_arn = tolist(data.aws_ssoadmin_instances.example.arns)[0]\n\n  attachments_configuration {\n    attachments_control_mode = \"ENABLED\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'display_name', label: 'Display Name', type: 'string', required: true, description: 'Name of the Amazon Q application.' },
            { name: 'instance_arn', label: 'Instance ARN', type: 'string', required: false, description: 'IAM Identity Center Instance ARN' },
            { name: 'role_arn', label: 'IAM Role ARN', type: 'string', required: true }
        ]
    },
    'aws-qbusiness-index': {
        type: 'aws-qbusiness-index',
        label: 'Q Business Index',
        category: 'Machine Learning',
        service: 'Machine Learning',
        icon: 'aws-q',
        color: '#d946ef',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/qbusiness_index',
        fields: [
            { name: 'application_id', label: 'Application ID', type: 'string', required: true },
            { name: 'display_name', label: 'Display Name', type: 'string', required: true },
            { name: 'type', label: 'Type', type: 'select', required: false, options: ['ENTERPRISE', 'STARTER'], defaultValue: 'ENTERPRISE' }
        ]
    },
    'aws-qbusiness-web-experience': {
        type: 'aws-qbusiness-web-experience',
        label: 'Q Web Experience',
        category: 'Machine Learning',
        service: 'Machine Learning',
        icon: 'aws-q',
        color: '#d946ef',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/qbusiness_web_experience',
        fields: [
            { name: 'application_id', label: 'Application ID', type: 'string', required: true },
            { name: 'title', label: 'Title', type: 'string', required: false },
            { name: 'subtitle', label: 'Subtitle', type: 'string', required: false },
            { name: 'role_arn', label: 'IAM Role ARN', type: 'string', required: false }
        ]
    },
    'aws-qbusiness-user': {
        type: 'aws-qbusiness-user',
        label: 'Q Business User',
        category: 'Machine Learning',
        service: 'Machine Learning',
        icon: 'aws-q',
        color: '#d946ef',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/qbusiness_user',
        fields: [
            { name: 'application_id', label: 'Application ID', type: 'string', required: true },
            { name: 'user_id', label: 'User ID', type: 'string', required: true, description: 'Email or User ID' },
            { name: 'user_type', label: 'User Type', type: 'select', required: false, options: ['INDEX_USER', 'IDENTITY_CENTER_USER'], defaultValue: 'IDENTITY_CENTER_USER' }
        ]
    },
    // Amplify
    'aws-amplify-app': {
        type: 'aws-amplify-app',
        label: 'Amplify App',
        category: 'Amplify',
        service: 'Amplify',
        icon: 'aws-amplify',
        color: '#ff9900',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/amplify_app',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_amplify_app\" \"example\" {\n  name       = \"example\"\n  repository = \"https://github.com/example/app\"\n\n  # The default build_spec added by the Amplify Console for React.\n  build_spec = <<-EOT\n    version: 0.1\n    frontend:\n      phases:\n        preBuild:\n          commands:\n            - yarn install\n        build:\n          commands:\n            - yarn run build\n      artifacts:\n        baseDirectory: build\n        files:\n          - '**/*'\n      cache:\n        paths:\n          - node_modules/**/*\n  EOT\n\n  # The default rewrites and redirects added by the Amplify Console.\n  custom_rule {\n    source = \"/<*>\"\n    status = \"404\"\n    target = \"/index.html\"\n  }\n\n  environment_variables = {\n    ENV = \"test\"\n  }\n}"
            },
            {
                "name": "Repository with Tokens",
                "code_block": "resource \"aws_amplify_app\" \"example\" {\n  name       = \"example\"\n  repository = \"https://github.com/example/app\"\n\n  # GitHub personal access token\n  access_token = \"...\"\n}"
            },
            {
                "name": "Auto Branch Creation",
                "code_block": "resource \"aws_amplify_app\" \"example\" {\n  name = \"example\"\n\n  enable_auto_branch_creation = true\n\n  # The default patterns added by the Amplify Console.\n  auto_branch_creation_patterns = [\n    \"*\",\n    \"*/**\",\n  ]\n\n  auto_branch_creation_config {\n    # Enable auto build for the created branch.\n    enable_auto_build = true\n  }\n}"
            },
            {
                "name": "Basic Authorization",
                "code_block": "resource \"aws_amplify_app\" \"example\" {\n  name = \"example\"\n\n  enable_basic_auth      = true\n  basic_auth_credentials = base64encode(\"username1:password1\")\n}"
            },
            {
                "name": "Rewrites and Redirects",
                "code_block": "resource \"aws_amplify_app\" \"example\" {\n  name = \"example\"\n\n  # Reverse Proxy Rewrite for API requests\n  # https://docs.aws.amazon.com/amplify/latest/userguide/redirects.html#reverse-proxy-rewrite\n  custom_rule {\n    source = \"/api/<*>\"\n    status = \"200\"\n    target = \"https://api.example.com/api/<*>\"\n  }\n\n  # Redirects for Single Page Web Apps (SPA)\n  # https://docs.aws.amazon.com/amplify/latest/userguide/redirects.html#redirects-for-single-page-web-apps-spa\n  custom_rule {\n    source = \"</^[^.]+$|\\\\.(?!(css|gif|ico|jpg|js|png|txt|svg|woff|ttf|map|json)$)([^.]+$)/>\"\n    status = \"200\"\n    target = \"/index.html\"\n  }\n}"
            },
            {
                "name": "Custom Image",
                "code_block": "resource \"aws_amplify_app\" \"example\" {\n  name = \"example\"\n\n  environment_variables = {\n    \"_CUSTOM_IMAGE\" = \"node:16\",\n  }\n}"
            },
            {
                "name": "Custom Headers",
                "code_block": "resource \"aws_amplify_app\" \"example\" {\n  name = \"example\"\n\n  custom_headers = <<-EOT\n    customHeaders:\n      - pattern: '**'\n        headers:\n          - key: 'Strict-Transport-Security'\n            value: 'max-age=31536000; includeSubDomains'\n          - key: 'X-Frame-Options'\n            value: 'SAMEORIGIN'\n          - key: 'X-XSS-Protection'\n            value: '1; mode=block'\n          - key: 'X-Content-Type-Options'\n            value: 'nosniff'\n          - key: 'Content-Security-Policy'\n            value: \"default-src 'self'\"\n  EOT\n}"
            },
            {
                "name": "Job Config",
                "code_block": "resource \"aws_amplify_app\" \"example\" {\n  name = \"example\"\n\n  job_config {\n    build_compute_type = \"STANDARD_8GB\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name for an Amplify app.' },
            { name: 'repository', label: 'Repository', type: 'string', required: false, description: 'Repository for an Amplify app.' },
            { name: 'platform', label: 'Platform', type: 'select', required: false, options: ['WEB', 'WEB_COMPUTE', 'WEB_DYNAMIC'], defaultValue: 'WEB', description: 'Platform or framework for an Amplify app. Valid values: `WEB`, `WEB_COMPUTE`. Default value: `WEB`.' },
            { name: 'iam_service_role_arn', label: 'IAM Service Role ARN', type: 'string', required: false, description: 'AWS Identity and Access Management (IAM) service role for an Amplify app.' }
        ]
    },
    'aws-amplify-branch': {
        type: 'aws-amplify-branch',
        label: 'Amplify Branch',
        category: 'Amplify',
        service: 'Amplify',
        icon: 'aws-amplify',
        color: '#ff9900',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/amplify_branch',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_amplify_app\" \"example\" {\n  name = \"app\"\n}\n\nresource \"aws_amplify_branch\" \"master\" {\n  app_id      = aws_amplify_app.example.id\n  branch_name = \"master\"\n\n  framework = \"React\"\n  stage     = \"PRODUCTION\"\n\n  environment_variables = {\n    REACT_APP_API_SERVER = \"https://api.example.com\"\n  }\n}"
            },
            {
                "name": "Basic Authentication",
                "code_block": "resource \"aws_amplify_app\" \"example\" {\n  name = \"app\"\n}\n\nresource \"aws_amplify_branch\" \"master\" {\n  app_id      = aws_amplify_app.example.id\n  branch_name = \"master\"\n\n  enable_basic_auth      = true\n  basic_auth_credentials = base64encode(\"username:password\")\n}"
            },
            {
                "name": "Notifications",
                "code_block": "resource \"aws_amplify_app\" \"example\" {\n  name = \"app\"\n}\n\nresource \"aws_amplify_branch\" \"master\" {\n  app_id      = aws_amplify_app.example.id\n  branch_name = \"master\"\n\n  # Enable SNS notifications.\n  enable_notification = true\n}\n\n# EventBridge Rule for Amplify notifications\n\nresource \"aws_cloudwatch_event_rule\" \"amplify_app_master\" {\n  name        = \"amplify-${aws_amplify_app.app.id}-${aws_amplify_branch.master.branch_name}-branch-notification\"\n  description = \"AWS Amplify build notifications for :  App: ${aws_amplify_app.app.id} Branch: ${aws_amplify_branch.master.branch_name}\"\n\n  event_pattern = jsonencode({\n    \"detail\" = {\n      \"appId\" = [\n        aws_amplify_app.example.id\n      ]\n      \"branchName\" = [\n        aws_amplify_branch.master.branch_name\n      ],\n      \"jobStatus\" = [\n        \"SUCCEED\",\n        \"FAILED\",\n        \"STARTED\"\n      ]\n    }\n    \"detail-type\" = [\n      \"Amplify Deployment Status Change\"\n    ]\n    \"source\" = [\n      \"aws.amplify\"\n    ]\n  })\n}\n\nresource \"aws_cloudwatch_event_target\" \"amplify_app_master\" {\n  rule      = aws_cloudwatch_event_rule.amplify_app_master.name\n  target_id = aws_amplify_branch.master.branch_name\n  arn       = aws_sns_topic.amplify_app_master.arn\n\n  input_transformer {\n    input_paths = {\n      jobId  = \"$.detail.jobId\"\n      appId  = \"$.detail.appId\"\n      region = \"$.region\"\n      branch = \"$.detail.branchName\"\n      status = \"$.detail.jobStatus\"\n    }\n\n    input_template = \"\\\"Build notification from the AWS Amplify Console for app: https://<branch>.<appId>.amplifyapp.com/. Your build status is <status>. Go to https://console.aws.amazon.com/amplify/home?region=<region>#<appId>/<branch>/<jobId> to view details on your build. \\\"\"\n  }\n}\n\n# SNS Topic for Amplify notifications\n\nresource \"aws_sns_topic\" \"amplify_app_master\" {\n  name = \"amplify-${aws_amplify_app.app.id}_${aws_amplify_branch.master.branch_name}\"\n}\n\ndata \"aws_iam_policy_document\" \"amplify_app_master\" {\n  statement {\n    sid = \"Allow_Publish_Events ${aws_amplify_branch.master.arn}\"\n\n    effect = \"Allow\"\n\n    actions = [\n      \"SNS:Publish\",\n    ]\n\n    principals {\n      type = \"Service\"\n      identifiers = [\n        \"events.amazonaws.com\",\n      ]\n    }\n\n    resources = [\n      aws_sns_topic.amplify_app_master.arn,\n    ]\n  }\n}\n\nresource \"aws_sns_topic_policy\" \"amplify_app_master\" {\n  arn    = aws_sns_topic.amplify_app_master.arn\n  policy = data.aws_iam_policy_document.amplify_app_master.json\n}\n\nresource \"aws_sns_topic_subscription\" \"this\" {\n  topic_arn = aws_sns_topic.amplify_app_master.arn\n  protocol  = \"email\"\n  endpoint  = \"user@acme.com\"\n}"
            }
        ],
        fields: [
            { name: 'app_id', label: 'App ID', type: 'string', required: true, description: 'Unique ID for an Amplify app.' },
            { name: 'branch_name', label: 'Branch Name', type: 'string', required: true, description: 'Name for the branch.' },
            { name: 'framework', label: 'Framework', type: 'string', required: false, description: 'Framework for the branch.' }
        ]
    },
    'aws-amplify-backend-environment': {
        type: 'aws-amplify-backend-environment',
        label: 'Backend Env',
        category: 'Amplify',
        service: 'Amplify',
        icon: 'aws-amplify',
        color: '#ff9900',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/amplify_backend_environment',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_amplify_app\" \"example\" {\n  name = \"example\"\n}\n\nresource \"aws_amplify_backend_environment\" \"example\" {\n  app_id           = aws_amplify_app.example.id\n  environment_name = \"example\"\n\n  deployment_artifacts = \"app-example-deployment\"\n  stack_name           = \"amplify-app-example\"\n}"
            }
        ],
        fields: [
            { name: 'app_id', label: 'App ID', type: 'string', required: true, description: 'Unique ID for an Amplify app.' },
            { name: 'environment_name', label: 'Environment Name', type: 'string', required: true, description: 'Name for the backend environment.' }
        ]
    },
    'aws-amplify-domain-association': {
        type: 'aws-amplify-domain-association',
        label: 'Domain Association',
        category: 'Amplify',
        service: 'Amplify',
        icon: 'aws-amplify',
        color: '#ff9900',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/amplify_domain_association',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_amplify_app\" \"example\" {\n  name = \"app\"\n\n  # Setup redirect from https://example.com to https://www.example.com\n  custom_rule {\n    source = \"https://example.com\"\n    status = \"302\"\n    target = \"https://www.example.com\"\n  }\n}\n\nresource \"aws_amplify_branch\" \"master\" {\n  app_id      = aws_amplify_app.example.id\n  branch_name = \"master\"\n}\n\nresource \"aws_amplify_domain_association\" \"example\" {\n  app_id      = aws_amplify_app.example.id\n  domain_name = \"example.com\"\n\n  # https://example.com\n  sub_domain {\n    branch_name = aws_amplify_branch.master.branch_name\n    prefix      = \"\"\n  }\n\n  # https://www.example.com\n  sub_domain {\n    branch_name = aws_amplify_branch.master.branch_name\n    prefix      = \"www\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'app_id', label: 'App ID', type: 'string', required: true, description: 'Unique ID for an Amplify app.' },
            { name: 'domain_name', label: 'Domain Name', type: 'string', required: true, description: 'Domain name for the domain association.' },
            { name: 'wait_for_verification', label: 'Wait Verification', type: 'boolean', required: false, defaultValue: true, description: 'If enabled, the resource will wait for the domain association status to change to `PENDING_DEPLOYMENT` or `AVAILABLE`. Setting this to `false` will skip the process. Default: `true`.' }
        ]
    },
    'aws-amplify-webhook': {
        type: 'aws-amplify-webhook',
        label: 'Amplify Webhook',
        category: 'Amplify',
        service: 'Amplify',
        icon: 'aws-amplify',
        color: '#ff9900',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/amplify_webhook',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_amplify_app\" \"example\" {\n  name = \"app\"\n}\n\nresource \"aws_amplify_branch\" \"master\" {\n  app_id      = aws_amplify_app.example.id\n  branch_name = \"master\"\n}\n\nresource \"aws_amplify_webhook\" \"master\" {\n  app_id      = aws_amplify_app.example.id\n  branch_name = aws_amplify_branch.master.branch_name\n  description = \"triggermaster\"\n}"
            }
        ],
        fields: [
            { name: 'app_id', label: 'App ID', type: 'string', required: true, description: 'Unique ID for an Amplify app.' },
            { name: 'branch_name', label: 'Branch Name', type: 'string', required: true, description: 'Name for a branch that is part of the Amplify app.' },
            { name: 'description', label: 'Description', type: 'string', required: false, description: 'Description for a webhook.' }
        ]
    },
    // App Mesh
    'aws-appmesh-mesh': {
        type: 'aws-appmesh-mesh',
        label: 'App Mesh',
        category: 'Appmesh',
        service: 'Appmesh',
        icon: 'aws-app-mesh',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appmesh_mesh',
        examples: [
            {
                "name": "Basic",
                "code_block": "resource \"aws_appmesh_mesh\" \"simple\" {\n  name = \"simpleapp\"\n}"
            },
            {
                "name": "Egress Filter",
                "code_block": "resource \"aws_appmesh_mesh\" \"simple\" {\n  name = \"simpleapp\"\n\n  spec {\n    egress_filter {\n      type = \"ALLOW_ALL\"\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name to use for the service mesh. Must be between 1 and 255 characters in length.' },
            { name: 'spec_egress_filter_type', label: 'Egress Filter', type: 'select', required: false, options: ['ALLOW_ALL', 'DROP_ALL'], defaultValue: 'ALLOW_ALL' }
        ]
    },
    'aws-appmesh-virtual-node': {
        type: 'aws-appmesh-virtual-node',
        label: 'Virtual Node',
        category: 'Appmesh',
        service: 'Appmesh',
        icon: 'aws-app-mesh',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appmesh_virtual_node',
        examples: [
            {
                "name": "Basic",
                "code_block": "resource \"aws_appmesh_virtual_node\" \"serviceb1\" {\n  name      = \"serviceBv1\"\n  mesh_name = aws_appmesh_mesh.simple.id\n\n  spec {\n    backend {\n      virtual_service {\n        virtual_service_name = \"servicea.simpleapp.local\"\n      }\n    }\n\n    listener {\n      port_mapping {\n        port     = 8080\n        protocol = \"http\"\n      }\n    }\n\n    service_discovery {\n      dns {\n        hostname = \"serviceb.simpleapp.local\"\n      }\n    }\n  }\n}"
            },
            {
                "name": "AWS Cloud Map Service Discovery",
                "code_block": "resource \"aws_service_discovery_http_namespace\" \"example\" {\n  name = \"example-ns\"\n}\n\nresource \"aws_appmesh_virtual_node\" \"serviceb1\" {\n  name      = \"serviceBv1\"\n  mesh_name = aws_appmesh_mesh.simple.id\n\n  spec {\n    backend {\n      virtual_service {\n        virtual_service_name = \"servicea.simpleapp.local\"\n      }\n    }\n\n    listener {\n      port_mapping {\n        port     = 8080\n        protocol = \"http\"\n      }\n    }\n\n    service_discovery {\n      aws_cloud_map {\n        attributes = {\n          stack = \"blue\"\n        }\n\n        service_name   = \"serviceb1\"\n        namespace_name = aws_service_discovery_http_namespace.example.name\n      }\n    }\n  }\n}"
            },
            {
                "name": "Listener Health Check",
                "code_block": "resource \"aws_appmesh_virtual_node\" \"serviceb1\" {\n  name      = \"serviceBv1\"\n  mesh_name = aws_appmesh_mesh.simple.id\n\n  spec {\n    backend {\n      virtual_service {\n        virtual_service_name = \"servicea.simpleapp.local\"\n      }\n    }\n\n    listener {\n      port_mapping {\n        port     = 8080\n        protocol = \"http\"\n      }\n\n      health_check {\n        protocol            = \"http\"\n        path                = \"/ping\"\n        healthy_threshold   = 2\n        unhealthy_threshold = 2\n        timeout_millis      = 2000\n        interval_millis     = 5000\n      }\n    }\n\n    service_discovery {\n      dns {\n        hostname = \"serviceb.simpleapp.local\"\n      }\n    }\n  }\n}"
            },
            {
                "name": "Logging",
                "code_block": "resource \"aws_appmesh_virtual_node\" \"serviceb1\" {\n  name      = \"serviceBv1\"\n  mesh_name = aws_appmesh_mesh.simple.id\n\n  spec {\n    backend {\n      virtual_service {\n        virtual_service_name = \"servicea.simpleapp.local\"\n      }\n    }\n\n    listener {\n      port_mapping {\n        port     = 8080\n        protocol = \"http\"\n      }\n    }\n\n    service_discovery {\n      dns {\n        hostname = \"serviceb.simpleapp.local\"\n      }\n    }\n\n    logging {\n      access_log {\n        file {\n          path = \"/dev/stdout\"\n        }\n      }\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'mesh_name', label: 'Mesh Name', type: 'string', required: true, description: 'Name of the service mesh in which to create the virtual node. Must be between 1 and 255 characters in length.' },
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name to use for the virtual node. Must be between 1 and 255 characters in length.' },
            { name: 'spec_backend_defaults_client_policy_tls_enforce', label: 'Enforce TLS', type: 'boolean', required: false, defaultValue: true }
        ]
    },
    'aws-appmesh-virtual-service': {
        type: 'aws-appmesh-virtual-service',
        label: 'Virtual Service',
        category: 'Appmesh',
        service: 'Appmesh',
        icon: 'aws-app-mesh',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appmesh_virtual_service',
        examples: [
            {
                "name": "Virtual Node Provider",
                "code_block": "resource \"aws_appmesh_virtual_service\" \"servicea\" {\n  name      = \"servicea.simpleapp.local\"\n  mesh_name = aws_appmesh_mesh.simple.id\n\n  spec {\n    provider {\n      virtual_node {\n        virtual_node_name = aws_appmesh_virtual_node.serviceb1.name\n      }\n    }\n  }\n}"
            },
            {
                "name": "Virtual Router Provider",
                "code_block": "resource \"aws_appmesh_virtual_service\" \"servicea\" {\n  name      = \"servicea.simpleapp.local\"\n  mesh_name = aws_appmesh_mesh.simple.id\n\n  spec {\n    provider {\n      virtual_router {\n        virtual_router_name = aws_appmesh_virtual_router.serviceb.name\n      }\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'mesh_name', label: 'Mesh Name', type: 'string', required: true, description: 'Name of the service mesh in which to create the virtual service. Must be between 1 and 255 characters in length.' },
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name to use for the virtual service. Must be between 1 and 255 characters in length.' },
            { name: 'spec_provider_virtual_node_name', label: 'Virtual Node Name', type: 'string', required: false }
        ]
    },
    'aws-appmesh-virtual-router': {
        type: 'aws-appmesh-virtual-router',
        label: 'Virtual Router',
        category: 'Appmesh',
        service: 'Appmesh',
        icon: 'aws-app-mesh',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appmesh_virtual_router',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_appmesh_virtual_router\" \"serviceb\" {\n  name      = \"serviceB\"\n  mesh_name = aws_appmesh_mesh.simple.id\n\n  spec {\n    listener {\n      port_mapping {\n        port     = 8080\n        protocol = \"http\"\n      }\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'mesh_name', label: 'Mesh Name', type: 'string', required: true, description: 'Name of the service mesh in which to create the virtual router. Must be between 1 and 255 characters in length.' },
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name to use for the virtual router. Must be between 1 and 255 characters in length.' },
            { name: 'spec_listener_port_mapping_port', label: 'Port', type: 'number', required: true, defaultValue: 8080 },
            { name: 'spec_listener_port_mapping_protocol', label: 'Protocol', type: 'select', required: true, options: ['http', 'tcp', 'http2', 'grpc'], defaultValue: 'http' }
        ]
    },
    'aws-appmesh-route': {
        type: 'aws-appmesh-route',
        label: 'App Mesh Route',
        category: 'Appmesh',
        service: 'Appmesh',
        icon: 'aws-app-mesh',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appmesh_route',
        examples: [
            {
                "name": "HTTP Routing",
                "code_block": "resource \"aws_appmesh_route\" \"serviceb\" {\n  name                = \"serviceB-route\"\n  mesh_name           = aws_appmesh_mesh.simple.id\n  virtual_router_name = aws_appmesh_virtual_router.serviceb.name\n\n  spec {\n    http_route {\n      match {\n        prefix = \"/\"\n      }\n\n      action {\n        weighted_target {\n          virtual_node = aws_appmesh_virtual_node.serviceb1.name\n          weight       = 90\n        }\n\n        weighted_target {\n          virtual_node = aws_appmesh_virtual_node.serviceb2.name\n          weight       = 10\n        }\n      }\n    }\n  }\n}"
            },
            {
                "name": "HTTP Header Routing",
                "code_block": "resource \"aws_appmesh_route\" \"serviceb\" {\n  name                = \"serviceB-route\"\n  mesh_name           = aws_appmesh_mesh.simple.id\n  virtual_router_name = aws_appmesh_virtual_router.serviceb.name\n\n  spec {\n    http_route {\n      match {\n        method = \"POST\"\n        prefix = \"/\"\n        scheme = \"https\"\n\n        header {\n          name = \"clientRequestId\"\n\n          match {\n            prefix = \"123\"\n          }\n        }\n      }\n\n      action {\n        weighted_target {\n          virtual_node = aws_appmesh_virtual_node.serviceb.name\n          weight       = 100\n        }\n      }\n    }\n  }\n}"
            },
            {
                "name": "Retry Policy",
                "code_block": "resource \"aws_appmesh_route\" \"serviceb\" {\n  name                = \"serviceB-route\"\n  mesh_name           = aws_appmesh_mesh.simple.id\n  virtual_router_name = aws_appmesh_virtual_router.serviceb.name\n\n  spec {\n    http_route {\n      match {\n        prefix = \"/\"\n      }\n\n      retry_policy {\n        http_retry_events = [\n          \"server-error\",\n        ]\n        max_retries = 1\n\n        per_retry_timeout {\n          unit  = \"s\"\n          value = 15\n        }\n      }\n\n      action {\n        weighted_target {\n          virtual_node = aws_appmesh_virtual_node.serviceb.name\n          weight       = 100\n        }\n      }\n    }\n  }\n}"
            },
            {
                "name": "TCP Routing",
                "code_block": "resource \"aws_appmesh_route\" \"serviceb\" {\n  name                = \"serviceB-route\"\n  mesh_name           = aws_appmesh_mesh.simple.id\n  virtual_router_name = aws_appmesh_virtual_router.serviceb.name\n\n  spec {\n    tcp_route {\n      action {\n        weighted_target {\n          virtual_node = aws_appmesh_virtual_node.serviceb1.name\n          weight       = 100\n        }\n      }\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'mesh_name', label: 'Mesh Name', type: 'string', required: true, description: 'Name of the service mesh in which to create the route. Must be between 1 and 255 characters in length.' },
            { name: 'virtual_router_name', label: 'Virtual Router Name', type: 'string', required: true, description: 'Name of the virtual router in which to create the route. Must be between 1 and 255 characters in length.' },
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name to use for the route. Must be between 1 and 255 characters in length.' }
        ]
    },
    'aws-appmesh-virtual-gateway': {
        type: 'aws-appmesh-virtual-gateway',
        label: 'Virtual Gateway',
        category: 'Appmesh',
        service: 'Appmesh',
        icon: 'aws-app-mesh',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appmesh_virtual_gateway',
        examples: [
            {
                "name": "Basic",
                "code_block": "resource \"aws_appmesh_virtual_gateway\" \"example\" {\n  name      = \"example-virtual-gateway\"\n  mesh_name = \"example-service-mesh\"\n\n  spec {\n    listener {\n      port_mapping {\n        port     = 8080\n        protocol = \"http\"\n      }\n    }\n  }\n\n  tags = {\n    Environment = \"test\"\n  }\n}"
            },
            {
                "name": "Access Logs and TLS",
                "code_block": "resource \"aws_appmesh_virtual_gateway\" \"example\" {\n  name      = \"example-virtual-gateway\"\n  mesh_name = \"example-service-mesh\"\n\n  spec {\n    listener {\n      port_mapping {\n        port     = 8080\n        protocol = \"http\"\n      }\n\n      tls {\n        certificate {\n          acm {\n            certificate_arn = aws_acm_certificate.example.arn\n          }\n        }\n\n        mode = \"STRICT\"\n      }\n    }\n\n    logging {\n      access_log {\n        file {\n          path = \"/var/log/access.log\"\n        }\n      }\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'mesh_name', label: 'Mesh Name', type: 'string', required: true, description: 'Name of the service mesh in which to create the virtual gateway. Must be between 1 and 255 characters in length.' },
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name to use for the virtual gateway. Must be between 1 and 255 characters in length.' },
            { name: 'spec_listener_port_mapping_port', label: 'Port', type: 'number', required: true, defaultValue: 9080 },
            { name: 'spec_listener_port_mapping_protocol', label: 'Protocol', type: 'select', required: true, options: ['http', 'tcp', 'http2', 'grpc'], defaultValue: 'http' }
        ]
    },
    'aws-appmesh-gateway-route': {
        type: 'aws-appmesh-gateway-route',
        label: 'Gateway Route',
        category: 'Appmesh',
        service: 'Appmesh',
        icon: 'aws-app-mesh',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appmesh_gateway_route',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_appmesh_gateway_route\" \"example\" {\n  name                 = \"example-gateway-route\"\n  mesh_name            = \"example-service-mesh\"\n  virtual_gateway_name = aws_appmesh_virtual_gateway.example.name\n\n  spec {\n    http_route {\n      action {\n        target {\n          virtual_service {\n            virtual_service_name = aws_appmesh_virtual_service.example.name\n          }\n        }\n      }\n\n      match {\n        prefix = \"/\"\n      }\n    }\n  }\n\n  tags = {\n    Environment = \"test\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'mesh_name', label: 'Mesh Name', type: 'string', required: true, description: 'Name of the service mesh in which to create the gateway route. Must be between 1 and 255 characters in length.' },
            { name: 'virtual_gateway_name', label: 'Virtual Gateway Name', type: 'string', required: true, description: 'Name of the [virtual gateway](/docs/providers/aws/r/appmesh_virtual_gateway.html) to associate the gateway route with. Must be between 1 and 255 characters in length.' },
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name to use for the gateway route. Must be between 1 and 255 characters in length.' }
        ]
    },
    // App Runner
    'aws-apprunner-service': {
        type: 'aws-apprunner-service',
        label: 'App Runner Service',
        category: 'Apprunner',
        service: 'Apprunner',
        icon: 'aws-app-runner',
        color: '#d946ef',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/apprunner_service',
        examples: [
            {
                "name": "Service with a Code Repository Source",
                "code_block": "resource \"aws_apprunner_service\" \"example\" {\n  service_name = \"example\"\n\n  source_configuration {\n    authentication_configuration {\n      connection_arn = aws_apprunner_connection.example.arn\n    }\n    code_repository {\n      code_configuration {\n        code_configuration_values {\n          build_command = \"python setup.py develop\"\n          port          = \"8000\"\n          runtime       = \"PYTHON_3\"\n          start_command = \"python runapp.py\"\n        }\n        configuration_source = \"API\"\n      }\n      repository_url = \"https://github.com/example/my-example-python-app\"\n      source_code_version {\n        type  = \"BRANCH\"\n        value = \"main\"\n      }\n    }\n  }\n\n  network_configuration {\n    egress_configuration {\n      egress_type       = \"VPC\"\n      vpc_connector_arn = aws_apprunner_vpc_connector.connector.arn\n    }\n  }\n\n  tags = {\n    Name = \"example-apprunner-service\"\n  }\n}"
            },
            {
                "name": "Service with an Image Repository Source",
                "code_block": "resource \"aws_apprunner_service\" \"example\" {\n  service_name = \"example\"\n\n  source_configuration {\n    image_repository {\n      image_configuration {\n        port = \"8000\"\n      }\n      image_identifier      = \"public.ecr.aws/aws-containers/hello-app-runner:latest\"\n      image_repository_type = \"ECR_PUBLIC\"\n    }\n    auto_deployments_enabled = false\n  }\n\n  tags = {\n    Name = \"example-apprunner-service\"\n  }\n}"
            },
            {
                "name": "Service with Observability Configuration",
                "code_block": "resource \"aws_apprunner_service\" \"example\" {\n  service_name = \"example\"\n\n  observability_configuration {\n    observability_configuration_arn = aws_apprunner_observability_configuration.example.arn\n    observability_enabled           = true\n  }\n\n  source_configuration {\n    image_repository {\n      image_configuration {\n        port = \"8000\"\n      }\n      image_identifier      = \"public.ecr.aws/aws-containers/hello-app-runner:latest\"\n      image_repository_type = \"ECR_PUBLIC\"\n    }\n    auto_deployments_enabled = false\n  }\n\n  tags = {\n    Name = \"example-apprunner-service\"\n  }\n}\n\nresource \"aws_apprunner_observability_configuration\" \"example\" {\n  observability_configuration_name = \"example\"\n\n  trace_configuration {\n    vendor = \"AWSXRAY\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'service_name', label: 'Service Name', type: 'string', required: true },
            { name: 'source_configuration_image_repository_image_identifier', label: 'Image Identifier', type: 'string', required: false, description: 'ECR Image URI' },
            { name: 'source_configuration_image_repository_image_repository_type', label: 'Repository Type', type: 'select', required: false, options: ['ECR', 'ECR_PUBLIC'], defaultValue: 'ECR' }
        ]
    },
    'aws-apprunner-vpc-connector': {
        type: 'aws-apprunner-vpc-connector',
        label: 'VPC Connector',
        category: 'Apprunner',
        service: 'Apprunner',
        icon: 'aws-app-runner',
        color: '#d946ef',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/apprunner_vpc_connector',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_apprunner_vpc_connector\" \"connector\" {\n  vpc_connector_name = \"name\"\n  subnets            = [\"subnet1\", \"subnet2\"]\n  security_groups    = [\"sg1\", \"sg2\"]\n}"
            }
        ],
        fields: [
            { name: 'vpc_connector_name', label: 'Name', type: 'string', required: true, description: 'Name for the VPC connector.' },
            { name: 'subnets', label: 'Subnets', type: 'string', required: true, description: 'List of Subnet IDs' },
            { name: 'security_groups', label: 'Security Groups', type: 'string', required: false, description: 'List of Security Group IDs' }
        ]
    },
    'aws-apprunner-auto-scaling-configuration-version': {
        type: 'aws-apprunner-auto-scaling-configuration-version',
        label: 'Auto Scaling Config',
        category: 'Apprunner',
        service: 'Apprunner',
        icon: 'aws-app-runner',
        color: '#d946ef',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/apprunner_auto_scaling_configuration_version',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_apprunner_auto_scaling_configuration_version\" \"example\" {\n  auto_scaling_configuration_name = \"example\"\n\n  max_concurrency = 50\n  max_size        = 10\n  min_size        = 2\n\n  tags = {\n    Name = \"example-apprunner-autoscaling\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'auto_scaling_configuration_name', label: 'Name', type: 'string', required: true },
            { name: 'max_concurrency', label: 'Max Concurrency', type: 'number', required: false, defaultValue: 100 },
            { name: 'max_size', label: 'Max Size', type: 'number', required: false, defaultValue: 25 },
            { name: 'min_size', label: 'Min Size', type: 'number', required: false, defaultValue: 1 }
        ]
    },
    'aws-apprunner-connection': {
        type: 'aws-apprunner-connection',
        label: 'App Runner Connection',
        category: 'Apprunner',
        service: 'Apprunner',
        icon: 'aws-app-runner',
        color: '#d946ef',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/apprunner_connection',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_apprunner_connection\" \"example\" {\n  connection_name = \"example\"\n  provider_type   = \"GITHUB\"\n\n  tags = {\n    Name = \"example-apprunner-connection\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'connection_name', label: 'Connection Name', type: 'string', required: true, description: 'Name of the connection.' },
            { name: 'provider_type', label: 'Provider Type', type: 'select', required: true, options: ['GITHUB'], defaultValue: 'GITHUB', description: 'Source repository provider. Valid values: `GITHUB`.' }
        ]
    },
    'aws-apprunner-custom-domain-association': {
        type: 'aws-apprunner-custom-domain-association',
        label: 'Custom Domain',
        category: 'Apprunner',
        service: 'Apprunner',
        icon: 'aws-app-runner',
        color: '#d946ef',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/apprunner_custom_domain_association',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_apprunner_custom_domain_association\" \"example\" {\n  domain_name = \"example.com\"\n  service_arn = aws_apprunner_service.example.arn\n}"
            }
        ],
        fields: [
            { name: 'service_arn', label: 'Service ARN', type: 'string', required: true, description: 'ARN of the App Runner service.' },
            { name: 'domain_name', label: 'Domain Name', type: 'string', required: true, description: 'Custom domain endpoint to association. Specify a base domain e.g., `example.com` or a subdomain e.g., `subdomain.example.com`.' },
            { name: 'enable_www_subdomain', label: 'Enable WWW', type: 'boolean', required: false, defaultValue: true }
        ]
    },
    'aws-apprunner-observability-configuration': {
        type: 'aws-apprunner-observability-configuration',
        label: 'Observability Config',
        category: 'Apprunner',
        service: 'Apprunner',
        icon: 'aws-app-runner',
        color: '#d946ef',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/apprunner_observability_configuration',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_apprunner_observability_configuration\" \"example\" {\n  observability_configuration_name = \"example\"\n\n  trace_configuration {\n    vendor = \"AWSXRAY\"\n  }\n\n  tags = {\n    Name = \"example-apprunner-observability-configuration\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'observability_configuration_name', label: 'Name', type: 'string', required: true },
            { name: 'trace_configuration_vendor', label: 'Vendor', type: 'select', required: false, options: ['AWSXRAY'], defaultValue: 'AWSXRAY' }
        ]
    },
    'aws-apprunner-vpc-ingress-connection': {
        type: 'aws-apprunner-vpc-ingress-connection',
        label: 'VPC Ingress',
        category: 'Apprunner',
        service: 'Apprunner',
        icon: 'aws-app-runner',
        color: '#d946ef',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/apprunner_vpc_ingress_connection',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_apprunner_vpc_ingress_connection\" \"example\" {\n  name        = \"example\"\n  service_arn = aws_apprunner_service.example.arn\n\n  ingress_vpc_configuration {\n    vpc_id          = aws_default_vpc.default.id\n    vpc_endpoint_id = aws_vpc_endpoint.apprunner.id\n  }\n\n  tags = {\n    foo = \"bar\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'A name for the VPC Ingress Connection resource. It must be unique across all the active VPC Ingress Connections in your AWS account in the AWS Region.' },
            { name: 'service_arn', label: 'Service ARN', type: 'string', required: true, description: 'The Amazon Resource Name (ARN) for this App Runner service that is used to create the VPC Ingress Connection resource.' },
            { name: 'ingress_vpc_configuration_vpc_id', label: 'VPC ID', type: 'string', required: true },
            { name: 'ingress_vpc_configuration_vpc_endpoint_id', label: 'VPC Endpoint ID', type: 'string', required: true }
        ]
    },
    // AppConfig
    'aws-appconfig-application': {
        type: 'aws-appconfig-application',
        label: 'AppConfig App',
        category: 'Appconfig',
        service: 'Appconfig',
        icon: 'aws-systems-manager', // AppConfig is part of Systems Manager
        color: '#f59e0b',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appconfig_application',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_appconfig_application\" \"example\" {\n  name        = \"example-application-tf\"\n  description = \"Example AppConfig Application\"\n\n  tags = {\n    Type = \"AppConfig Application\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name for the application. Must be between 1 and 64 characters in length.' },
            { name: 'description', label: 'Description', type: 'string', required: false, description: 'Description of the application. Can be at most 1024 characters.' }
        ]
    },
    'aws-appconfig-environment': {
        type: 'aws-appconfig-environment',
        label: 'AppConfig Env',
        category: 'Appconfig',
        service: 'Appconfig',
        icon: 'aws-systems-manager',
        color: '#f59e0b',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appconfig_environment',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_appconfig_environment\" \"example\" {\n  name           = \"example-environment-tf\"\n  description    = \"Example AppConfig Environment\"\n  application_id = aws_appconfig_application.example.id\n\n  monitor {\n    alarm_arn      = aws_cloudwatch_metric_alarm.example.arn\n    alarm_role_arn = aws_iam_role.example.arn\n  }\n\n  tags = {\n    Type = \"AppConfig Environment\"\n  }\n}\n\nresource \"aws_appconfig_application\" \"example\" {\n  name        = \"example-application-tf\"\n  description = \"Example AppConfig Application\"\n\n  tags = {\n    Type = \"AppConfig Application\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'application_id', label: 'Application ID', type: 'string', required: true },
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name for the environment. Must be between 1 and 64 characters in length.' },
            { name: 'description', label: 'Description', type: 'string', required: false, description: 'Description of the environment. Can be at most 1024 characters.' }
        ]
    },
    'aws-appconfig-configuration-profile': {
        type: 'aws-appconfig-configuration-profile',
        label: 'Config Profile',
        category: 'Appconfig',
        service: 'Appconfig',
        icon: 'aws-systems-manager',
        color: '#f59e0b',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appconfig_configuration_profile',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_appconfig_configuration_profile\" \"example\" {\n  application_id = aws_appconfig_application.example.id\n  description    = \"Example Configuration Profile\"\n  name           = \"example-configuration-profile-tf\"\n  location_uri   = \"hosted\"\n\n  validator {\n    content = aws_lambda_function.example.arn\n    type    = \"LAMBDA\"\n  }\n\n  tags = {\n    Type = \"AppConfig Configuration Profile\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'application_id', label: 'Application ID', type: 'string', required: true },
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name for the configuration profile. Must be between 1 and 128 characters in length.' },
            { name: 'location_uri', label: 'Location URI', type: 'string', required: true, defaultValue: 'hosted' }
        ]
    },
    'aws-appconfig-hosted-configuration-version': {
        type: 'aws-appconfig-hosted-configuration-version',
        label: 'Hosted Config Version',
        category: 'Appconfig',
        service: 'Appconfig',
        icon: 'aws-systems-manager',
        color: '#f59e0b',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appconfig_hosted_configuration_version',
        examples: [
            {
                "name": "Freeform",
                "code_block": "resource \"aws_appconfig_hosted_configuration_version\" \"example\" {\n  application_id           = aws_appconfig_application.example.id\n  configuration_profile_id = aws_appconfig_configuration_profile.example.configuration_profile_id\n  description              = \"Example Freeform Hosted Configuration Version\"\n  content_type             = \"application/json\"\n\n  content = jsonencode({\n    foo            = \"bar\",\n    fruit          = [\"apple\", \"pear\", \"orange\"],\n    isThingEnabled = true\n  })\n}"
            },
            {
                "name": "Feature Flags",
                "code_block": "resource \"aws_appconfig_hosted_configuration_version\" \"example\" {\n  application_id           = aws_appconfig_application.example.id\n  configuration_profile_id = aws_appconfig_configuration_profile.example.configuration_profile_id\n  description              = \"Example Feature Flag Configuration Version\"\n  content_type             = \"application/json\"\n\n  content = jsonencode({\n    flags : {\n      foo : {\n        name : \"foo\",\n        _deprecation : {\n          \"status\" : \"planned\"\n        }\n      },\n      bar : {\n        name : \"bar\",\n        attributes : {\n          someAttribute : {\n            constraints : {\n              type : \"string\",\n              required : true\n            }\n          },\n          someOtherAttribute : {\n            constraints : {\n              type : \"number\",\n              required : true\n            }\n          }\n        }\n      }\n    },\n    values : {\n      foo : {\n        enabled : \"true\",\n      },\n      bar : {\n        enabled : \"true\",\n        someAttribute : \"Hello World\",\n        someOtherAttribute : 123\n      }\n    },\n    version : \"1\"\n  })\n}"
            },
            {
                "name": "Multi-variant Feature Flags",
                "code_block": "resource \"aws_appconfig_hosted_configuration_version\" \"example\" {\n  application_id           = aws_appconfig_application.example.id\n  configuration_profile_id = aws_appconfig_configuration_profile.example.configuration_profile_id\n  description              = \"Example Multi-variant Feature Flag Configuration Version\"\n  content_type             = \"application/json\"\n\n  content = jsonencode({\n    flags = {\n      loggingenabled = {\n        name = \"loggingEnabled\"\n      }\n    },\n    values = {\n      loggingenabled = {\n        _variants = concat([\n          for user_id in var.appcfg_enableLogging_userIds : { # Flat list of userIds\n            enabled = true,\n            name    = \"usersWithLoggingEnabled_${user_id}\",\n            rule    = \"(or (eq $userId \\\"${user_id}\\\"))\"\n          }\n          ], [\n          {\n            enabled = false,\n            name    = \"Default\"\n          }\n        ])\n      }\n    },\n    version = \"1\"\n  })\n}"
            }
        ],
        fields: [
            { name: 'application_id', label: 'Application ID', type: 'string', required: true },
            { name: 'configuration_profile_id', label: 'Profile ID', type: 'string', required: true },
            { name: 'content_type', label: 'Content Type', type: 'string', required: true, defaultValue: 'application/json' },
            { name: 'content', label: 'Content', type: 'string', required: true }
        ]
    },
    'aws-appconfig-deployment-strategy': {
        type: 'aws-appconfig-deployment-strategy',
        label: 'Deployment Strategy',
        category: 'Appconfig',
        service: 'Appconfig',
        icon: 'aws-systems-manager',
        color: '#f59e0b',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appconfig_deployment_strategy',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_appconfig_deployment_strategy\" \"example\" {\n  name                           = \"example-deployment-strategy-tf\"\n  description                    = \"Example Deployment Strategy\"\n  deployment_duration_in_minutes = 3\n  final_bake_time_in_minutes     = 4\n  growth_factor                  = 10\n  growth_type                    = \"LINEAR\"\n  replicate_to                   = \"NONE\"\n\n  tags = {\n    Type = \"AppConfig Deployment Strategy\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true },
            { name: 'deployment_duration_in_minutes', label: 'Duration (min)', type: 'number', required: true, defaultValue: 0, description: 'Total amount of time for a deployment to last. Minimum value of 0, maximum value of 1440.' },
            { name: 'growth_factor', label: 'Growth Factor', type: 'number', required: true, defaultValue: 100, description: 'Percentage of targets to receive a deployed configuration during each interval. Minimum value of 1.0, maximum value of 100.0.' },
            { name: 'replicate_to', label: 'Replicate To', type: 'select', required: false, options: ['NONE', 'SSM_DOCUMENT'], defaultValue: 'NONE' }
        ]
    },
    'aws-appconfig-deployment': {
        type: 'aws-appconfig-deployment',
        label: 'AppConfig Deployment',
        category: 'Appconfig',
        service: 'Appconfig',
        icon: 'aws-systems-manager',
        color: '#f59e0b',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appconfig_deployment',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_appconfig_deployment\" \"example\" {\n  application_id           = aws_appconfig_application.example.id\n  configuration_profile_id = aws_appconfig_configuration_profile.example.configuration_profile_id\n  configuration_version    = aws_appconfig_hosted_configuration_version.example.version_number\n  deployment_strategy_id   = aws_appconfig_deployment_strategy.example.id\n  description              = \"My example deployment\"\n  environment_id           = aws_appconfig_environment.example.environment_id\n  kms_key_identifier       = aws_kms_key.example.arn\n\n  tags = {\n    Type = \"AppConfig Deployment\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'application_id', label: 'Application ID', type: 'string', required: true },
            { name: 'environment_id', label: 'Environment ID', type: 'string', required: true },
            { name: 'configuration_profile_id', label: 'Profile ID', type: 'string', required: true },
            { name: 'configuration_version', label: 'Version', type: 'string', required: true },
            { name: 'deployment_strategy_id', label: 'Strategy ID', type: 'string', required: true }
        ]
    },
    'aws-appconfig-extension': {
        type: 'aws-appconfig-extension',
        label: 'AppConfig Extension',
        category: 'Appconfig',
        service: 'Appconfig',
        icon: 'aws-systems-manager',
        color: '#f59e0b',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appconfig_extension',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_sns_topic\" \"test\" {\n  name = \"test\"\n}\n\ndata \"aws_iam_policy_document\" \"test\" {\n  statement {\n    actions = [\"sts:AssumeRole\"]\n\n    principals {\n      type        = \"Service\"\n      identifiers = [\"appconfig.amazonaws.com\"]\n    }\n  }\n}\n\nresource \"aws_iam_role\" \"test\" {\n  name               = \"test\"\n  assume_role_policy = data.aws_iam_policy_document.test.json\n}\n\nresource \"aws_appconfig_extension\" \"test\" {\n  name        = \"test\"\n  description = \"test description\"\n  action_point {\n    point = \"ON_DEPLOYMENT_COMPLETE\"\n    action {\n      name     = \"test\"\n      role_arn = aws_iam_role.test.arn\n      uri      = aws_sns_topic.test.arn\n    }\n  }\n  tags = {\n    Type = \"AppConfig Extension\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'A name for the extension. Each extension name in your account must be unique. Extension versions use the same name.' },
            { name: 'action_point', label: 'Action Point', type: 'select', required: false, options: ['PRE_CREATE_HOSTED_CONFIGURATION_VERSION', 'PRE_START_DEPLOYMENT', 'ON_DEPLOYMENT_START', 'ON_DEPLOYMENT_STEP', 'ON_DEPLOYMENT_BAKING', 'ON_DEPLOYMENT_COMPLETE', 'ON_DEPLOYMENT_ROLLED_BACK'], defaultValue: 'ON_DEPLOYMENT_START', description: 'The action points defined in the extension. [Detailed below](#action_point).' }
        ]
    },
    'aws-appconfig-extension-association': {
        type: 'aws-appconfig-extension-association',
        label: 'Extension Association',
        category: 'Appconfig',
        service: 'Appconfig',
        icon: 'aws-systems-manager',
        color: '#f59e0b',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appconfig_extension_association',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_sns_topic\" \"test\" {\n  name = \"test\"\n}\n\ndata \"aws_iam_policy_document\" \"test\" {\n  statement {\n    actions = [\"sts:AssumeRole\"]\n\n    principals {\n      type        = \"Service\"\n      identifiers = [\"appconfig.amazonaws.com\"]\n    }\n  }\n}\n\nresource \"aws_iam_role\" \"test\" {\n  name               = \"test\"\n  assume_role_policy = data.aws_iam_policy_document.test.json\n}\n\nresource \"aws_appconfig_extension\" \"test\" {\n  name        = \"test\"\n  description = \"test description\"\n  action_point {\n    point = \"ON_DEPLOYMENT_COMPLETE\"\n    action {\n      name     = \"test\"\n      role_arn = aws_iam_role.test.arn\n      uri      = aws_sns_topic.test.arn\n    }\n  }\n  tags = {\n    Type = \"AppConfig Extension\"\n  }\n}\n\nresource \"aws_appconfig_application\" \"test\" {\n  name = \"test\"\n}\n\nresource \"aws_appconfig_extension_association\" \"test\" {\n  extension_arn = aws_appconfig_extension.test.arn\n  resource_arn  = aws_appconfig_application.test.arn\n}"
            }
        ],
        fields: [
            { name: 'extension_arn', label: 'Extension ARN', type: 'string', required: true, description: 'The ARN of the extension defined in the association.' },
            { name: 'resource_arn', label: 'Resource ARN', type: 'string', required: true, description: 'The ARN of the application, configuration profile, or environment to associate with the extension.' }
        ]
    },
    // AppFabric
    'aws-appfabric-app-bundle': {
        type: 'aws-appfabric-app-bundle',
        label: 'AppFabric Bundle',
        category: 'Appfabric',
        service: 'Appfabric',
        icon: 'aws-appfabric',
        color: '#ec4899',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appfabric_app_bundle',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_appfabric_app_bundle\" \"example\" {\n  customer_managed_key_arn = awms_kms_key.example.arn\n  tags = {\n    Environment = \"test\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'customer_managed_key_arn', label: 'KMS Key ARN', type: 'string', required: false, description: 'The Amazon Resource Name (ARN) of the AWS Key Management Service (AWS KMS) key to use to encrypt the application data. If this is not specified, an AWS owned key is used for encryption.' },
            { name: 'tags', label: 'Tags', type: 'json', required: false, description: 'Map of tags to assign to the resource. If configured with a provider [`default_tags` configuration block](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#default_tags-configuration-block) present, tags with matching keys will overwrite those defined at the provider-level.' }
        ]
    },
    'aws-appfabric-app-authorization': {
        type: 'aws-appfabric-app-authorization',
        label: 'App Authorization',
        category: 'Appfabric',
        service: 'Appfabric',
        icon: 'aws-appfabric',
        color: '#ec4899',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appfabric_app_authorization',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_appfabric_app_authorization\" \"example\" {\n  app            = \"TERRAFORMCLOUD\"\n  app_bundle_arn = aws_appfabric_app_bundle.arn\n  auth_type      = \"apiKey\"\n\n  credential {\n    api_key_credential {\n      api_key = \"exampleapikeytoken\"\n    }\n  }\n  tenant {\n    tenant_display_name = \"example\"\n    tenant_identifier   = \"example\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'app_bundle_arn', label: 'App Bundle ARN', type: 'string', required: true, description: 'The Amazon Resource Name (ARN) of the app bundle to use for the request.' },
            { name: 'app', label: 'App Name', type: 'string', required: true, description: 'The name of the application for valid values see https://docs.aws.amazon.com/appfabric/latest/api/API_CreateAppAuthorization.html.' },
            { name: 'credential_type', label: 'Credential Type', type: 'select', required: true, options: ['OAUTH2', 'API_KEY'], defaultValue: 'OAUTH2' },
            { name: 'auth_type', label: 'Auth Type', type: 'select', required: true, options: ['oauth2', 'api_key'], defaultValue: 'oauth2', description: 'The authorization type for the app authorization valid values are oauth2 and apiKey.' }
        ]
    },
    'aws-appfabric-app-authorization-connection': {
        type: 'aws-appfabric-app-authorization-connection',
        label: 'Auth Connection',
        category: 'Appfabric',
        service: 'Appfabric',
        icon: 'aws-appfabric',
        color: '#ec4899',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appfabric_app_authorization_connection',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_appfabric_app_authorization_connection\" \"example\" {\n  app_authorization_arn = aws_appfabric_app_authorization.test.arn\n  app_bundle_arn        = aws_appfabric_app_bundle.arn\n}"
            }
        ],
        fields: [
            { name: 'app_authorization_arn', label: 'Authorization ARN', type: 'string', required: true, description: 'The Amazon Resource Name (ARN) or Universal Unique Identifier (UUID) of the app authorization to use for the request.' },
            { name: 'app_bundle_arn', label: 'App Bundle ARN', type: 'string', required: true, description: 'The Amazon Resource Name (ARN) of the app bundle to use for the request.' }
        ]
    },
    'aws-appfabric-ingestion': {
        type: 'aws-appfabric-ingestion',
        label: 'AppFabric Ingestion',
        category: 'Appfabric',
        service: 'Appfabric',
        icon: 'aws-appfabric',
        color: '#ec4899',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appfabric_ingestion',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_appfabric_ingestion\" \"example\" {\n  app            = \"OKTA\"\n  app_bundle_arn = aws_appfabric_app_bundle.example.arn\n  tenant_id      = \"example.okta.com\"\n  ingestion_type = \"auditLog\"\n  tags = {\n    Environment = \"test\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'app_bundle_arn', label: 'App Bundle ARN', type: 'string', required: true, description: 'Amazon Resource Name (ARN) of the app bundle to use for the request.' },
            { name: 'app', label: 'App Name', type: 'string', required: true, description: 'Name of the application. Refer to the AWS Documentation for the [list of valid values](https://docs.aws.amazon.com/appfabric/latest/api/API_CreateIngestion.html#appfabric-CreateIngestion-request-app)' },
            { name: 'tenant_id', label: 'Tenant ID', type: 'string', required: true, description: 'ID of the application tenant.' },
            { name: 'ingestion_type', label: 'Ingestion Type', type: 'select', required: true, options: ['auditLog'], defaultValue: 'auditLog', description: 'Ingestion type. Valid values are `auditLog`.' }
        ]
    },
    'aws-appfabric-ingestion-destination': {
        type: 'aws-appfabric-ingestion-destination',
        label: 'Ingestion Destination',
        category: 'Appfabric',
        service: 'Appfabric',
        icon: 'aws-appfabric',
        color: '#ec4899',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appfabric_ingestion_destination',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_appfabric_ingestion_destination\" \"example\" {\n  app_bundle_arn = aws_appfabric_app_bundle.example.arn\n  ingestion_arn  = aws_appfabric_ingestion.example.arn\n\n  processing_configuration {\n    audit_log {\n      format = \"json\"\n      schema = \"raw\"\n    }\n  }\n\n  destination_configuration {\n    audit_log {\n      destination {\n        s3_bucket {\n          bucket_name = aws_s3_bucket.example.bucket\n        }\n      }\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'app_bundle_arn', label: 'App Bundle ARN', type: 'string', required: true, description: 'The Amazon Resource Name (ARN) of the app bundle to use for the request.' },
            { name: 'ingestion_arn', label: 'Ingestion ARN', type: 'string', required: true, description: 'The Amazon Resource Name (ARN) of the ingestion to use for the request.' },
            { name: 'destination_configuration_audit_log_destination_s3_bucket_name', label: 'S3 Bucket Name', type: 'string', required: false },
            { name: 'destination_configuration_audit_log_destination_firehose_stream_name', label: 'Firehose Stream', type: 'string', required: false }
        ]
    },
    // AppFlow
    'aws-appflow-connector-profile': {
        type: 'aws-appflow-connector-profile',
        label: 'Connector Profile',
        category: 'Appflow',
        service: 'Appflow',
        icon: 'aws-appflow',
        color: '#d946ef',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appflow_connector_profile',
        examples: [
            {
                "name": "Example 1",
                "code_block": "data \"aws_iam_policy\" \"example\" {\n  name = \"AmazonRedshiftAllCommandsFullAccess\"\n}\n\nresource \"aws_iam_role\" \"example\" {\n  name = \"example_role\"\n\n  managed_policy_arns = [data.aws_iam_policy.test.arn]\n\n  assume_role_policy = jsonencode({\n    Version = \"2012-10-17\"\n    Statement = [\n      {\n        Action = \"sts:AssumeRole\"\n        Effect = \"Allow\"\n        Sid    = \"\"\n        Principal = {\n          Service = \"ec2.amazonaws.com\"\n        }\n      },\n    ]\n  })\n}\n\nresource \"aws_s3_bucket\" \"example\" {\n  bucket = \"example-bucket\"\n}\n\nresource \"aws_redshift_cluster\" \"example\" {\n  cluster_identifier = \"example_cluster\"\n  database_name      = \"example_db\"\n  master_username    = \"exampleuser\"\n  master_password    = \"examplePassword123!\"\n  node_type          = \"dc1.large\"\n  cluster_type       = \"single-node\"\n}\n\nresource \"aws_appflow_connector_profile\" \"example\" {\n  name            = \"example_profile\"\n  connector_type  = \"Redshift\"\n  connection_mode = \"Public\"\n\n  connector_profile_config {\n\n    connector_profile_credentials {\n      redshift {\n        password = aws_redshift_cluster.example.master_password\n        username = aws_redshift_cluster.example.master_username\n      }\n    }\n\n    connector_profile_properties {\n      redshift {\n        bucket_name  = aws_s3_bucket.example.name\n        database_url = \"jdbc:redshift://${aws_redshift_cluster.example.endpoint}/${aws_redshift_cluster.example.database_name}\"\n        role_arn     = aws_iam_role.example.arn\n      }\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true },
            { name: 'connector_type', label: 'Connector Type', type: 'select', required: true, options: ['Salesforce', 'Singular', 'Slack', 'Redshift', 'S3', 'Snowflake'], defaultValue: 'Salesforce' },
            { name: 'connection_mode', label: 'Connection Mode', type: 'select', required: true, options: ['Public', 'Private'], defaultValue: 'Public' }
        ]
    },
    'aws-appflow-flow': {
        type: 'aws-appflow-flow',
        label: 'AppFlow Flow',
        category: 'Appflow',
        service: 'Appflow',
        icon: 'aws-appflow',
        color: '#d946ef',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appflow_flow',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_s3_bucket\" \"example_source\" {\n  bucket = \"example-source\"\n}\n\ndata \"aws_iam_policy_document\" \"example_source\" {\n  statement {\n    sid    = \"AllowAppFlowSourceActions\"\n    effect = \"Allow\"\n\n    principals {\n      type        = \"Service\"\n      identifiers = [\"appflow.amazonaws.com\"]\n    }\n\n    actions = [\n      \"s3:ListBucket\",\n      \"s3:GetObject\",\n    ]\n\n    resources = [\n      \"arn:aws:s3:::example-source\",\n      \"arn:aws:s3:::example-source/*\",\n    ]\n  }\n}\n\nresource \"aws_s3_bucket_policy\" \"example_source\" {\n  bucket = aws_s3_bucket.example_source.id\n  policy = data.aws_iam_policy_document.example_source.json\n}\n\nresource \"aws_s3_object\" \"example\" {\n  bucket = aws_s3_bucket.example_source.id\n  key    = \"example_source.csv\"\n  source = \"example_source.csv\"\n}\n\nresource \"aws_s3_bucket\" \"example_destination\" {\n  bucket = \"example-destination\"\n}\n\ndata \"aws_iam_policy_document\" \"example_destination\" {\n  statement {\n    sid    = \"AllowAppFlowDestinationActions\"\n    effect = \"Allow\"\n\n    principals {\n      type        = \"Service\"\n      identifiers = [\"appflow.amazonaws.com\"]\n    }\n\n    actions = [\n      \"s3:PutObject\",\n      \"s3:AbortMultipartUpload\",\n      \"s3:ListMultipartUploadParts\",\n      \"s3:ListBucketMultipartUploads\",\n      \"s3:GetBucketAcl\",\n      \"s3:PutObjectAcl\",\n    ]\n\n    resources = [\n      \"arn:aws:s3:::example-destination\",\n      \"arn:aws:s3:::example-destination/*\",\n    ]\n  }\n}\n\nresource \"aws_s3_bucket_policy\" \"example_destination\" {\n  bucket = aws_s3_bucket.example_destination.id\n  policy = data.aws_iam_policy_document.example_destination.json\n}\n\nresource \"aws_appflow_flow\" \"example\" {\n  name = \"example\"\n\n  source_flow_config {\n    connector_type = \"S3\"\n    source_connector_properties {\n      s3 {\n        bucket_name   = aws_s3_bucket_policy.example_source.bucket\n        bucket_prefix = \"example\"\n      }\n    }\n  }\n\n  destination_flow_config {\n    connector_type = \"S3\"\n    destination_connector_properties {\n      s3 {\n        bucket_name = aws_s3_bucket_policy.example_destination.bucket\n\n        s3_output_format_config {\n          prefix_config {\n            prefix_type = \"PATH\"\n          }\n        }\n      }\n    }\n  }\n\n  task {\n    source_fields     = [\"exampleField\"]\n    destination_field = \"exampleField\"\n    task_type         = \"Map\"\n\n    connector_operator {\n      s3 = \"NO_OP\"\n    }\n  }\n\n  trigger_config {\n    trigger_type = \"OnDemand\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the flow.' },
            { name: 'trigger_config_trigger_type', label: 'Trigger Type', type: 'select', required: true, options: ['Scheduled', 'Event', 'OnDemand'], defaultValue: 'OnDemand' },
            { name: 'source_flow_config_connector_type', label: 'Source Connector', type: 'select', required: true, options: ['Salesforce', 'Singular', 'Slack', 'Redshift', 'S3', 'Snowflake'], defaultValue: 'Salesforce' },
            { name: 'destination_flow_config_connector_type', label: 'Dest Connector', type: 'select', required: true, options: ['Salesforce', 'Singular', 'Slack', 'Redshift', 'S3', 'Snowflake'], defaultValue: 'S3' }
        ]
    },
    // AppIntegrations
    'aws-appintegrations-data-integration': {
        type: 'aws-appintegrations-data-integration',
        label: 'Data Integration',
        category: 'Appintegrations',
        service: 'Appintegrations',
        icon: 'aws-appflow', // Using AppFlow icon as generic integration icon
        color: '#d946ef',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appintegrations_data_integration',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_appintegrations_data_integration\" \"example\" {\n  name        = \"example\"\n  description = \"example\"\n  kms_key     = aws_kms_key.test.arn\n  source_uri  = \"Salesforce://AppFlow/example\"\n\n  schedule_config {\n    first_execution_from = \"1439788442681\"\n    object               = \"Account\"\n    schedule_expression  = \"rate(1 hour)\"\n  }\n\n  tags = {\n    \"Key1\" = \"Value1\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Specifies the name of the Data Integration.' },
            { name: 'source_uri', label: 'Source URI', type: 'string', required: true, description: 'Specifies the URI of the data source. Create an [AppFlow Connector Profile](https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appflow_connector_profile) and reference the name of the profile in the URL. An example of this value for Salesforce is `Salesforce://AppFlow/example` where `example` is the name of the AppFlow Connector Profile.' },
            { name: 'schedule_config_first_execution_from', label: 'First Execution', type: 'string', required: true },
            { name: 'schedule_config_object', label: 'Schedule Object', type: 'string', required: true },
            { name: 'schedule_config_schedule_expression', label: 'Schedule Expr', type: 'string', required: true }
        ]
    },
    'aws-appintegrations-event-integration': {
        type: 'aws-appintegrations-event-integration',
        label: 'Event Integration',
        category: 'Appintegrations',
        service: 'Appintegrations',
        icon: 'aws-eventbridge',
        color: '#d946ef',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appintegrations_event_integration',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_appintegrations_event_integration\" \"example\" {\n  name            = \"example-name\"\n  description     = \"Example Description\"\n  eventbridge_bus = \"default\"\n\n  event_filter {\n    source = \"aws.partner/examplepartner.com\"\n  }\n\n  tags = {\n    \"Name\" = \"Example Event Integration\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the Event Integration.' },
            { name: 'event_bridge_bus', label: 'EventBus Name', type: 'string', required: true },
            { name: 'event_filter_source', label: 'Filter Source', type: 'string', required: true }
        ]
    },
    // AppStream 2.0
    'aws-appstream-stack': {
        type: 'aws-appstream-stack',
        label: 'AppStream Stack',
        category: 'Appstream',
        service: 'Appstream',
        icon: 'aws-appstream-2-0',
        color: '#f472b6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appstream_stack',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_appstream_stack\" \"example\" {\n  name         = \"stack name\"\n  description  = \"stack description\"\n  display_name = \"stack display name\"\n  feedback_url = \"http://your-domain/feedback\"\n  redirect_url = \"http://your-domain/redirect\"\n\n  storage_connectors {\n    connector_type = \"HOMEFOLDERS\"\n  }\n\n  user_settings {\n    action     = \"AUTO_TIME_ZONE_REDIRECTION\"\n    permission = \"DISABLED\"\n  }\n  user_settings {\n    action     = \"CLIPBOARD_COPY_FROM_LOCAL_DEVICE\"\n    permission = \"ENABLED\"\n  }\n  user_settings {\n    action     = \"CLIPBOARD_COPY_TO_LOCAL_DEVICE\"\n    permission = \"ENABLED\"\n  }\n  user_settings {\n    action     = \"DOMAIN_PASSWORD_SIGNIN\"\n    permission = \"ENABLED\"\n  }\n  user_settings {\n    action     = \"DOMAIN_SMART_CARD_SIGNIN\"\n    permission = \"DISABLED\"\n  }\n  user_settings {\n    action     = \"FILE_DOWNLOAD\"\n    permission = \"ENABLED\"\n  }\n  user_settings {\n    action     = \"FILE_UPLOAD\"\n    permission = \"ENABLED\"\n  }\n  user_settings {\n    action     = \"PRINTING_TO_LOCAL_DEVICE\"\n    permission = \"ENABLED\"\n  }\n\n  application_settings {\n    enabled        = true\n    settings_group = \"SettingsGroup\"\n  }\n\n  tags = {\n    TagName = \"TagValue\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Unique name for the AppStream stack.' },
            { name: 'display_name', label: 'Display Name', type: 'string', required: false, description: 'Stack name to display.' },
            { name: 'description', label: 'Description', type: 'string', required: false, description: 'Description for the AppStream stack.' }
        ]
    },
    'aws-appstream-fleet': {
        type: 'aws-appstream-fleet',
        label: 'AppStream Fleet',
        category: 'Appstream',
        service: 'Appstream',
        icon: 'aws-appstream-2-0',
        color: '#f472b6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appstream_fleet',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_appstream_fleet\" \"test_fleet\" {\n  name = \"test-fleet\"\n\n  compute_capacity {\n    desired_instances = 1\n  }\n\n  description                        = \"test fleet\"\n  idle_disconnect_timeout_in_seconds = 60\n  display_name                       = \"test-fleet\"\n  enable_default_internet_access     = false\n  fleet_type                         = \"ON_DEMAND\"\n  image_name                         = \"Amazon-AppStream2-Sample-Image-03-11-2023\"\n  instance_type                      = \"stream.standard.large\"\n  max_user_duration_in_seconds       = 600\n\n  vpc_config {\n    subnet_ids = [\"subnet-06e9b13400c225127\"]\n  }\n\n  tags = {\n    TagName = \"tag-value\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Unique name for the fleet.' },
            { name: 'instance_type', label: 'Instance Type', type: 'string', required: true, defaultValue: 'stream.standard.medium', description: 'Instance type to use when launching fleet instances.' },
            { name: 'image_name', label: 'Image Name', type: 'string', required: false, description: 'Name of the image used to create the fleet.' },
            { name: 'fleet_type', label: 'Fleet Type', type: 'select', required: true, options: ['ALWAYS_ON', 'ON_DEMAND'], defaultValue: 'ON_DEMAND', description: 'Fleet type. Valid values are: `ON_DEMAND`, `ALWAYS_ON`' },
            { name: 'compute_capacity_desired_instances', label: 'Desired Instances', type: 'number', required: true, defaultValue: 1 }
        ]
    },
    'aws-appstream-fleet-stack-association': {
        type: 'aws-appstream-fleet-stack-association',
        label: 'Fleet-Stack Assoc',
        category: 'Appstream',
        service: 'Appstream',
        icon: 'aws-appstream-2-0',
        color: '#f472b6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appstream_fleet_stack_association',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_appstream_fleet\" \"example\" {\n  name          = \"NAME\"\n  image_name    = \"Amazon-AppStream2-Sample-Image-03-11-2023\"\n  instance_type = \"stream.standard.small\"\n\n  compute_capacity {\n    desired_instances = 1\n  }\n}\n\nresource \"aws_appstream_stack\" \"example\" {\n  name = \"STACK NAME\"\n}\n\nresource \"aws_appstream_fleet_stack_association\" \"example\" {\n  fleet_name = aws_appstream_fleet.example.name\n  stack_name = aws_appstream_stack.example.name\n}"
            }
        ],
        fields: [
            { name: 'fleet_name', label: 'Fleet Name', type: 'string', required: true, description: 'Name of the fleet.' },
            { name: 'stack_name', label: 'Stack Name', type: 'string', required: true }
        ]
    },
    'aws-appstream-image-builder': {
        type: 'aws-appstream-image-builder',
        label: 'Image Builder',
        category: 'Appstream',
        service: 'Appstream',
        icon: 'aws-appstream-2-0',
        color: '#f472b6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appstream_image_builder',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_appstream_image_builder\" \"test_fleet\" {\n  name                           = \"Name\"\n  description                    = \"Description of a ImageBuilder\"\n  display_name                   = \"Display name of a ImageBuilder\"\n  enable_default_internet_access = false\n  image_name                     = \"AppStream-WinServer2019-10-05-2022\"\n  instance_type                  = \"stream.standard.large\"\n\n  vpc_config {\n    subnet_ids = [aws_subnet.example.id]\n  }\n\n  tags = {\n    Name = \"Example Image Builder\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Unique name for the image builder.' },
            { name: 'instance_type', label: 'Instance Type', type: 'string', required: true, defaultValue: 'stream.standard.medium', description: 'Instance type to use when launching the image builder.' },
            { name: 'image_name', label: 'Image Name', type: 'string', required: false }
        ]
    },
    'aws-appstream-directory-config': {
        type: 'aws-appstream-directory-config',
        label: 'Directory Config',
        category: 'Appstream',
        service: 'Appstream',
        icon: 'aws-directory-service',
        color: '#f472b6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appstream_directory_config',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_appstream_directory_config\" \"example\" {\n  directory_name                          = \"NAME OF DIRECTORY\"\n  organizational_unit_distinguished_names = [\"DISTINGUISHED NAME\"]\n\n  service_account_credentials {\n    account_name     = \"NAME OF ACCOUNT\"\n    account_password = \"PASSWORD OF ACCOUNT\"\n  }\n\n  certificate_based_auth_properties {\n    certificate_authority_arn = \"ARN OF CERTIFICATE AUTHORITY\"\n    status                    = \"STATUS OF CERTIFICATE BASED AUTHENTICATION\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'directory_name', label: 'Directory Name', type: 'string', required: true, description: 'Fully qualified name of the directory.' },
            { name: 'organizational_unit_distinguished_names', label: 'OU DNs', type: 'json', required: true, defaultValue: '[]', description: 'Distinguished names of the organizational units for computer accounts.' }
        ]
    },
    'aws-appstream-user': {
        type: 'aws-appstream-user',
        label: 'AppStream User',
        category: 'Appstream',
        service: 'Appstream',
        icon: 'aws-appstream-2-0',
        color: '#f472b6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appstream_user',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_appstream_user\" \"example\" {\n  authentication_type = \"USERPOOL\"\n  user_name           = \"EMAIL\"\n  first_name          = \"FIRST NAME\"\n  last_name           = \"LAST NAME\"\n}"
            }
        ],
        fields: [
            { name: 'user_name', label: 'Username', type: 'string', required: true, description: 'Email address of the user.' },
            { name: 'authentication_type', label: 'Auth Type', type: 'select', required: true, options: ['API', 'SAML', 'USERPOOL'], defaultValue: 'USERPOOL', description: 'Authentication type for the user. You must specify USERPOOL. Valid values: `API`, `SAML`, `USERPOOL`' }
        ]
    },
    'aws-appstream-user-stack-association': {
        type: 'aws-appstream-user-stack-association',
        label: 'User-Stack Assoc',
        category: 'Appstream',
        service: 'Appstream',
        icon: 'aws-appstream-2-0',
        color: '#f472b6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appstream_user_stack_association',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_appstream_stack\" \"test\" {\n  name = \"STACK NAME\"\n}\n\nresource \"aws_appstream_user\" \"test\" {\n  authentication_type = \"USERPOOL\"\n  user_name           = \"EMAIL\"\n}\n\nresource \"aws_appstream_user_stack_association\" \"test\" {\n  authentication_type = aws_appstream_user.test.authentication_type\n  stack_name          = aws_appstream_stack.test.name\n  user_name           = aws_appstream_user.test.user_name\n}"
            }
        ],
        fields: [
            { name: 'user_name', label: 'Username', type: 'string', required: true },
            { name: 'authentication_type', label: 'Auth Type', type: 'select', required: true, options: ['API', 'SAML', 'USERPOOL'], defaultValue: 'USERPOOL', description: 'Authentication type for the user.' },
            { name: 'stack_name', label: 'Stack Name', type: 'string', required: true }
        ]
    },
    // AppSync
    'aws-appsync-graphql-api': {
        type: 'aws-appsync-graphql-api',
        label: 'GraphQL API',
        category: 'Appsync',
        service: 'Appsync',
        icon: 'aws-appsync',
        color: '#e11d48',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appsync_graphql_api',
        examples: [
            {
                "name": "API Key Authentication",
                "code_block": "resource \"aws_appsync_graphql_api\" \"example\" {\n  authentication_type = \"API_KEY\"\n  name                = \"example\"\n}"
            },
            {
                "name": "AWS IAM Authentication",
                "code_block": "resource \"aws_appsync_graphql_api\" \"example\" {\n  authentication_type = \"AWS_IAM\"\n  name                = \"example\"\n}"
            },
            {
                "name": "AWS Cognito User Pool Authentication",
                "code_block": "resource \"aws_appsync_graphql_api\" \"example\" {\n  authentication_type = \"AMAZON_COGNITO_USER_POOLS\"\n  name                = \"example\"\n\n  user_pool_config {\n    aws_region     = data.aws_region.current.region\n    default_action = \"DENY\"\n    user_pool_id   = aws_cognito_user_pool.example.id\n  }\n}"
            },
            {
                "name": "OpenID Connect Authentication",
                "code_block": "resource \"aws_appsync_graphql_api\" \"example\" {\n  authentication_type = \"OPENID_CONNECT\"\n  name                = \"example\"\n\n  openid_connect_config {\n    issuer = \"https://example.com\"\n  }\n}"
            },
            {
                "name": "AWS Lambda Authorizer Authentication",
                "code_block": "resource \"aws_appsync_graphql_api\" \"example\" {\n  authentication_type = \"AWS_LAMBDA\"\n  name                = \"example\"\n\n  lambda_authorizer_config {\n    authorizer_uri = \"arn:aws:lambda:us-east-1:123456789012:function:custom_lambda_authorizer\"\n  }\n}\n\nresource \"aws_lambda_permission\" \"appsync_lambda_authorizer\" {\n  statement_id  = \"appsync_lambda_authorizer\"\n  action        = \"lambda:InvokeFunction\"\n  function_name = \"custom_lambda_authorizer\"\n  principal     = \"appsync.amazonaws.com\"\n  source_arn    = aws_appsync_graphql_api.example.arn\n}"
            },
            {
                "name": "With Multiple Authentication Providers",
                "code_block": "resource \"aws_appsync_graphql_api\" \"example\" {\n  authentication_type = \"API_KEY\"\n  name                = \"example\"\n\n  additional_authentication_provider {\n    authentication_type = \"AWS_IAM\"\n  }\n}"
            },
            {
                "name": "With Schema",
                "code_block": "resource \"aws_appsync_graphql_api\" \"example\" {\n  authentication_type = \"AWS_IAM\"\n  name                = \"example\"\n\n  schema = <<EOF\nschema {\n\tquery: Query\n}\ntype Query {\n  test: Int\n}\nEOF\n}"
            },
            {
                "name": "Enabling Logging",
                "code_block": "data \"aws_iam_policy_document\" \"assume_role\" {\n  statement {\n    effect = \"Allow\"\n\n    principals {\n      type        = \"Service\"\n      identifiers = [\"appsync.amazonaws.com\"]\n    }\n\n    actions = [\"sts:AssumeRole\"]\n  }\n}\n\nresource \"aws_iam_role\" \"example\" {\n  name               = \"example\"\n  assume_role_policy = data.aws_iam_policy_document.assume_role.json\n}\n\nresource \"aws_iam_role_policy_attachment\" \"example\" {\n  policy_arn = \"arn:aws:iam::aws:policy/service-role/AWSAppSyncPushToCloudWatchLogs\"\n  role       = aws_iam_role.example.name\n}\n\nresource \"aws_appsync_graphql_api\" \"example\" {\n  # ... other configuration ...\n\n  log_config {\n    cloudwatch_logs_role_arn = aws_iam_role.example.arn\n    field_log_level          = \"ERROR\"\n  }\n}"
            },
            {
                "name": "Associate Web ACL (v2)",
                "code_block": "resource \"aws_appsync_graphql_api\" \"example\" {\n  authentication_type = \"API_KEY\"\n  name                = \"example\"\n}\n\nresource \"aws_wafv2_web_acl_association\" \"example\" {\n  resource_arn = aws_appsync_graphql_api.example.arn\n  web_acl_arn  = aws_wafv2_web_acl.example.arn\n}\n\nresource \"aws_wafv2_web_acl\" \"example\" {\n  name        = \"managed-rule-example\"\n  description = \"Example of a managed rule.\"\n  scope       = \"REGIONAL\"\n\n  default_action {\n    allow {}\n  }\n\n  rule {\n    name     = \"rule-1\"\n    priority = 1\n\n    override_action {\n      block {}\n    }\n\n    statement {\n      managed_rule_group_statement {\n        name        = \"AWSManagedRulesCommonRuleSet\"\n        vendor_name = \"AWS\"\n      }\n    }\n\n    visibility_config {\n      cloudwatch_metrics_enabled = false\n      metric_name                = \"friendly-rule-metric-name\"\n      sampled_requests_enabled   = false\n    }\n  }\n\n  visibility_config {\n    cloudwatch_metrics_enabled = false\n    metric_name                = \"friendly-metric-name\"\n    sampled_requests_enabled   = false\n  }\n}"
            },
            {
                "name": "GraphQL run complexity, query depth, and introspection",
                "code_block": "resource \"aws_appsync_graphql_api\" \"example\" {\n  authentication_type  = \"AWS_IAM\"\n  name                 = \"example\"\n  introspection_config = \"ENABLED\"\n  query_depth_limit    = 2\n  resolver_count_limit = 2\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'User-supplied name for the GraphQL API.' },
            { name: 'authentication_type', label: 'Auth Type', type: 'select', required: true, options: ['API_KEY', 'AWS_IAM', 'AMAZON_COGNITO_USER_POOLS', 'OPENID_CONNECT', 'AWS_LAMBDA'], defaultValue: 'API_KEY', description: 'Authentication type. Valid values: `API_KEY`, `AWS_IAM`, `AMAZON_COGNITO_USER_POOLS`, `OPENID_CONNECT`, `AWS_LAMBDA`' },
            { name: 'schema', label: 'Schema', type: 'string', required: false, description: 'Schema definition, in GraphQL schema language format. Terraform cannot perform drift detection of this configuration.' }
        ]
    },
    'aws-appsync-api-key': {
        type: 'aws-appsync-api-key',
        label: 'API Key',
        category: 'Appsync',
        service: 'Appsync',
        icon: 'aws-appsync',
        color: '#e11d48',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appsync_api_key',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_appsync_graphql_api\" \"example\" {\n  authentication_type = \"API_KEY\"\n  name                = \"example\"\n}\n\nresource \"aws_appsync_api_key\" \"example\" {\n  api_id  = aws_appsync_graphql_api.example.id\n  expires = \"2018-05-03T04:00:00Z\"\n}"
            }
        ],
        fields: [
            { name: 'api_id', label: 'API ID', type: 'string', required: true, description: 'ID of the associated AppSync API' },
            { name: 'description', label: 'Description', type: 'string', required: false, description: 'API key description. Defaults to "Managed by Terraform".' }
        ]
    },
    'aws-appsync-datasource': {
        type: 'aws-appsync-datasource',
        label: 'DataSource',
        category: 'Appsync',
        service: 'Appsync',
        icon: 'aws-appsync',
        color: '#e11d48',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appsync_datasource',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_dynamodb_table\" \"example\" {\n  name           = \"example\"\n  read_capacity  = 1\n  write_capacity = 1\n  hash_key       = \"UserId\"\n\n  attribute {\n    name = \"UserId\"\n    type = \"S\"\n  }\n}\n\ndata \"aws_iam_policy_document\" \"assume_role\" {\n  statement {\n    effect = \"Allow\"\n\n    principals {\n      type        = \"Service\"\n      identifiers = [\"appsync.amazonaws.com\"]\n    }\n\n    actions = [\"sts:AssumeRole\"]\n  }\n}\nresource \"aws_iam_role\" \"example\" {\n  name               = \"example\"\n  assume_role_policy = data.aws_iam_policy_document.assume_role.json\n}\n\ndata \"aws_iam_policy_document\" \"example\" {\n  statement {\n    effect    = \"Allow\"\n    actions   = [\"dynamodb:*\"]\n    resources = [aws_dynamodb_table.example.arn]\n  }\n}\n\nresource \"aws_iam_role_policy\" \"example\" {\n  name   = \"example\"\n  role   = aws_iam_role.example.id\n  policy = data.aws_iam_policy_document.example.json\n}\n\nresource \"aws_appsync_graphql_api\" \"example\" {\n  authentication_type = \"API_KEY\"\n  name                = \"tf_appsync_example\"\n}\n\nresource \"aws_appsync_datasource\" \"example\" {\n  api_id           = aws_appsync_graphql_api.example.id\n  name             = \"tf_appsync_example\"\n  service_role_arn = aws_iam_role.example.arn\n  type             = \"AMAZON_DYNAMODB\"\n\n  dynamodb_config {\n    table_name = aws_dynamodb_table.example.name\n  }\n}"
            }
        ],
        fields: [
            { name: 'api_id', label: 'API ID', type: 'string', required: true, description: 'API ID for the GraphQL API for the data source.' },
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'User-supplied name for the data source.' },
            { name: 'type', label: 'Type', type: 'select', required: true, options: ['AWS_LAMBDA', 'AMAZON_DYNAMODB', 'AMAZON_ELASTICSEARCH', 'HTTP', 'NONE', 'RELATIONAL_DATABASE', 'AMAZON_EVENTBRIDGE', 'AMAZON_OPENSEARCH_SERVICE'], defaultValue: 'NONE', description: 'Type of the Data Source. Valid values: `AWS_LAMBDA`, `AMAZON_DYNAMODB`, `AMAZON_ELASTICSEARCH`, `HTTP`, `NONE`, `RELATIONAL_DATABASE`, `AMAZON_EVENTBRIDGE`, `AMAZON_OPENSEARCH_SERVICE`.' }
        ]
    },
    'aws-appsync-resolver': {
        type: 'aws-appsync-resolver',
        label: 'Resolver',
        category: 'Appsync',
        service: 'Appsync',
        icon: 'aws-appsync',
        color: '#e11d48',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appsync_resolver',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_appsync_graphql_api\" \"test\" {\n  authentication_type = \"API_KEY\"\n  name                = \"tf-example\"\n\n  schema = <<EOF\ntype Mutation {\n\tputPost(id: ID!, title: String!): Post\n}\n\ntype Post {\n\tid: ID!\n\ttitle: String!\n}\n\ntype Query {\n\tsinglePost(id: ID!): Post\n}\n\nschema {\n\tquery: Query\n\tmutation: Mutation\n}\nEOF\n}\n\nresource \"aws_appsync_datasource\" \"test\" {\n  api_id = aws_appsync_graphql_api.test.id\n  name   = \"tf_example\"\n  type   = \"HTTP\"\n\n  http_config {\n    endpoint = \"http://example.com\"\n  }\n}\n\n# UNIT type resolver (default)\nresource \"aws_appsync_resolver\" \"test\" {\n  api_id      = aws_appsync_graphql_api.test.id\n  field       = \"singlePost\"\n  type        = \"Query\"\n  data_source = aws_appsync_datasource.test.name\n\n  request_template = <<EOF\n{\n    \"version\": \"2018-05-29\",\n    \"method\": \"GET\",\n    \"resourcePath\": \"/\",\n    \"params\":{\n        \"headers\": $utils.http.copyheaders($ctx.request.headers)\n    }\n}\nEOF\n\n  response_template = <<EOF\n#if($ctx.result.statusCode == 200)\n    $ctx.result.body\n#else\n    $utils.appendError($ctx.result.body, $ctx.result.statusCode)\n#end\nEOF\n\n  caching_config {\n    caching_keys = [\n      \"$context.identity.sub\",\n      \"$context.arguments.id\",\n    ]\n    ttl = 60\n  }\n}\n\n# PIPELINE type resolver\nresource \"aws_appsync_resolver\" \"Mutation_pipelineTest\" {\n  type              = \"Mutation\"\n  api_id            = aws_appsync_graphql_api.test.id\n  field             = \"pipelineTest\"\n  request_template  = \"{}\"\n  response_template = \"$util.toJson($ctx.result)\"\n  kind              = \"PIPELINE\"\n  pipeline_config {\n    functions = [\n      aws_appsync_function.test1.function_id,\n      aws_appsync_function.test2.function_id,\n      aws_appsync_function.test3.function_id,\n    ]\n  }\n}"
            }
        ],
        fields: [
            { name: 'api_id', label: 'API ID', type: 'string', required: true, description: 'API ID for the GraphQL API.' },
            { name: 'type', label: 'Type', type: 'string', required: true, defaultValue: 'Query', description: 'Type name from the schema defined in the GraphQL API.' },
            { name: 'field', label: 'Field', type: 'string', required: true, description: 'Field name from the schema defined in the GraphQL API.' },
            { name: 'data_source', label: 'DataSource', type: 'string', required: false, description: 'Data source name.' }
        ]
    },
    'aws-appsync-function': {
        type: 'aws-appsync-function',
        label: 'Function',
        category: 'Appsync',
        service: 'Appsync',
        icon: 'aws-appsync',
        color: '#e11d48',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appsync_function',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_appsync_graphql_api\" \"example\" {\n  authentication_type = \"API_KEY\"\n  name                = \"example\"\n  schema              = <<EOF\ntype Mutation {\n  putPost(id: ID!, title: String!): Post\n}\n\ntype Post {\n  id: ID!\n  title: String!\n}\n\ntype Query {\n  singlePost(id: ID!): Post\n}\n\nschema {\n  query: Query\n  mutation: Mutation\n}\nEOF\n}\n\nresource \"aws_appsync_datasource\" \"example\" {\n  api_id = aws_appsync_graphql_api.example.id\n  name   = \"example\"\n  type   = \"HTTP\"\n\n  http_config {\n    endpoint = \"http://example.com\"\n  }\n}\n\nresource \"aws_appsync_function\" \"example\" {\n  api_id                   = aws_appsync_graphql_api.example.id\n  data_source              = aws_appsync_datasource.example.name\n  name                     = \"example\"\n  request_mapping_template = <<EOF\n{\n    \"version\": \"2018-05-29\",\n    \"method\": \"GET\",\n    \"resourcePath\": \"/\",\n    \"params\":{\n        \"headers\": $utils.http.copyheaders($ctx.request.headers)\n    }\n}\nEOF\n\n  response_mapping_template = <<EOF\n#if($ctx.result.statusCode == 200)\n    $ctx.result.body\n#else\n    $utils.appendError($ctx.result.body, $ctx.result.statusCode)\n#end\nEOF\n}"
            }
        ],
        fields: [
            { name: 'api_id', label: 'API ID', type: 'string', required: true, description: 'ID of the associated AppSync API.' },
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Function name. The function name does not have to be unique.' },
            { name: 'data_source', label: 'DataSource', type: 'string', required: true, description: 'Function data source name.' }
        ]
    },
    'aws-appsync-domain-name': {
        type: 'aws-appsync-domain-name',
        label: 'Domain Name',
        category: 'Appsync',
        service: 'Appsync',
        icon: 'aws-appsync',
        color: '#e11d48',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appsync_domain_name',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_appsync_domain_name\" \"example\" {\n  domain_name     = \"api.example.com\"\n  certificate_arn = aws_acm_certificate.example.arn\n}"
            }
        ],
        fields: [
            { name: 'domain_name', label: 'Domain Name', type: 'string', required: true, description: 'Domain name.' },
            { name: 'certificate_arn', label: 'Cert ARN', type: 'string', required: true, description: 'ARN of the certificate. This can be an Certificate Manager (ACM) certificate or an Identity and Access Management (IAM) server certificate. The certifiacte must reside in us-east-1.' }
        ]
    },
    'aws-appsync-domain-name-api-association': {
        type: 'aws-appsync-domain-name-api-association',
        label: 'Domain Assoc',
        category: 'Appsync',
        service: 'Appsync',
        icon: 'aws-appsync',
        color: '#e11d48',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appsync_domain_name_api_association',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_appsync_domain_name_api_association\" \"example\" {\n  api_id      = aws_appsync_graphql_api.example.id\n  domain_name = aws_appsync_domain_name.example.domain_name\n}"
            }
        ],
        fields: [
            { name: 'domain_name', label: 'Domain Name', type: 'string', required: true, description: 'Appsync domain name.' },
            { name: 'api_id', label: 'API ID', type: 'string', required: true, description: 'API ID.' }
        ]
    },
    'aws-appsync-api-cache': {
        type: 'aws-appsync-api-cache',
        label: 'API Cache',
        category: 'Appsync',
        service: 'Appsync',
        icon: 'aws-appsync',
        color: '#e11d48',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appsync_api_cache',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_appsync_graphql_api\" \"example\" {\n  authentication_type = \"API_KEY\"\n  name                = \"example\"\n}\n\nresource \"aws_appsync_api_cache\" \"example\" {\n  api_id               = aws_appsync_graphql_api.example.id\n  api_caching_behavior = \"FULL_REQUEST_CACHING\"\n  type                 = \"LARGE\"\n  ttl                  = 900\n}"
            }
        ],
        fields: [
            { name: 'api_id', label: 'API ID', type: 'string', required: true, description: 'GraphQL API ID.' },
            { name: 'type', label: 'Type', type: 'select', required: true, options: ['T2_SMALL', 'T2_MEDIUM', 'R4_LARGE', 'R4_XLARGE', 'R4_2XLARGE', 'R4_4XLARGE', 'R4_8XLARGE', 'SMALL', 'MEDIUM', 'LARGE', 'XLARGE', 'LARGE_2X', 'LARGE_4X', 'LARGE_8X', 'LARGE_12X'], defaultValue: 'T2_SMALL', description: 'Cache instance type. Valid values are `SMALL`, `MEDIUM`, `LARGE`, `XLARGE`, `LARGE_2X`, `LARGE_4X`, `LARGE_8X`, `LARGE_12X`, `T2_SMALL`, `T2_MEDIUM`, `R4_LARGE`, `R4_XLARGE`, `R4_2XLARGE`, `R4_4XLARGE`, `R4_8XLARGE`.' },
            { name: 'api_caching_behavior', label: 'Caching Behavior', type: 'select', required: true, options: ['FULL_REQUEST_CACHING', 'PER_RESOLVER_CACHING'], defaultValue: 'FULL_REQUEST_CACHING', description: 'Caching behavior. Valid values are `FULL_REQUEST_CACHING` and `PER_RESOLVER_CACHING`.' },
            { name: 'ttl', label: 'TTL', type: 'number', required: true, defaultValue: 60, description: 'TTL in seconds for cache entries.' }
        ]
    },
    'aws-appsync-channel-namespace': {
        type: 'aws-appsync-channel-namespace',
        label: 'Channel Namespace',
        category: 'Appsync',
        service: 'Appsync',
        icon: 'aws-appsync',
        color: '#e11d48',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appsync_channel_namespace',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_appsync_channel_namespace\" \"example\" {\n  name   = \"example-channel-namespace\"\n  api_id = aws_appsync_api.example.api_id\n}"
            }
        ],
        fields: [
            { name: 'api_id', label: 'API ID', type: 'string', required: true, description: 'Event API ID.' },
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the channel namespace.' }
        ]
    },
    'aws-appsync-source-api-association': {
        type: 'aws-appsync-source-api-association',
        label: 'Source API Assoc',
        category: 'Appsync',
        service: 'Appsync',
        icon: 'aws-appsync',
        color: '#e11d48',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appsync_source_api_association',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_appsync_source_api_association\" \"test\" {\n  description   = \"My source API Merged\"\n  merged_api_id = \"gzos6bteufdunffzzifiowisoe\"\n  source_api_id = \"fzzifiowisoegzos6bteufdunf\"\n}"
            }
        ],
        fields: [
            { name: 'merged_api_identifier', label: 'Merged API ID', type: 'string', required: true },
            { name: 'source_api_identifier', label: 'Source API ID', type: 'string', required: true }
        ]
    },
    'aws-appsync-type': {
        type: 'aws-appsync-type',
        label: 'AppSync Type',
        category: 'Appsync',
        service: 'Appsync',
        icon: 'aws-appsync',
        color: '#e11d48',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appsync_type',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_appsync_graphql_api\" \"example\" {\n  authentication_type = \"API_KEY\"\n  name                = \"example\"\n}\n\nresource \"aws_appsync_type\" \"example\" {\n  api_id     = aws_appsync_graphql_api.example.id\n  format     = \"SDL\"\n  definition = <<EOF\ntype Mutation\n\n{\nputPost(id: ID!,title: String! ): Post\n\n}\nEOF  \n}"
            }
        ],
        fields: [
            { name: 'api_id', label: 'API ID', type: 'string', required: true, description: 'GraphQL API ID.' },
            { name: 'format', label: 'Format', type: 'select', required: true, options: ['SDL', 'JSON'], defaultValue: 'SDL', description: 'The type format: `SDL` or `JSON`.' },
            { name: 'definition', label: 'Definition', type: 'string', required: true, description: 'The type definition.' }
        ]
    },
    // Application Auto Scaling
    'aws-appautoscaling-target': {
        type: 'aws-appautoscaling-target',
        label: 'AutoScaling Target',
        category: 'Appautoscaling',
        service: 'Appautoscaling',
        icon: 'aws-auto-scaling',
        color: '#f97316',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appautoscaling_target',
        examples: [
            {
                "name": "DynamoDB Table Autoscaling",
                "code_block": "resource \"aws_appautoscaling_target\" \"dynamodb_table_read_target\" {\n  max_capacity       = 100\n  min_capacity       = 5\n  resource_id        = \"table/${aws_dynamodb_table.example.name}\"\n  scalable_dimension = \"dynamodb:table:ReadCapacityUnits\"\n  service_namespace  = \"dynamodb\"\n}"
            },
            {
                "name": "DynamoDB Index Autoscaling",
                "code_block": "resource \"aws_appautoscaling_target\" \"dynamodb_index_read_target\" {\n  max_capacity       = 100\n  min_capacity       = 5\n  resource_id        = \"table/${aws_dynamodb_table.example.name}/index/${var.index_name}\"\n  scalable_dimension = \"dynamodb:index:ReadCapacityUnits\"\n  service_namespace  = \"dynamodb\"\n}"
            },
            {
                "name": "ECS Service Autoscaling",
                "code_block": "resource \"aws_appautoscaling_target\" \"ecs_target\" {\n  max_capacity       = 4\n  min_capacity       = 1\n  resource_id        = \"service/${aws_ecs_cluster.example.name}/${aws_ecs_service.example.name}\"\n  scalable_dimension = \"ecs:service:DesiredCount\"\n  service_namespace  = \"ecs\"\n}"
            },
            {
                "name": "Aurora Read Replica Autoscaling",
                "code_block": "resource \"aws_appautoscaling_target\" \"replicas\" {\n  service_namespace  = \"rds\"\n  scalable_dimension = \"rds:cluster:ReadReplicaCount\"\n  resource_id        = \"cluster:${aws_rds_cluster.example.id}\"\n  min_capacity       = 1\n  max_capacity       = 15\n}"
            },
            {
                "name": "Suppressing `tags_all` Differences For Older Resources",
                "code_block": "resource \"aws_appautoscaling_target\" \"ecs_target\" {\n  max_capacity       = 4\n  min_capacity       = 1\n  resource_id        = \"service/${aws_ecs_cluster.example.name}/${aws_ecs_service.example.name}\"\n  scalable_dimension = \"ecs:service:DesiredCount\"\n  service_namespace  = \"ecs\"\n\n  lifecycle {\n    ignore_changes = [\n      tags_all,\n    ]\n  }\n}"
            }
        ],
        fields: [
            { name: 'service_namespace', label: 'Service Namespace', type: 'select', required: true, options: ['ecs', 'elasticmapreduce', 'ec2', 'appstream', 'dynamodb', 'rds', 'sagemaker', 'custom-resource', 'lambda', 'compsrehend', 'kafka', 'cassandra'], defaultValue: 'ecs', description: 'AWS service namespace of the scalable target. Documentation can be found in the `ServiceNamespace` parameter at: [AWS Application Auto Scaling API Reference](https://docs.aws.amazon.com/autoscaling/application/APIReference/API_RegisterScalableTarget.html#API_RegisterScalableTarget_RequestParameters)' },
            { name: 'resource_id', label: 'Resource ID', type: 'string', required: true, description: 'Resource type and unique identifier string for the resource associated with the scaling policy. Documentation can be found in the `ResourceId` parameter at: [AWS Application Auto Scaling API Reference](https://docs.aws.amazon.com/autoscaling/application/APIReference/API_RegisterScalableTarget.html#API_RegisterScalableTarget_RequestParameters)' },
            { name: 'scalable_dimension', label: 'Dimension', type: 'string', required: true, description: 'Scalable dimension of the scalable target. Documentation can be found in the `ScalableDimension` parameter at: [AWS Application Auto Scaling API Reference](https://docs.aws.amazon.com/autoscaling/application/APIReference/API_RegisterScalableTarget.html#API_RegisterScalableTarget_RequestParameters)' },
            { name: 'min_capacity', label: 'Min Capacity', type: 'number', required: true, defaultValue: 1, description: 'Min capacity of the scalable target.' },
            { name: 'max_capacity', label: 'Max Capacity', type: 'number', required: true, defaultValue: 10, description: 'Max capacity of the scalable target.' }
        ]
    },
    'aws-appautoscaling-policy': {
        type: 'aws-appautoscaling-policy',
        label: 'AutoScaling Policy',
        category: 'Appautoscaling',
        service: 'Appautoscaling',
        icon: 'aws-auto-scaling',
        color: '#f97316',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appautoscaling_policy',
        examples: [
            {
                "name": "DynamoDB Table Autoscaling",
                "code_block": "resource \"aws_appautoscaling_target\" \"dynamodb_table_read_target\" {\n  max_capacity       = 100\n  min_capacity       = 5\n  resource_id        = \"table/tableName\"\n  scalable_dimension = \"dynamodb:table:ReadCapacityUnits\"\n  service_namespace  = \"dynamodb\"\n}\n\nresource \"aws_appautoscaling_policy\" \"dynamodb_table_read_policy\" {\n  name               = \"DynamoDBReadCapacityUtilization:${aws_appautoscaling_target.dynamodb_table_read_target.resource_id}\"\n  policy_type        = \"TargetTrackingScaling\"\n  resource_id        = aws_appautoscaling_target.dynamodb_table_read_target.resource_id\n  scalable_dimension = aws_appautoscaling_target.dynamodb_table_read_target.scalable_dimension\n  service_namespace  = aws_appautoscaling_target.dynamodb_table_read_target.service_namespace\n\n  target_tracking_scaling_policy_configuration {\n    predefined_metric_specification {\n      predefined_metric_type = \"DynamoDBReadCapacityUtilization\"\n    }\n\n    target_value = 70\n  }\n}"
            },
            {
                "name": "ECS Service Autoscaling",
                "code_block": "resource \"aws_appautoscaling_target\" \"ecs_target\" {\n  max_capacity       = 4\n  min_capacity       = 1\n  resource_id        = \"service/clusterName/serviceName\"\n  scalable_dimension = \"ecs:service:DesiredCount\"\n  service_namespace  = \"ecs\"\n}\n\nresource \"aws_appautoscaling_policy\" \"ecs_policy\" {\n  name               = \"scale-down\"\n  policy_type        = \"StepScaling\"\n  resource_id        = aws_appautoscaling_target.ecs_target.resource_id\n  scalable_dimension = aws_appautoscaling_target.ecs_target.scalable_dimension\n  service_namespace  = aws_appautoscaling_target.ecs_target.service_namespace\n\n  step_scaling_policy_configuration {\n    adjustment_type         = \"ChangeInCapacity\"\n    cooldown                = 60\n    metric_aggregation_type = \"Maximum\"\n\n    step_adjustment {\n      metric_interval_upper_bound = 0\n      scaling_adjustment          = -1\n    }\n  }\n}"
            },
            {
                "name": "Preserve desired count when updating an autoscaled ECS Service",
                "code_block": "resource \"aws_ecs_service\" \"ecs_service\" {\n  name            = \"serviceName\"\n  cluster         = \"clusterName\"\n  task_definition = \"taskDefinitionFamily:1\"\n  desired_count   = 2\n\n  lifecycle {\n    ignore_changes = [desired_count]\n  }\n}"
            },
            {
                "name": "Aurora Read Replica Autoscaling",
                "code_block": "resource \"aws_appautoscaling_target\" \"replicas\" {\n  service_namespace  = \"rds\"\n  scalable_dimension = \"rds:cluster:ReadReplicaCount\"\n  resource_id        = \"cluster:${aws_rds_cluster.example.id}\"\n  min_capacity       = 1\n  max_capacity       = 15\n}\n\nresource \"aws_appautoscaling_policy\" \"replicas\" {\n  name               = \"cpu-auto-scaling\"\n  service_namespace  = aws_appautoscaling_target.replicas.service_namespace\n  scalable_dimension = aws_appautoscaling_target.replicas.scalable_dimension\n  resource_id        = aws_appautoscaling_target.replicas.resource_id\n  policy_type        = \"TargetTrackingScaling\"\n\n  target_tracking_scaling_policy_configuration {\n    predefined_metric_specification {\n      predefined_metric_type = \"RDSReaderAverageCPUUtilization\"\n    }\n\n    target_value       = 75\n    scale_in_cooldown  = 300\n    scale_out_cooldown = 300\n  }\n}"
            },
            {
                "name": "Create target tracking scaling policy using metric math",
                "code_block": "resource \"aws_appautoscaling_target\" \"ecs_target\" {\n  max_capacity       = 4\n  min_capacity       = 1\n  resource_id        = \"service/clusterName/serviceName\"\n  scalable_dimension = \"ecs:service:DesiredCount\"\n  service_namespace  = \"ecs\"\n}\n\nresource \"aws_appautoscaling_policy\" \"example\" {\n  name               = \"foo\"\n  policy_type        = \"TargetTrackingScaling\"\n  resource_id        = aws_appautoscaling_target.ecs_target.resource_id\n  scalable_dimension = aws_appautoscaling_target.ecs_target.scalable_dimension\n  service_namespace  = aws_appautoscaling_target.ecs_target.service_namespace\n\n  target_tracking_scaling_policy_configuration {\n    target_value = 100\n\n    customized_metric_specification {\n      metrics {\n        label = \"Get the queue size (the number of messages waiting to be processed)\"\n        id    = \"m1\"\n\n        metric_stat {\n          metric {\n            metric_name = \"ApproximateNumberOfMessagesVisible\"\n            namespace   = \"AWS/SQS\"\n\n            dimensions {\n              name  = \"QueueName\"\n              value = \"my-queue\"\n            }\n          }\n\n          stat = \"Sum\"\n        }\n\n        return_data = false\n      }\n\n      metrics {\n        label = \"Get the ECS running task count (the number of currently running tasks)\"\n        id    = \"m2\"\n\n        metric_stat {\n          metric {\n            metric_name = \"RunningTaskCount\"\n            namespace   = \"ECS/ContainerInsights\"\n\n            dimensions {\n              name  = \"ClusterName\"\n              value = \"default\"\n            }\n\n            dimensions {\n              name  = \"ServiceName\"\n              value = \"web-app\"\n            }\n          }\n\n          stat = \"Average\"\n        }\n\n        return_data = false\n      }\n\n      metrics {\n        label       = \"Calculate the backlog per instance\"\n        id          = \"e1\"\n        expression  = \"m1 / m2\"\n        return_data = true\n      }\n    }\n  }\n}"
            },
            {
                "name": "Predictive Scaling",
                "code_block": "resource \"aws_appautoscaling_policy\" \"example\" {\n  name               = \"example-policy\"\n  resource_id        = aws_appautoscaling_target.example.resource_id\n  scalable_dimension = aws_appautoscaling_target.example.scalable_dimension\n  service_namespace  = aws_appautoscaling_target.example.service_namespace\n  policy_type        = \"PredictiveScaling\"\n\n  predictive_scaling_policy_configuration {\n    metric_specification {\n      target_value = 40\n\n      predefined_metric_pair_specification {\n        predefined_metric_type = \"ECSServiceMemoryUtilization\"\n      }\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the policy. Must be between 1 and 255 characters in length.' },
            { name: 'policy_type', label: 'Type', type: 'select', required: true, options: ['TargetTrackingScaling', 'StepScaling'], defaultValue: 'TargetTrackingScaling', description: 'Policy type. Valid values are `StepScaling`, `TargetTrackingScaling`, and `PredictiveScaling`. Defaults to `StepScaling`. Certain services only support only one policy type. For more information see the [Target Tracking Scaling Policies](https://docs.aws.amazon.com/autoscaling/application/userguide/application-auto-scaling-target-tracking.html), [Step Scaling Policies](https://docs.aws.amazon.com/autoscaling/application/userguide/application-auto-scaling-step-scaling-policies.html), and [Predictive Scaling](https://docs.aws.amazon.com/autoscaling/application/userguide/application-auto-scaling-predictive-scaling.html) documentation.' },
            { name: 'resource_id', label: 'Resource ID', type: 'string', required: true, description: 'Resource type and unique identifier string for the resource associated with the scaling policy. Documentation can be found in the `ResourceId` parameter at: [AWS Application Auto Scaling API Reference](https://docs.aws.amazon.com/autoscaling/application/APIReference/API_RegisterScalableTarget.html)' },
            { name: 'scalable_dimension', label: 'Dimension', type: 'string', required: true, description: 'Scalable dimension of the scalable target. Documentation can be found in the `ScalableDimension` parameter at: [AWS Application Auto Scaling API Reference](https://docs.aws.amazon.com/autoscaling/application/APIReference/API_RegisterScalableTarget.html)' },
            { name: 'service_namespace', label: 'Namespace', type: 'string', required: true, description: 'AWS service namespace of the scalable target. Documentation can be found in the `ServiceNamespace` parameter at: [AWS Application Auto Scaling API Reference](https://docs.aws.amazon.com/autoscaling/application/APIReference/API_RegisterScalableTarget.html)' }
        ]
    },
    'aws-appautoscaling-scheduled-action': {
        type: 'aws-appautoscaling-scheduled-action',
        label: 'Scheduled Action',
        category: 'Appautoscaling',
        service: 'Appautoscaling',
        icon: 'aws-auto-scaling',
        color: '#f97316',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/appautoscaling_scheduled_action',
        examples: [
            {
                "name": "DynamoDB Table Autoscaling",
                "code_block": "resource \"aws_appautoscaling_target\" \"dynamodb\" {\n  max_capacity       = 100\n  min_capacity       = 5\n  resource_id        = \"table/tableName\"\n  scalable_dimension = \"dynamodb:table:ReadCapacityUnits\"\n  service_namespace  = \"dynamodb\"\n}\n\nresource \"aws_appautoscaling_scheduled_action\" \"dynamodb\" {\n  name               = \"dynamodb\"\n  service_namespace  = aws_appautoscaling_target.dynamodb.service_namespace\n  resource_id        = aws_appautoscaling_target.dynamodb.resource_id\n  scalable_dimension = aws_appautoscaling_target.dynamodb.scalable_dimension\n  schedule           = \"at(2006-01-02T15:04:05)\"\n\n  scalable_target_action {\n    min_capacity = 1\n    max_capacity = 200\n  }\n}"
            },
            {
                "name": "ECS Service Autoscaling",
                "code_block": "resource \"aws_appautoscaling_target\" \"ecs\" {\n  max_capacity       = 4\n  min_capacity       = 1\n  resource_id        = \"service/clusterName/serviceName\"\n  scalable_dimension = \"ecs:service:DesiredCount\"\n  service_namespace  = \"ecs\"\n}\n\nresource \"aws_appautoscaling_scheduled_action\" \"ecs\" {\n  name               = \"ecs\"\n  service_namespace  = aws_appautoscaling_target.ecs.service_namespace\n  resource_id        = aws_appautoscaling_target.ecs.resource_id\n  scalable_dimension = aws_appautoscaling_target.ecs.scalable_dimension\n  schedule           = \"at(2006-01-02T15:04:05)\"\n\n  scalable_target_action {\n    min_capacity = 1\n    max_capacity = 10\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the scheduled action.' },
            { name: 'service_namespace', label: 'Namespace', type: 'string', required: true, description: 'Namespace of the AWS service. Documentation can be found in the `ServiceNamespace` parameter at: [AWS Application Auto Scaling API Reference](https://docs.aws.amazon.com/autoscaling/application/APIReference/API_PutScheduledAction.html) Example: ecs' },
            { name: 'resource_id', label: 'Resource ID', type: 'string', required: true, description: 'Identifier of the resource associated with the scheduled action. Documentation can be found in the `ResourceId` parameter at: [AWS Application Auto Scaling API Reference](https://docs.aws.amazon.com/autoscaling/application/APIReference/API_PutScheduledAction.html)' },
            { name: 'scalable_dimension', label: 'Dimension', type: 'string', required: true, description: 'Scalable dimension. Documentation can be found in the `ScalableDimension` parameter at: [AWS Application Auto Scaling API Reference](https://docs.aws.amazon.com/autoscaling/application/APIReference/API_PutScheduledAction.html) Example: ecs:service:DesiredCount' },
            { name: 'schedule', label: 'Schedule', type: 'string', required: true, description: 'Schedule for this action. The following formats are supported: At expressions - at(yyyy-mm-ddThh:mm:ss), Rate expressions - rate(valueunit), Cron expressions - cron(fields). Times for at expressions and cron expressions are evaluated using the time zone configured in `timezone`. Documentation can be found in the `Timezone` parameter at: [AWS Application Auto Scaling API Reference](https://docs.aws.amazon.com/autoscaling/application/APIReference/API_PutScheduledAction.html)' }
        ]
    },
    // Athena


    'aws-athena-data-catalog': {
        type: 'aws-athena-data-catalog',
        label: 'Data Catalog',
        category: 'Athena',
        service: 'Athena',
        icon: 'aws-athena',
        color: '#3b82f6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/athena_data_catalog',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_athena_data_catalog\" \"example\" {\n  name        = \"athena-data-catalog\"\n  description = \"Example Athena data catalog\"\n  type        = \"LAMBDA\"\n\n  parameters = {\n    \"function\" = \"arn:aws:lambda:eu-central-1:123456789012:function:not-important-lambda-function\"\n  }\n\n  tags = {\n    Name = \"example-athena-data-catalog\"\n  }\n}"
            },
            {
                "name": "Hive based Data Catalog",
                "code_block": "resource \"aws_athena_data_catalog\" \"example\" {\n  name        = \"hive-data-catalog\"\n  description = \"Hive based Data Catalog\"\n  type        = \"HIVE\"\n\n  parameters = {\n    \"metadata-function\" = \"arn:aws:lambda:eu-central-1:123456789012:function:not-important-lambda-function\"\n  }\n}"
            },
            {
                "name": "Glue based Data Catalog",
                "code_block": "resource \"aws_athena_data_catalog\" \"example\" {\n  name        = \"glue-data-catalog\"\n  description = \"Glue based Data Catalog\"\n  type        = \"GLUE\"\n\n  parameters = {\n    \"catalog-id\" = \"123456789012\"\n  }\n}"
            },
            {
                "name": "Lambda based Data Catalog",
                "code_block": "resource \"aws_athena_data_catalog\" \"example\" {\n  name        = \"lambda-data-catalog\"\n  description = \"Lambda based Data Catalog\"\n  type        = \"LAMBDA\"\n\n  parameters = {\n    \"metadata-function\" = \"arn:aws:lambda:eu-central-1:123456789012:function:not-important-lambda-function-1\"\n    \"record-function\"   = \"arn:aws:lambda:eu-central-1:123456789012:function:not-important-lambda-function-2\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the data catalog. The catalog name must be unique for the AWS account and can use a maximum of 128 alphanumeric, underscore, at sign, or hyphen characters.' },
            { name: 'type', label: 'Type', type: 'select', required: true, options: ['LAMBDA', 'GLUE', 'HIVE'], defaultValue: 'HIVE', description: 'Type of data catalog: `LAMBDA` for a federated catalog, `GLUE` for AWS Glue Catalog, or `HIVE` for an external hive metastore.' }
        ]
    },
    'aws-athena-named-query': {
        type: 'aws-athena-named-query',
        label: 'Named Query',
        category: 'Athena',
        service: 'Athena',
        icon: 'aws-athena',
        color: '#3b82f6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/athena_named_query',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_s3_bucket\" \"hoge\" {\n  bucket = \"tf-test\"\n}\n\nresource \"aws_kms_key\" \"test\" {\n  deletion_window_in_days = 7\n  description             = \"Athena KMS Key\"\n}\n\nresource \"aws_athena_workgroup\" \"test\" {\n  name = \"example\"\n\n  configuration {\n    result_configuration {\n      encryption_configuration {\n        encryption_option = \"SSE_KMS\"\n        kms_key_arn       = aws_kms_key.test.arn\n      }\n    }\n  }\n}\n\nresource \"aws_athena_database\" \"hoge\" {\n  name   = \"users\"\n  bucket = aws_s3_bucket.hoge.id\n}\n\nresource \"aws_athena_named_query\" \"foo\" {\n  name      = \"bar\"\n  workgroup = aws_athena_workgroup.test.id\n  database  = aws_athena_database.hoge.name\n  query     = \"SELECT * FROM ${aws_athena_database.hoge.name} limit 10;\"\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Plain language name for the query. Maximum length of 128.' },
            { name: 'database', label: 'Database', type: 'string', required: true, description: 'Database to which the query belongs.' },
            { name: 'query', label: 'Query', type: 'string', required: true, description: 'Text of the query itself. In other words, all query statements. Maximum length of 262144.' }
        ]
    },
    'aws-athena-prepared-statement': {
        type: 'aws-athena-prepared-statement',
        label: 'Prepared Statement',
        category: 'Athena',
        service: 'Athena',
        icon: 'aws-athena',
        color: '#3b82f6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/athena_prepared_statement',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_s3_bucket\" \"test\" {\n  bucket        = \"tf-test\"\n  force_destroy = true\n}\n\nresource \"aws_athena_workgroup\" \"test\" {\n  name = \"tf-test\"\n}\n\nresource \"aws_athena_database\" \"test\" {\n  name   = \"example\"\n  bucket = aws_s3_bucket.test.bucket\n}\n\nresource \"aws_athena_prepared_statement\" \"test\" {\n  name            = \"tf_test\"\n  query_statement = \"SELECT * FROM ${aws_athena_database.test.name} WHERE x = ?\"\n  workgroup       = aws_athena_workgroup.test.name\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The name of the prepared statement. Maximum length of 256.' },
            { name: 'workgroup', label: 'Workgroup', type: 'string', required: true, description: 'The name of the workgroup to which the prepared statement belongs.' },
            { name: 'query_statement', label: 'Query', type: 'string', required: true, description: 'The query string for the prepared statement.' }
        ]
    },
    'aws-athena-capacity-reservation': {
        type: 'aws-athena-capacity-reservation',
        label: 'Capacity Reservation',
        category: 'Athena',
        service: 'Athena',
        icon: 'aws-athena',
        color: '#3b82f6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/athena_capacity_reservation',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_athena_capacity_reservation\" \"example\" {\n  name        = \"example-reservation\"\n  target_dpus = 24\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the capacity reservation.' },
            { name: 'target_dpus', label: 'Target DPUs', type: 'number', required: true, description: 'Number of data processing units requested. Must be at least `24` units.' }
        ]
    },
    // Audit Manager
    'aws-auditmanager-assessment': {
        type: 'aws-auditmanager-assessment',
        label: 'Audit Assessment',
        category: 'Auditmanager',
        service: 'Auditmanager',
        icon: 'aws-audit-manager',
        color: '#10b981',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/auditmanager_assessment',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_auditmanager_assessment\" \"test\" {\n  name = \"example\"\n\n  assessment_reports_destination {\n    destination      = \"s3://${aws_s3_bucket.test.id}\"\n    destination_type = \"S3\"\n  }\n\n  framework_id = aws_auditmanager_framework.test.id\n\n  roles {\n    role_arn  = aws_iam_role.test.arn\n    role_type = \"PROCESS_OWNER\"\n  }\n\n  scope {\n    aws_accounts {\n      id = data.aws_caller_identity.current.account_id\n    }\n    aws_services {\n      service_name = \"S3\"\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the assessment.' },
            { name: 'framework_id', label: 'Framework ID', type: 'string', required: true, description: 'Unique identifier of the framework the assessment will be created from.' },
            { name: 'roles_audit_owners_role_arn', label: 'Owner Role ARN', type: 'string', required: true }
        ]
    },
    'aws-auditmanager-framework': {
        type: 'aws-auditmanager-framework',
        label: 'Audit Framework',
        category: 'Auditmanager',
        service: 'Auditmanager',
        icon: 'aws-audit-manager',
        color: '#10b981',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/auditmanager_framework',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_auditmanager_framework\" \"test\" {\n  name = \"example\"\n\n  control_sets {\n    name = \"example\"\n    controls {\n      id = aws_auditmanager_control.test_1.id\n    }\n    controls {\n      id = aws_auditmanager_control.test_2.id\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the framework.' },
            { name: 'control_sets_name', label: 'Control Set Name', type: 'string', required: true }
        ]
    },
    'aws-auditmanager-control': {
        type: 'aws-auditmanager-control',
        label: 'Audit Control',
        category: 'Auditmanager',
        service: 'Auditmanager',
        icon: 'aws-audit-manager',
        color: '#10b981',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/auditmanager_control',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_auditmanager_control\" \"example\" {\n  name = \"example\"\n\n  control_mapping_sources {\n    source_name          = \"example\"\n    source_set_up_option = \"Procedural_Controls_Mapping\"\n    source_type          = \"MANUAL\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the control.' },
            { name: 'control_mapping_sources_source_name', label: 'Source Name', type: 'string', required: true }
        ]
    },
    'aws-auditmanager-account-registration': {
        type: 'aws-auditmanager-account-registration',
        label: 'Account Registration',
        category: 'Auditmanager',
        service: 'Auditmanager',
        icon: 'aws-audit-manager',
        color: '#10b981',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/auditmanager_account_registration',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_auditmanager_account_registration\" \"example\" {}"
            },
            {
                "name": "Deregister On Destroy",
                "code_block": "resource \"aws_auditmanager_account_registration\" \"example\" {\n  deregister_on_destroy = true\n}"
            }
        ],
        fields: [
            { name: 'delegated_admin_account', label: 'Delegated Admin', type: 'string', required: false, description: 'Identifier for the delegated administrator account.' },
            { name: 'kms_key', label: 'KMS Key', type: 'string', required: false, description: 'KMS key identifier.' }
        ]
    },
    'aws-auditmanager-organization-admin-account-registration': {
        type: 'aws-auditmanager-organization-admin-account-registration',
        label: 'Org Admin Registration',
        category: 'Auditmanager',
        service: 'Auditmanager',
        icon: 'aws-audit-manager',
        color: '#10b981',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/auditmanager_organization_admin_account_registration',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_auditmanager_organization_admin_account_registration\" \"example\" {\n  admin_account_id = \"123456789012\"\n}"
            }
        ],
        fields: [
            { name: 'admin_account_id', label: 'Admin Account ID', type: 'string', required: true, description: 'Identifier for the organization administrator account.' }
        ]
    },
    'aws-auditmanager-assessment-delegation': {
        type: 'aws-auditmanager-assessment-delegation',
        label: 'Assessment Delegation',
        category: 'Auditmanager',
        service: 'Auditmanager',
        icon: 'aws-audit-manager',
        color: '#10b981',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/auditmanager_assessment_delegation',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_auditmanager_assessment_delegation\" \"example\" {\n  assessment_id  = aws_auditmanager_assessment.example.id\n  role_arn       = aws_iam_role.example.arn\n  role_type      = \"RESOURCE_OWNER\"\n  control_set_id = \"example\"\n}"
            }
        ],
        fields: [
            { name: 'assessment_id', label: 'Assessment ID', type: 'string', required: true, description: 'Identifier for the assessment.' },
            { name: 'role_arn', label: 'Role ARN', type: 'string', required: true, description: 'Amazon Resource Name (ARN) of the IAM role.' },
            { name: 'role_type', label: 'Role Type', type: 'select', required: true, options: ['PROCESS_OWNER', 'RESOURCE_OWNER'], defaultValue: 'PROCESS_OWNER', description: 'Type of customer persona. For assessment delegation, type must always be `RESOURCE_OWNER`.' },
            { name: 'control_set_id', label: 'Control Set ID', type: 'string', required: true, description: 'Assessment control set name. This value is the control set name used during assessment creation (not the AWS-generated ID). The `_id` suffix on this attribute has been preserved to be consistent with the underlying AWS API.' }
        ]
    },
    'aws-auditmanager-assessment-report': {
        type: 'aws-auditmanager-assessment-report',
        label: 'Assessment Report',
        category: 'Auditmanager',
        service: 'Auditmanager',
        icon: 'aws-audit-manager',
        color: '#10b981',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/auditmanager_assessment_report',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_auditmanager_assessment_report\" \"test\" {\n  name          = \"example\"\n  assessment_id = aws_auditmanager_assessment.test.id\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the assessment report.' },
            { name: 'assessment_id', label: 'Assessment ID', type: 'string', required: true, description: 'Unique identifier of the assessment to create the report from.' }
        ]
    },
    'aws-auditmanager-framework-share': {
        type: 'aws-auditmanager-framework-share',
        label: 'Framework Share',
        category: 'Auditmanager',
        service: 'Auditmanager',
        icon: 'aws-audit-manager',
        color: '#10b981',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/auditmanager_framework_share',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_auditmanager_framework_share\" \"example\" {\n  destination_account = \"123456789012\"\n  destination_region  = \"us-east-1\"\n  framework_id        = aws_auditmanager_framework.example.id\n}"
            }
        ],
        fields: [
            { name: 'framework_id', label: 'Framework ID', type: 'string', required: true, description: 'Unique identifier for the shared custom framework.' },
            { name: 'destination_account', label: 'Dest Account', type: 'string', required: true, description: 'Amazon Web Services account of the recipient.' },
            { name: 'destination_region', label: 'Dest Region', type: 'string', required: true, description: 'Amazon Web Services region of the recipient.' }
        ]
    },
    // Auto Scaling
    'aws-launch-configuration': {
        type: 'aws-launch-configuration',
        label: 'Launch Config',
        category: 'Launch',
        service: 'Launch',
        icon: 'aws-ec2',
        color: '#f97316',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/launch_configuration',
        examples: [
            {
                "name": "Example 1",
                "code_block": "data \"aws_ami\" \"ubuntu\" {\n  most_recent = true\n\n  filter {\n    name   = \"name\"\n    values = [\"ubuntu/images/hvm-ssd/ubuntu-trusty-14.04-amd64-server-*\"]\n  }\n\n  filter {\n    name   = \"virtualization-type\"\n    values = [\"hvm\"]\n  }\n\n  owners = [\"099720109477\"] # Canonical\n}\n\nresource \"aws_launch_configuration\" \"as_conf\" {\n  name          = \"web_config\"\n  image_id      = data.aws_ami.ubuntu.id\n  instance_type = \"t2.micro\"\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The name of the launch configuration. If you leave this blank, Terraform will auto-generate a unique name. Conflicts with `name_prefix`.' },
            { name: 'image_id', label: 'AMI ID', type: 'string', required: true, description: 'The EC2 image ID to launch.' },
            { name: 'instance_type', label: 'Instance Type', type: 'string', required: true, defaultValue: 't2.micro', description: 'The size of instance to launch.' }
        ]
    },
    'aws-autoscaling-group': {
        type: 'aws-autoscaling-group',
        label: 'AutoScaling Group',
        category: 'Autoscaling',
        service: 'Autoscaling',
        icon: 'aws-auto-scaling',
        color: '#f97316',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/autoscaling_group',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_placement_group\" \"test\" {\n  name     = \"test\"\n  strategy = \"cluster\"\n}\n\nresource \"aws_autoscaling_group\" \"bar\" {\n  name                      = \"foobar3-terraform-test\"\n  max_size                  = 5\n  min_size                  = 2\n  health_check_grace_period = 300\n  health_check_type         = \"ELB\"\n  desired_capacity          = 4\n  force_delete              = true\n  placement_group           = aws_placement_group.test.id\n  launch_configuration      = aws_launch_configuration.foobar.name\n  vpc_zone_identifier       = [aws_subnet.example1.id, aws_subnet.example2.id]\n\n  instance_maintenance_policy {\n    min_healthy_percentage = 90\n    max_healthy_percentage = 120\n  }\n\n  initial_lifecycle_hook {\n    name                 = \"foobar\"\n    default_result       = \"CONTINUE\"\n    heartbeat_timeout    = 2000\n    lifecycle_transition = \"autoscaling:EC2_INSTANCE_LAUNCHING\"\n\n    notification_metadata = jsonencode({\n      foo = \"bar\"\n    })\n\n    notification_target_arn = \"arn:aws:sqs:us-east-1:444455556666:queue1*\"\n    role_arn                = \"arn:aws:iam::123456789012:role/S3Access\"\n  }\n\n  tag {\n    key                 = \"foo\"\n    value               = \"bar\"\n    propagate_at_launch = true\n  }\n\n  timeouts {\n    delete = \"15m\"\n  }\n\n  tag {\n    key                 = \"lorem\"\n    value               = \"ipsum\"\n    propagate_at_launch = false\n  }\n}"
            },
            {
                "name": "With Latest Version Of Launch Template",
                "code_block": "resource \"aws_launch_template\" \"foobar\" {\n  name_prefix   = \"foobar\"\n  image_id      = \"ami-1a2b3c\"\n  instance_type = \"t2.micro\"\n}\n\nresource \"aws_autoscaling_group\" \"bar\" {\n  availability_zones = [\"us-east-1a\"]\n  desired_capacity   = 1\n  max_size           = 1\n  min_size           = 1\n\n  launch_template {\n    id      = aws_launch_template.foobar.id\n    version = \"$Latest\"\n  }\n}"
            },
            {
                "name": "Mixed Instances Policy",
                "code_block": "resource \"aws_launch_template\" \"example\" {\n  name_prefix   = \"example\"\n  image_id      = data.aws_ami.example.id\n  instance_type = \"c5.large\"\n}\n\nresource \"aws_autoscaling_group\" \"example\" {\n  availability_zones = [\"us-east-1a\"]\n  desired_capacity   = 1\n  max_size           = 1\n  min_size           = 1\n\n  mixed_instances_policy {\n    launch_template {\n      launch_template_specification {\n        launch_template_id = aws_launch_template.example.id\n      }\n\n      override {\n        instance_type     = \"c4.large\"\n        weighted_capacity = \"3\"\n      }\n\n      override {\n        instance_type     = \"c3.large\"\n        weighted_capacity = \"2\"\n      }\n    }\n  }\n}"
            },
            {
                "name": "Mixed Instances Policy with Spot Instances and Capacity Rebalance",
                "code_block": "resource \"aws_launch_template\" \"example\" {\n  name_prefix   = \"example\"\n  image_id      = data.aws_ami.example.id\n  instance_type = \"c5.large\"\n}\n\nresource \"aws_autoscaling_group\" \"example\" {\n  capacity_rebalance  = true\n  desired_capacity    = 12\n  max_size            = 15\n  min_size            = 12\n  vpc_zone_identifier = [aws_subnet.example1.id, aws_subnet.example2.id]\n\n  mixed_instances_policy {\n    instances_distribution {\n      on_demand_base_capacity                  = 0\n      on_demand_percentage_above_base_capacity = 25\n      spot_allocation_strategy                 = \"capacity-optimized\"\n    }\n\n    launch_template {\n      launch_template_specification {\n        launch_template_id = aws_launch_template.example.id\n      }\n\n      override {\n        instance_type     = \"c4.large\"\n        weighted_capacity = \"3\"\n      }\n\n      override {\n        instance_type     = \"c3.large\"\n        weighted_capacity = \"2\"\n      }\n    }\n  }\n}"
            },
            {
                "name": "Mixed Instances Policy with Instance level LaunchTemplateSpecification Overrides",
                "code_block": "resource \"aws_launch_template\" \"example\" {\n  name_prefix   = \"example\"\n  image_id      = data.aws_ami.example.id\n  instance_type = \"c5.large\"\n}\n\nresource \"aws_launch_template\" \"example2\" {\n  name_prefix = \"example2\"\n  image_id    = data.aws_ami.example2.id\n}\n\nresource \"aws_autoscaling_group\" \"example\" {\n  availability_zones = [\"us-east-1a\"]\n  desired_capacity   = 1\n  max_size           = 1\n  min_size           = 1\n\n  mixed_instances_policy {\n    launch_template {\n      launch_template_specification {\n        launch_template_id = aws_launch_template.example.id\n      }\n\n      override {\n        instance_type     = \"c4.large\"\n        weighted_capacity = \"3\"\n      }\n\n      override {\n        instance_type = \"c6g.large\"\n        launch_template_specification {\n          launch_template_id = aws_launch_template.example2.id\n        }\n        weighted_capacity = \"2\"\n      }\n    }\n  }\n}"
            },
            {
                "name": "Mixed Instances Policy with Attribute-based Instance Type Selection",
                "code_block": "resource \"aws_launch_template\" \"example\" {\n  name_prefix   = \"example\"\n  image_id      = data.aws_ami.example.id\n  instance_type = \"c5.large\"\n}\n\nresource \"aws_autoscaling_group\" \"example\" {\n  availability_zones = [\"us-east-1a\"]\n  desired_capacity   = 1\n  max_size           = 1\n  min_size           = 1\n\n  mixed_instances_policy {\n    launch_template {\n      launch_template_specification {\n        launch_template_id = aws_launch_template.example.id\n      }\n\n      override {\n        instance_requirements {\n          memory_mib {\n            min = 1000\n          }\n\n          vcpu_count {\n            min = 4\n          }\n        }\n      }\n    }\n  }\n}"
            },
            {
                "name": "Dynamic tagging",
                "code_block": "variable \"extra_tags\" {\n  default = [\n    {\n      key                 = \"Foo\"\n      value               = \"Bar\"\n      propagate_at_launch = true\n    },\n    {\n      key                 = \"Baz\"\n      value               = \"Bam\"\n      propagate_at_launch = true\n    },\n  ]\n}\n\nresource \"aws_autoscaling_group\" \"test\" {\n  name                 = \"foobar3-terraform-test\"\n  max_size             = 5\n  min_size             = 2\n  launch_configuration = aws_launch_configuration.foobar.name\n  vpc_zone_identifier  = [aws_subnet.example1.id, aws_subnet.example2.id]\n\n  tag {\n    key                 = \"explicit1\"\n    value               = \"value1\"\n    propagate_at_launch = true\n  }\n  tag {\n    key                 = \"explicit2\"\n    value               = \"value2\"\n    propagate_at_launch = true\n  }\n\n  dynamic \"tag\" {\n    for_each = var.extra_tags\n    content {\n      key                 = tag.value.key\n      propagate_at_launch = tag.value.propagate_at_launch\n      value               = tag.value.value\n    }\n  }\n}"
            },
            {
                "name": "Automatically refresh all instances after the group is updated",
                "code_block": "resource \"aws_autoscaling_group\" \"example\" {\n  availability_zones = [\"us-east-1a\"]\n  desired_capacity   = 1\n  max_size           = 2\n  min_size           = 1\n\n  launch_template {\n    id      = aws_launch_template.example.id\n    version = aws_launch_template.example.latest_version\n  }\n\n  tag {\n    key                 = \"Key\"\n    value               = \"Value\"\n    propagate_at_launch = true\n  }\n\n  instance_refresh {\n    strategy = \"Rolling\"\n    preferences {\n      min_healthy_percentage = 50\n    }\n    triggers = [\"tag\"]\n  }\n}\n\ndata \"aws_ami\" \"example\" {\n  most_recent = true\n  owners      = [\"amazon\"]\n\n  filter {\n    name   = \"name\"\n    values = [\"amzn-ami-hvm-*-x86_64-gp2\"]\n  }\n}\n\nresource \"aws_launch_template\" \"example\" {\n  image_id      = data.aws_ami.example.id\n  instance_type = \"t3.nano\"\n}"
            },
            {
                "name": "Auto Scaling group with Warm Pool",
                "code_block": "resource \"aws_launch_template\" \"example\" {\n  name_prefix   = \"example\"\n  image_id      = data.aws_ami.example.id\n  instance_type = \"c5.large\"\n}\n\nresource \"aws_autoscaling_group\" \"example\" {\n  availability_zones = [\"us-east-1a\"]\n  desired_capacity   = 1\n  max_size           = 5\n  min_size           = 1\n\n  warm_pool {\n    pool_state                  = \"Hibernated\"\n    min_size                    = 1\n    max_group_prepared_capacity = 10\n\n    instance_reuse_policy {\n      reuse_on_scale_in = true\n    }\n  }\n}"
            },
            {
                "name": "Auto Scaling group with Traffic Sources",
                "code_block": "resource \"aws_autoscaling_group\" \"test\" {\n  vpc_zone_identifier = aws_subnet.test.id\n  max_size            = 1\n  min_size            = 1\n\n  force_delete = true\n  dynamic \"traffic_source\" {\n    for_each = aws_vpclattice_target_group.test[*]\n    content {\n      identifier = traffic_source.value.arn\n      type       = \"vpc-lattice\"\n    }\n  }\n\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the Auto Scaling Group. By default generated by Terraform. Conflicts with `name_prefix`.' },
            { name: 'min_size', label: 'Min Size', type: 'number', required: true, defaultValue: 1, description: 'Minimum size of the Auto Scaling Group. (See also [Waiting for Capacity](#waiting-for-capacity) below.)' },
            { name: 'max_size', label: 'Max Size', type: 'number', required: true, defaultValue: 3, description: 'Maximum size of the Auto Scaling Group.' },
            { name: 'desired_capacity', label: 'Desired Capacity', type: 'number', required: false, description: 'Number of Amazon EC2 instances that should be running in the group. (See also [Waiting for Capacity](#waiting-for-capacity) below.)' },
            { name: 'launch_configuration', label: 'Launch Config', type: 'string', required: false, description: 'Name of the launch configuration to use.' },
            { name: 'vpc_zone_identifier', label: 'Subnets', type: 'json', required: false, defaultValue: '[]', description: 'List of subnet IDs to launch resources in. Subnets automatically determine which availability zones the group will reside. Conflicts with `availability_zones`.' }
        ]
    },
    'aws-autoscaling-policy': {
        type: 'aws-autoscaling-policy',
        label: 'ASG Policy',
        category: 'Autoscaling',
        service: 'Autoscaling',
        icon: 'aws-auto-scaling',
        color: '#f97316',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/autoscaling_policy',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_autoscaling_policy\" \"bat\" {\n  name                   = \"foobar3-terraform-test\"\n  scaling_adjustment     = 4\n  adjustment_type        = \"ChangeInCapacity\"\n  cooldown               = 300\n  autoscaling_group_name = aws_autoscaling_group.bar.name\n}\n\nresource \"aws_autoscaling_group\" \"bar\" {\n  availability_zones        = [\"us-east-1a\"]\n  name                      = \"foobar3-terraform-test\"\n  max_size                  = 5\n  min_size                  = 2\n  health_check_grace_period = 300\n  health_check_type         = \"ELB\"\n  force_delete              = true\n  launch_configuration      = aws_launch_configuration.foo.name\n}"
            },
            {
                "name": "Create target tracking scaling policy using metric math",
                "code_block": "resource \"aws_autoscaling_policy\" \"example\" {\n  autoscaling_group_name = \"my-test-asg\"\n  name                   = \"foo\"\n  policy_type            = \"TargetTrackingScaling\"\n  target_tracking_configuration {\n    target_value = 100\n    customized_metric_specification {\n      metrics {\n        label = \"Get the queue size (the number of messages waiting to be processed)\"\n        id    = \"m1\"\n        metric_stat {\n          metric {\n            namespace   = \"AWS/SQS\"\n            metric_name = \"ApproximateNumberOfMessagesVisible\"\n            dimensions {\n              name  = \"QueueName\"\n              value = \"my-queue\"\n            }\n          }\n          stat   = \"Sum\"\n          period = 10\n        }\n        return_data = false\n      }\n      metrics {\n        label = \"Get the group size (the number of InService instances)\"\n        id    = \"m2\"\n        metric_stat {\n          metric {\n            namespace   = \"AWS/AutoScaling\"\n            metric_name = \"GroupInServiceInstances\"\n            dimensions {\n              name  = \"AutoScalingGroupName\"\n              value = \"my-asg\"\n            }\n          }\n          stat   = \"Average\"\n          period = 10\n        }\n        return_data = false\n      }\n      metrics {\n        label       = \"Calculate the backlog per instance\"\n        id          = \"e1\"\n        expression  = \"m1 / m2\"\n        return_data = true\n      }\n    }\n  }\n}"
            },
            {
                "name": "Create predictive scaling policy using customized metrics",
                "code_block": "resource \"aws_autoscaling_policy\" \"example\" {\n  autoscaling_group_name = \"my-test-asg\"\n  name                   = \"foo\"\n  policy_type            = \"PredictiveScaling\"\n  predictive_scaling_configuration {\n    metric_specification {\n      target_value = 10\n      customized_load_metric_specification {\n        metric_data_queries {\n          id         = \"load_sum\"\n          expression = \"SUM(SEARCH('{AWS/EC2,AutoScalingGroupName} MetricName=\\\"CPUUtilization\\\" my-test-asg', 'Sum', 3600))\"\n        }\n      }\n      customized_capacity_metric_specification {\n        metric_data_queries {\n          id         = \"capacity_sum\"\n          expression = \"SUM(SEARCH('{AWS/AutoScaling,AutoScalingGroupName} MetricName=\\\"GroupInServiceIntances\\\" my-test-asg', 'Average', 300))\"\n        }\n      }\n      customized_scaling_metric_specification {\n        metric_data_queries {\n          id          = \"capacity_sum\"\n          expression  = \"SUM(SEARCH('{AWS/AutoScaling,AutoScalingGroupName} MetricName=\\\"GroupInServiceIntances\\\" my-test-asg', 'Average', 300))\"\n          return_data = false\n        }\n        metric_data_queries {\n          id          = \"load_sum\"\n          expression  = \"SUM(SEARCH('{AWS/EC2,AutoScalingGroupName} MetricName=\\\"CPUUtilization\\\" my-test-asg', 'Sum', 300))\"\n          return_data = false\n        }\n        metric_data_queries {\n          id         = \"weighted_average\"\n          expression = \"load_sum / (capacity_sum * PERIOD(capacity_sum) / 60)\"\n        }\n      }\n    }\n  }\n}"
            },
            {
                "name": "Create predictive scaling policy using customized scaling and predefined load metric",
                "code_block": "resource \"aws_autoscaling_policy\" \"example\" {\n  autoscaling_group_name = \"my-test-asg\"\n  name                   = \"foo\"\n  policy_type            = \"PredictiveScaling\"\n  predictive_scaling_configuration {\n    metric_specification {\n      target_value = 10\n      predefined_load_metric_specification {\n        predefined_metric_type = \"ASGTotalCPUUtilization\"\n        resource_label         = \"app/my-alb/778d41231b141a0f/targetgroup/my-alb-target-group/943f017f100becff\"\n      }\n      customized_scaling_metric_specification {\n        metric_data_queries {\n          id = \"scaling\"\n          metric_stat {\n            metric {\n              metric_name = \"CPUUtilization\"\n              namespace   = \"AWS/EC2\"\n              dimensions {\n                name  = \"AutoScalingGroupName\"\n                value = \"my-test-asg\"\n              }\n            }\n            stat = \"Average\"\n          }\n        }\n      }\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the policy.' },
            { name: 'autoscaling_group_name', label: 'ASG Name', type: 'string', required: true, description: 'Name of the autoscaling group.' },
            { name: 'policy_type', label: 'Type', type: 'select', required: true, options: ['SimpleScaling', 'StepScaling', 'TargetTrackingScaling', 'PredictiveScaling'], defaultValue: 'TargetTrackingScaling', description: 'Policy type, either "SimpleScaling", "StepScaling", "TargetTrackingScaling", or "PredictiveScaling". If this value isn\'t provided, AWS will default to "SimpleScaling."' }
        ]
    },
    'aws-autoscaling-attachment': {
        type: 'aws-autoscaling-attachment',
        label: 'ASG Attachment',
        category: 'Autoscaling',
        service: 'Autoscaling',
        icon: 'aws-auto-scaling',
        color: '#f97316',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/autoscaling_attachment',
        examples: [
            {
                "name": "Example 1",
                "code_block": "# Create a new load balancer attachment\nresource \"aws_autoscaling_attachment\" \"example\" {\n  autoscaling_group_name = aws_autoscaling_group.example.id\n  elb                    = aws_elb.example.id\n}"
            },
            {
                "name": "Example 2",
                "code_block": "# Create a new ALB Target Group attachment\nresource \"aws_autoscaling_attachment\" \"example\" {\n  autoscaling_group_name = aws_autoscaling_group.example.id\n  lb_target_group_arn    = aws_lb_target_group.example.arn\n}"
            }
        ],
        fields: [
            { name: 'autoscaling_group_name', label: 'ASG Name', type: 'string', required: true, description: 'Name of ASG to associate with the ELB.' },
            { name: 'lb_target_group_arn', label: 'Target Group ARN', type: 'string', required: false, description: 'ARN of a load balancer target group.' },
            { name: 'elb', label: 'ELB Name', type: 'string', required: false, description: 'Name of the ELB.' }
        ]
    },
    'aws-autoscaling-lifecycle-hook': {
        type: 'aws-autoscaling-lifecycle-hook',
        label: 'Lifecycle Hook',
        category: 'Autoscaling',
        service: 'Autoscaling',
        icon: 'aws-auto-scaling',
        color: '#f97316',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/autoscaling_lifecycle_hook',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_autoscaling_group\" \"foobar\" {\n  availability_zones   = [\"us-west-2a\"]\n  name                 = \"terraform-test-foobar5\"\n  health_check_type    = \"EC2\"\n  termination_policies = [\"OldestInstance\"]\n\n  tag {\n    key                 = \"Foo\"\n    value               = \"foo-bar\"\n    propagate_at_launch = true\n  }\n}\n\nresource \"aws_autoscaling_lifecycle_hook\" \"foobar\" {\n  name                   = \"foobar\"\n  autoscaling_group_name = aws_autoscaling_group.foobar.name\n  default_result         = \"CONTINUE\"\n  heartbeat_timeout      = 2000\n  lifecycle_transition   = \"autoscaling:EC2_INSTANCE_LAUNCHING\"\n\n  notification_metadata = jsonencode({\n    foo = \"bar\"\n  })\n\n  notification_target_arn = \"arn:aws:sqs:us-east-1:444455556666:queue1*\"\n  role_arn                = \"arn:aws:iam::123456789012:role/S3Access\"\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the lifecycle hook.' },
            { name: 'autoscaling_group_name', label: 'ASG Name', type: 'string', required: true, description: 'Name of the Auto Scaling group to which you want to assign the lifecycle hook' },
            { name: 'lifecycle_transition', label: 'Transition', type: 'select', required: true, options: ['autoscaling:EC2_INSTANCE_LAUNCHING', 'autoscaling:EC2_INSTANCE_TERMINATING'], defaultValue: 'autoscaling:EC2_INSTANCE_LAUNCHING', description: 'Instance state to which you want to attach the lifecycle hook. For a list of lifecycle hook types, see [describe-lifecycle-hook-types](https://docs.aws.amazon.com/cli/latest/reference/autoscaling/describe-lifecycle-hook-types.html#examples)' }
        ]
    },
    'aws-autoscaling-notification': {
        type: 'aws-autoscaling-notification',
        label: 'Notification',
        category: 'Autoscaling',
        service: 'Autoscaling',
        icon: 'aws-sns',
        color: '#f97316',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/autoscaling_notification',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_autoscaling_notification\" \"example_notifications\" {\n  group_names = [\n    aws_autoscaling_group.bar.name,\n    aws_autoscaling_group.foo.name,\n  ]\n\n  notifications = [\n    \"autoscaling:EC2_INSTANCE_LAUNCH\",\n    \"autoscaling:EC2_INSTANCE_TERMINATE\",\n    \"autoscaling:EC2_INSTANCE_LAUNCH_ERROR\",\n    \"autoscaling:EC2_INSTANCE_TERMINATE_ERROR\",\n  ]\n\n  topic_arn = aws_sns_topic.example.arn\n}\n\nresource \"aws_sns_topic\" \"example\" {\n  name = \"example-topic\"\n\n  # arn is an exported attribute\n}\n\nresource \"aws_autoscaling_group\" \"bar\" {\n  name = \"foobar1-terraform-test\"\n\n  # ...\n}\n\nresource \"aws_autoscaling_group\" \"foo\" {\n  name = \"barfoo-terraform-test\"\n\n  # ...\n}"
            }
        ],
        fields: [
            { name: 'group_names', label: 'Group Names', type: 'json', required: true, defaultValue: '[]', description: 'List of AutoScaling Group Names' },
            { name: 'notifications', label: 'Notifications', type: 'json', required: true, defaultValue: '["autoscaling:EC2_INSTANCE_LAUNCH", "autoscaling:EC2_INSTANCE_TERMINATE"]', description: 'List of Notification Types that trigger notifications. Acceptable values are documented [in the AWS documentation here][1]' },
            { name: 'topic_arn', label: 'Topic ARN', type: 'string', required: true, description: 'Topic ARN for notifications to be sent through' }
        ]
    },
    'aws-autoscaling-schedule': {
        type: 'aws-autoscaling-schedule',
        label: 'ASG Schedule',
        category: 'Autoscaling',
        service: 'Autoscaling',
        icon: 'aws-auto-scaling',
        color: '#f97316',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/autoscaling_schedule',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_autoscaling_group\" \"foobar\" {\n  availability_zones        = [\"us-west-2a\"]\n  name                      = \"terraform-test-foobar5\"\n  max_size                  = 1\n  min_size                  = 1\n  health_check_grace_period = 300\n  health_check_type         = \"ELB\"\n  force_delete              = true\n  termination_policies      = [\"OldestInstance\"]\n}\n\nresource \"aws_autoscaling_schedule\" \"foobar\" {\n  scheduled_action_name  = \"foobar\"\n  min_size               = 0\n  max_size               = 1\n  desired_capacity       = 0\n  start_time             = \"2016-12-11T18:00:00Z\"\n  end_time               = \"2016-12-12T06:00:00Z\"\n  autoscaling_group_name = aws_autoscaling_group.foobar.name\n}"
            }
        ],
        fields: [
            { name: 'scheduled_action_name', label: 'Action Name', type: 'string', required: true, description: 'The name of this scaling action.' },
            { name: 'autoscaling_group_name', label: 'ASG Name', type: 'string', required: true, description: 'The name of the Auto Scaling group.' },
            { name: 'recurrence', label: 'Recurrence', type: 'string', required: false, description: 'The recurring schedule for this action specified using the Unix cron syntax format.' }
        ]
    },
    'aws-autoscalingplans-scaling-plan': {
        type: 'aws-autoscalingplans-scaling-plan',
        label: 'Scaling Plan',
        category: 'Autoscalingplans',
        service: 'Autoscalingplans',
        icon: 'aws-auto-scaling',
        color: '#f97316',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/autoscalingplans_scaling_plan',
        examples: [
            {
                "name": "Basic Dynamic Scaling",
                "code_block": "data \"aws_availability_zones\" \"available\" {}\n\nresource \"aws_autoscaling_group\" \"example\" {\n  name_prefix = \"example\"\n\n  launch_configuration = aws_launch_configuration.example.name\n  availability_zones   = [data.aws_availability_zones.available.names[0]]\n\n  min_size = 0\n  max_size = 3\n\n  tags = [\n    {\n      key                 = \"application\"\n      value               = \"example\"\n      propagate_at_launch = true\n    },\n  ]\n}\n\nresource \"aws_autoscalingplans_scaling_plan\" \"example\" {\n  name = \"example-dynamic-cost-optimization\"\n\n  application_source {\n    tag_filter {\n      key    = \"application\"\n      values = [\"example\"]\n    }\n  }\n\n  scaling_instruction {\n    max_capacity       = 3\n    min_capacity       = 0\n    resource_id        = format(\"autoScalingGroup/%s\", aws_autoscaling_group.example.name)\n    scalable_dimension = \"autoscaling:autoScalingGroup:DesiredCapacity\"\n    service_namespace  = \"autoscaling\"\n\n    target_tracking_configuration {\n      predefined_scaling_metric_specification {\n        predefined_scaling_metric_type = \"ASGAverageCPUUtilization\"\n      }\n\n      target_value = 70\n    }\n  }\n}"
            },
            {
                "name": "Basic Predictive Scaling",
                "code_block": "data \"aws_availability_zones\" \"available\" {}\n\nresource \"aws_autoscaling_group\" \"example\" {\n  name_prefix = \"example\"\n\n  launch_configuration = aws_launch_configuration.example.name\n  availability_zones   = [data.aws_availability_zones.available.names[0]]\n\n  min_size = 0\n  max_size = 3\n\n  tags = [\n    {\n      key                 = \"application\"\n      value               = \"example\"\n      propagate_at_launch = true\n    },\n  ]\n}\n\nresource \"aws_autoscalingplans_scaling_plan\" \"example\" {\n  name = \"example-predictive-cost-optimization\"\n\n  application_source {\n    tag_filter {\n      key    = \"application\"\n      values = [\"example\"]\n    }\n  }\n\n  scaling_instruction {\n    disable_dynamic_scaling = true\n\n    max_capacity       = 3\n    min_capacity       = 0\n    resource_id        = format(\"autoScalingGroup/%s\", aws_autoscaling_group.example.name)\n    scalable_dimension = \"autoscaling:autoScalingGroup:DesiredCapacity\"\n    service_namespace  = \"autoscaling\"\n\n    target_tracking_configuration {\n      predefined_scaling_metric_specification {\n        predefined_scaling_metric_type = \"ASGAverageCPUUtilization\"\n      }\n\n      target_value = 70\n    }\n\n    predictive_scaling_max_capacity_behavior = \"SetForecastCapacityToMaxCapacity\"\n    predictive_scaling_mode                  = \"ForecastAndScale\"\n\n    predefined_load_metric_specification {\n      predefined_load_metric_type = \"ASGTotalCPUUtilization\"\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the scaling plan. Names cannot contain vertical bars, colons, or forward slashes.' },
            { name: 'application_source_tag_filters', label: 'Tag Filters', type: 'json', required: true, defaultValue: '[]' }
        ]
    },
    // BCM Data Exports
    'aws-bcmdataexports-export': {
        type: 'aws-bcmdataexports-export',
        label: 'BCM Export',
        category: 'Bcmdataexports',
        service: 'Bcmdataexports',
        icon: 'aws-cost-explorer',
        color: '#10b981',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/bcmdataexports_export',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "data \"aws_caller_identity\" \"current\" {}\ndata \"aws_partition\" \"current\" {}\n\nresource \"aws_bcmdataexports_export\" \"test\" {\n  export {\n    name = \"testexample\"\n    data_query {\n      query_statement = \"SELECT identity_line_item_id, identity_time_interval, line_item_product_code,line_item_unblended_cost FROM COST_AND_USAGE_REPORT\"\n      table_configurations = {\n        COST_AND_USAGE_REPORT = {\n          BILLING_VIEW_ARN                      = \"arn:${data.aws_partition.current.partition}:billing::${data.aws_caller_identity.current.account_id}:billingview/primary\"\n          TIME_GRANULARITY                      = \"HOURLY\",\n          INCLUDE_RESOURCES                     = \"FALSE\",\n          INCLUDE_MANUAL_DISCOUNT_COMPATIBILITY = \"FALSE\",\n          INCLUDE_SPLIT_COST_ALLOCATION_DATA    = \"FALSE\",\n        }\n      }\n    }\n    destination_configurations {\n      s3_destination {\n        s3_bucket = aws_s3_bucket.test.bucket\n        s3_prefix = aws_s3_bucket.test.bucket_prefix\n        s3_region = aws_s3_bucket.test.region\n        s3_output_configurations {\n          overwrite   = \"OVERWRITE_REPORT\"\n          format      = \"TEXT_OR_CSV\"\n          compression = \"GZIP\"\n          output_type = \"CUSTOM\"\n        }\n      }\n    }\n\n    refresh_cadence {\n      frequency = \"SYNCHRONOUS\"\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'export_name', label: 'Name', type: 'string', required: true },
            { name: 'export_description', label: 'Description', type: 'string', required: false }
        ]
    },
    // Backup
    'aws-backup-vault': {
        type: 'aws-backup-vault',
        label: 'Backup Vault',
        category: 'Backup',
        service: 'Backup',
        icon: 'aws-backup',
        color: '#f59e0b',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/backup_vault',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_backup_vault\" \"example\" {\n  name        = \"example_backup_vault\"\n  kms_key_arn = aws_kms_key.example.arn\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the backup vault to create.' },
            { name: 'kms_key_arn', label: 'KMS Key ARN', type: 'string', required: false, description: 'The server-side encryption key that is used to protect your backups.' }
        ]
    },
    'aws-backup-plan': {
        type: 'aws-backup-plan',
        label: 'Backup Plan',
        category: 'Backup',
        service: 'Backup',
        icon: 'aws-backup',
        color: '#f59e0b',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/backup_plan',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_backup_plan\" \"example\" {\n  name = \"tf_example_backup_plan\"\n\n  rule {\n    rule_name         = \"tf_example_backup_rule\"\n    target_vault_name = aws_backup_vault.test.name\n    schedule          = \"cron(0 12 * * ? *)\"\n\n    lifecycle {\n      delete_after = 14\n    }\n  }\n\n  advanced_backup_setting {\n    backup_options = {\n      WindowsVSS = \"enabled\"\n    }\n    resource_type = \"EC2\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The display name of a backup plan.' },
            { name: 'rule_rule_name', label: 'Rule Name', type: 'string', required: true },
            { name: 'rule_target_vault_name', label: 'Target Vault', type: 'string', required: true },
            { name: 'rule_schedule', label: 'Schedule', type: 'string', required: false }
        ]
    },
    'aws-backup-selection': {
        type: 'aws-backup-selection',
        label: 'Backup Selection',
        category: 'Backup',
        service: 'Backup',
        icon: 'aws-backup',
        color: '#f59e0b',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/backup_selection',
        examples: [
            {
                "name": "IAM Role",
                "code_block": "data \"aws_iam_policy_document\" \"assume_role\" {\n  statement {\n    effect = \"Allow\"\n\n    principals {\n      type        = \"Service\"\n      identifiers = [\"backup.amazonaws.com\"]\n    }\n\n    actions = [\"sts:AssumeRole\"]\n  }\n}\nresource \"aws_iam_role\" \"example\" {\n  name               = \"example\"\n  assume_role_policy = data.aws_iam_policy_document.assume_role.json\n}\n\nresource \"aws_iam_role_policy_attachment\" \"example\" {\n  policy_arn = \"arn:aws:iam::aws:policy/service-role/AWSBackupServiceRolePolicyForBackup\"\n  role       = aws_iam_role.example.name\n}\n\nresource \"aws_backup_selection\" \"example\" {\n  # ... other configuration ...\n\n  iam_role_arn = aws_iam_role.example.arn\n}"
            },
            {
                "name": "Selecting Backups By Tag",
                "code_block": "resource \"aws_backup_selection\" \"example\" {\n  iam_role_arn = aws_iam_role.example.arn\n  name         = \"tf_example_backup_selection\"\n  plan_id      = aws_backup_plan.example.id\n\n  selection_tag {\n    type  = \"STRINGEQUALS\"\n    key   = \"foo\"\n    value = \"bar\"\n  }\n}"
            },
            {
                "name": "Selecting Backups By Conditions",
                "code_block": "resource \"aws_backup_selection\" \"example\" {\n  iam_role_arn = aws_iam_role.example.arn\n  name         = \"tf_example_backup_selection\"\n  plan_id      = aws_backup_plan.example.id\n  resources    = [\"*\"]\n\n  condition {\n    string_equals {\n      key   = \"aws:ResourceTag/Component\"\n      value = \"rds\"\n    }\n    string_like {\n      key   = \"aws:ResourceTag/Application\"\n      value = \"app*\"\n    }\n    string_not_equals {\n      key   = \"aws:ResourceTag/Backup\"\n      value = \"false\"\n    }\n    string_not_like {\n      key   = \"aws:ResourceTag/Environment\"\n      value = \"test*\"\n    }\n  }\n}"
            },
            {
                "name": "Selecting Backups By Resource",
                "code_block": "resource \"aws_backup_selection\" \"example\" {\n  iam_role_arn = aws_iam_role.example.arn\n  name         = \"tf_example_backup_selection\"\n  plan_id      = aws_backup_plan.example.id\n\n  resources = [\n    aws_db_instance.example.arn,\n    aws_ebs_volume.example.arn,\n    aws_efs_file_system.example.arn,\n  ]\n}"
            },
            {
                "name": "Selecting Backups By Not Resource",
                "code_block": "resource \"aws_backup_selection\" \"example\" {\n  iam_role_arn = aws_iam_role.example.arn\n  name         = \"tf_example_backup_selection\"\n  plan_id      = aws_backup_plan.example.id\n\n  not_resources = [\n    aws_db_instance.example.arn,\n    aws_ebs_volume.example.arn,\n    aws_efs_file_system.example.arn,\n  ]\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The display name of a resource selection document.' },
            { name: 'plan_id', label: 'Plan ID', type: 'string', required: true, description: 'The backup plan ID to be associated with the selection of resources.' },
            { name: 'iam_role_arn', label: 'IAM Role ARN', type: 'string', required: true, description: 'The ARN of the IAM role that AWS Backup uses to authenticate when restoring and backing up the target resource. See the [AWS Backup Developer Guide](https://docs.aws.amazon.com/aws-backup/latest/devguide/access-control.html#managed-policies) for additional information about using AWS managed policies or creating custom policies attached to the IAM role.' },
            { name: 'resources', label: 'Resources', type: 'json', required: false, defaultValue: '[]', description: 'An array of strings that either contain Amazon Resource Names (ARNs) or match patterns of resources to assign to a backup plan.' }
        ]
    },
    'aws-backup-framework': {
        type: 'aws-backup-framework',
        label: 'Backup Framework',
        category: 'Backup',
        service: 'Backup',
        icon: 'aws-backup',
        color: '#f59e0b',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/backup_framework',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_backup_framework\" \"Example\" {\n  name        = \"exampleFramework\"\n  description = \"this is an example framework\"\n\n  control {\n    name = \"BACKUP_RECOVERY_POINT_MINIMUM_RETENTION_CHECK\"\n\n    input_parameter {\n      name  = \"requiredRetentionDays\"\n      value = \"35\"\n    }\n  }\n\n  control {\n    name = \"BACKUP_PLAN_MIN_FREQUENCY_AND_MIN_RETENTION_CHECK\"\n\n    input_parameter {\n      name  = \"requiredFrequencyUnit\"\n      value = \"hours\"\n    }\n\n    input_parameter {\n      name  = \"requiredRetentionDays\"\n      value = \"35\"\n    }\n\n    input_parameter {\n      name  = \"requiredFrequencyValue\"\n      value = \"1\"\n    }\n  }\n\n  control {\n    name = \"BACKUP_RECOVERY_POINT_ENCRYPTED\"\n  }\n\n  control {\n    name = \"BACKUP_RESOURCES_PROTECTED_BY_BACKUP_PLAN\"\n\n    scope {\n      compliance_resource_types = [\n        \"EBS\"\n      ]\n    }\n  }\n\n  control {\n    name = \"BACKUP_RECOVERY_POINT_MANUAL_DELETION_DISABLED\"\n  }\n\n  control {\n    name = \"BACKUP_RESOURCES_PROTECTED_BY_BACKUP_VAULT_LOCK\"\n\n    input_parameter {\n      name  = \"maxRetentionDays\"\n      value = \"100\"\n    }\n\n    input_parameter {\n      name  = \"minRetentionDays\"\n      value = \"1\"\n    }\n\n    scope {\n      compliance_resource_types = [\n        \"EBS\"\n      ]\n    }\n  }\n\n  control {\n    name = \"BACKUP_LAST_RECOVERY_POINT_CREATED\"\n\n    input_parameter {\n      name  = \"recoveryPointAgeUnit\"\n      value = \"days\"\n    }\n\n    input_parameter {\n      name  = \"recoveryPointAgeValue\"\n      value = \"1\"\n    }\n\n    scope {\n      compliance_resource_types = [\n        \"EBS\"\n      ]\n    }\n  }\n\n  tags = {\n    \"Name\" = \"Example Framework\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The unique name of the framework. The name must be between 1 and 256 characters, starting with a letter, and consisting of letters, numbers, and underscores.' },
            { name: 'control_name', label: 'Control Name', type: 'string', required: true }
        ]
    },
    'aws-backup-report-plan': {
        type: 'aws-backup-report-plan',
        label: 'Report Plan',
        category: 'Backup',
        service: 'Backup',
        icon: 'aws-backup',
        color: '#f59e0b',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/backup_report_plan',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_backup_report_plan\" \"example\" {\n  name        = \"example_name\"\n  description = \"example description\"\n\n  report_delivery_channel {\n    formats = [\n      \"CSV\",\n      \"JSON\"\n    ]\n    s3_bucket_name = \"example-bucket-name\"\n  }\n\n  report_setting {\n    report_template = \"RESTORE_JOB_REPORT\"\n  }\n\n  tags = {\n    \"Name\" = \"Example Report Plan\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The unique name of the report plan. The name must be between 1 and 256 characters, starting with a letter, and consisting of letters, numbers, and underscores.' },
            { name: 'report_delivery_channel_s3_bucket_name', label: 'S3 Bucket', type: 'string', required: true }
        ]
    },
    'aws-backup-global-settings': {
        type: 'aws-backup-global-settings',
        label: 'Global Settings',
        category: 'Backup',
        service: 'Backup',
        icon: 'aws-backup',
        color: '#f59e0b',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/backup_global_settings',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_backup_global_settings\" \"test\" {\n  global_settings = {\n    \"isCrossAccountBackupEnabled\" = \"true\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'global_settings', label: 'Settings', type: 'json', required: true, defaultValue: '{}', description: 'A list of resources along with the opt-in preferences for the account.' }
        ]
    },
    'aws-backup-region-settings': {
        type: 'aws-backup-region-settings',
        label: 'Region Settings',
        category: 'Backup',
        service: 'Backup',
        icon: 'aws-backup',
        color: '#f59e0b',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/backup_region_settings',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_backup_region_settings\" \"test\" {\n  resource_type_opt_in_preference = {\n    \"Aurora\"                 = true\n    \"CloudFormation\"         = true\n    \"DocumentDB\"             = true\n    \"DSQL\"                   = true\n    \"DynamoDB\"               = true\n    \"EBS\"                    = true\n    \"EC2\"                    = true\n    \"EFS\"                    = true\n    \"FSx\"                    = true\n    \"Neptune\"                = true\n    \"Redshift\"               = true\n    \"Redshift Serverless\"    = false\n    \"RDS\"                    = false\n    \"S3\"                     = false\n    \"SAP HANA on Amazon EC2\" = false\n    \"Storage Gateway\"        = false\n    \"VirtualMachine\"         = false\n  }\n\n  resource_type_management_preference = {\n    \"CloudFormation\" = true\n    \"DSQL\"           = true\n    \"DynamoDB\"       = false\n    \"EFS\"            = false\n  }\n}"
            }
        ],
        fields: [
            { name: 'resource_type_opt_in_preference', label: 'Opt-in Prefs', type: 'json', required: true, defaultValue: '{}', description: 'A map of service names to their opt-in preferences for the Region. See [AWS Documentation on which services support backup](https://docs.aws.amazon.com/aws-backup/latest/devguide/backup-feature-availability.html).' }
        ]
    },
    // Batch
    'aws-batch-compute-environment': {
        type: 'aws-batch-compute-environment',
        label: 'Compute Env',
        category: 'Batch',
        service: 'Batch',
        icon: 'aws-batch',
        color: '#f97316',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/batch_compute_environment',
        examples: [
            {
                "name": "EC2 Type",
                "code_block": "data \"aws_iam_policy_document\" \"ec2_assume_role\" {\n  statement {\n    effect = \"Allow\"\n\n    principals {\n      type        = \"Service\"\n      identifiers = [\"ec2.amazonaws.com\"]\n    }\n\n    actions = [\"sts:AssumeRole\"]\n  }\n}\n\nresource \"aws_iam_role\" \"ecs_instance_role\" {\n  name               = \"ecs_instance_role\"\n  assume_role_policy = data.aws_iam_policy_document.ec2_assume_role.json\n}\n\nresource \"aws_iam_role_policy_attachment\" \"ecs_instance_role\" {\n  role       = aws_iam_role.ecs_instance_role.name\n  policy_arn = \"arn:aws:iam::aws:policy/service-role/AmazonEC2ContainerServiceforEC2Role\"\n}\n\nresource \"aws_iam_instance_profile\" \"ecs_instance_role\" {\n  name = \"ecs_instance_role\"\n  role = aws_iam_role.ecs_instance_role.name\n}\n\ndata \"aws_iam_policy_document\" \"batch_assume_role\" {\n  statement {\n    effect = \"Allow\"\n\n    principals {\n      type        = \"Service\"\n      identifiers = [\"batch.amazonaws.com\"]\n    }\n\n    actions = [\"sts:AssumeRole\"]\n  }\n}\n\nresource \"aws_iam_role\" \"aws_batch_service_role\" {\n  name               = \"aws_batch_service_role\"\n  assume_role_policy = data.aws_iam_policy_document.batch_assume_role.json\n}\n\nresource \"aws_iam_role_policy_attachment\" \"aws_batch_service_role\" {\n  role       = aws_iam_role.aws_batch_service_role.name\n  policy_arn = \"arn:aws:iam::aws:policy/service-role/AWSBatchServiceRole\"\n}\n\nresource \"aws_security_group\" \"sample\" {\n  name = \"aws_batch_compute_environment_security_group\"\n\n  egress {\n    from_port   = 0\n    to_port     = 0\n    protocol    = \"-1\"\n    cidr_blocks = [\"0.0.0.0/0\"]\n  }\n}\n\nresource \"aws_vpc\" \"sample\" {\n  cidr_block = \"10.1.0.0/16\"\n}\n\nresource \"aws_subnet\" \"sample\" {\n  vpc_id     = aws_vpc.sample.id\n  cidr_block = \"10.1.1.0/24\"\n}\n\nresource \"aws_placement_group\" \"sample\" {\n  name     = \"sample\"\n  strategy = \"cluster\"\n}\n\nresource \"aws_batch_compute_environment\" \"sample\" {\n  name = \"sample\"\n\n  compute_resources {\n    instance_role = aws_iam_instance_profile.ecs_instance_role.arn\n\n    instance_type = [\n      \"c4.large\",\n    ]\n\n    max_vcpus = 16\n    min_vcpus = 0\n\n    placement_group = aws_placement_group.sample.name\n\n    security_group_ids = [\n      aws_security_group.sample.id,\n    ]\n\n    subnets = [\n      aws_subnet.sample.id,\n    ]\n\n    type = \"EC2\"\n  }\n\n  service_role = aws_iam_role.aws_batch_service_role.arn\n  type         = \"MANAGED\"\n  depends_on   = [aws_iam_role_policy_attachment.aws_batch_service_role]\n}"
            },
            {
                "name": "Fargate Type",
                "code_block": "resource \"aws_batch_compute_environment\" \"sample\" {\n  name = \"sample\"\n\n  compute_resources {\n    max_vcpus = 16\n\n    security_group_ids = [\n      aws_security_group.sample.id\n    ]\n\n    subnets = [\n      aws_subnet.sample.id\n    ]\n\n    type = \"FARGATE\"\n  }\n\n  service_role = aws_iam_role.aws_batch_service_role.arn\n  type         = \"MANAGED\"\n  depends_on   = [aws_iam_role_policy_attachment.aws_batch_service_role]\n}"
            },
            {
                "name": "Setting Update Policy",
                "code_block": "resource \"aws_batch_compute_environment\" \"sample\" {\n  name = \"sample\"\n\n  compute_resources {\n    allocation_strategy = \"BEST_FIT_PROGRESSIVE\"\n    instance_role       = aws_iam_instance_profile.ecs_instance.arn\n    instance_type       = [\"optimal\"]\n    max_vcpus           = 4\n    min_vcpus           = 0\n    security_group_ids = [\n      aws_security_group.sample.id\n    ]\n    subnets = [\n      aws_subnet.sample.id\n    ]\n    type = \"EC2\"\n  }\n\n  update_policy {\n    job_execution_timeout_minutes = 30\n    terminate_jobs_on_update      = false\n  }\n\n  type = \"MANAGED\"\n}"
            }
        ],
        fields: [
            { name: 'compute_environment_name', label: 'Name', type: 'string', required: true },
            { name: 'type', label: 'Type', type: 'select', required: true, options: ['MANAGED', 'UNMANAGED'], defaultValue: 'MANAGED', description: 'The type of the compute environment. Valid items are `MANAGED` or `UNMANAGED`.' },
            { name: 'service_role', label: 'Service Role', type: 'string', required: true, description: 'The full Amazon Resource Name (ARN) of the IAM role that allows AWS Batch to make calls to other AWS services on your behalf.' }
        ]
    },
    'aws-batch-job-queue': {
        type: 'aws-batch-job-queue',
        label: 'Job Queue',
        category: 'Batch',
        service: 'Batch',
        icon: 'aws-batch',
        color: '#f97316',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/batch_job_queue',
        examples: [
            {
                "name": "Basic Job Queue",
                "code_block": "resource \"aws_batch_job_queue\" \"test_queue\" {\n  name     = \"tf-test-batch-job-queue\"\n  state    = \"ENABLED\"\n  priority = 1\n\n  compute_environment_order {\n    order               = 1\n    compute_environment = aws_batch_compute_environment.test_environment_1.arn\n  }\n\n  compute_environment_order {\n    order               = 2\n    compute_environment = aws_batch_compute_environment.test_environment_2.arn\n  }\n}"
            },
            {
                "name": "Job Queue with a fair share scheduling policy",
                "code_block": "resource \"aws_batch_scheduling_policy\" \"example\" {\n  name = \"example\"\n\n  fair_share_policy {\n    compute_reservation = 1\n    share_decay_seconds = 3600\n\n    share_distribution {\n      share_identifier = \"A1*\"\n      weight_factor    = 0.1\n    }\n  }\n}\n\nresource \"aws_batch_job_queue\" \"example\" {\n  name = \"tf-test-batch-job-queue\"\n\n  scheduling_policy_arn = aws_batch_scheduling_policy.example.arn\n  state                 = \"ENABLED\"\n  priority              = 1\n\n  compute_environment_order {\n    order               = 1\n    compute_environment = aws_batch_compute_environment.test_environment_1.arn\n  }\n\n  compute_environment_order {\n    order               = 2\n    compute_environment = aws_batch_compute_environment.test_environment_2.arn\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Specifies the name of the job queue.' },
            { name: 'state', label: 'State', type: 'select', required: true, options: ['ENABLED', 'DISABLED'], defaultValue: 'ENABLED', description: 'The state of the job queue. Must be one of: `ENABLED` or `DISABLED`' },
            { name: 'priority', label: 'Priority', type: 'number', required: true, defaultValue: 1, description: 'The priority of the job queue. Job queues with a higher priority are evaluated first when associated with the same compute environment.' },
            { name: 'compute_environments', label: 'Compute Envs', type: 'json', required: true, defaultValue: '[]' }
        ]
    },
    'aws-batch-job-definition': {
        type: 'aws-batch-job-definition',
        label: 'Job Definition',
        category: 'Batch',
        service: 'Batch',
        icon: 'aws-batch',
        color: '#f97316',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/batch_job_definition',
        examples: [
            {
                "name": "Job definition of type container",
                "code_block": "resource \"aws_batch_job_definition\" \"test\" {\n  name = \"tf_test_batch_job_definition\"\n  type = \"container\"\n  container_properties = jsonencode({\n    command = [\"ls\", \"-la\"],\n    image   = \"busybox\"\n\n    resourceRequirements = [\n      {\n        type  = \"VCPU\"\n        value = \"0.25\"\n      },\n      {\n        type  = \"MEMORY\"\n        value = \"512\"\n      }\n    ]\n\n    volumes = [\n      {\n        host = {\n          sourcePath = \"/tmp\"\n        }\n        name = \"tmp\"\n      }\n    ]\n\n    environment = [\n      {\n        name  = \"VARNAME\"\n        value = \"VARVAL\"\n      }\n    ]\n\n    mountPoints = [\n      {\n        sourceVolume  = \"tmp\"\n        containerPath = \"/tmp\"\n        readOnly      = false\n      }\n    ]\n\n    ulimits = [\n      {\n        hardLimit = 1024\n        name      = \"nofile\"\n        softLimit = 1024\n      }\n    ]\n  })\n}"
            },
            {
                "name": "Job definition of type multinode",
                "code_block": "resource \"aws_batch_job_definition\" \"test\" {\n  name = \"tf_test_batch_job_definition_multinode\"\n  type = \"multinode\"\n\n  node_properties = jsonencode({\n    mainNode = 0\n    nodeRangeProperties = [\n      {\n        container = {\n          command = [\"ls\", \"-la\"]\n          image   = \"busybox\"\n          memory  = 128\n          vcpus   = 1\n        }\n        targetNodes = \"0:\"\n      },\n      {\n        container = {\n          command = [\"echo\", \"test\"]\n          image   = \"busybox\"\n          memory  = 128\n          vcpus   = 1\n        }\n        targetNodes = \"1:\"\n      }\n    ]\n    numNodes = 2\n  })\n}"
            },
            {
                "name": "Job Definition of type EKS",
                "code_block": "resource \"aws_batch_job_definition\" \"test\" {\n  name = \" tf_test_batch_job_definition_eks\"\n  type = \"container\"\n  eks_properties {\n    pod_properties {\n      host_network = true\n      containers {\n        image = \"public.ecr.aws/amazonlinux/amazonlinux:1\"\n        command = [\n          \"sleep\",\n          \"60\"\n        ]\n        resources {\n          limits = {\n            cpu    = \"1\"\n            memory = \"1024Mi\"\n          }\n        }\n      }\n      metadata {\n        labels = {\n          environment = \"test\"\n        }\n      }\n    }\n  }\n}"
            },
            {
                "name": "Fargate Platform Capability",
                "code_block": "resource \"aws_iam_role\" \"ecs_task_execution_role\" {\n  name               = \"tf_test_batch_exec_role\"\n  assume_role_policy = data.aws_iam_policy_document.assume_role_policy.json\n}\n\ndata \"aws_iam_policy_document\" \"assume_role_policy\" {\n  statement {\n    actions = [\"sts:AssumeRole\"]\n\n    principals {\n      type        = \"Service\"\n      identifiers = [\"ecs-tasks.amazonaws.com\"]\n    }\n  }\n}\n\nresource \"aws_iam_role_policy_attachment\" \"ecs_task_execution_role_policy\" {\n  role       = aws_iam_role.ecs_task_execution_role.name\n  policy_arn = \"arn:aws:iam::aws:policy/service-role/AmazonECSTaskExecutionRolePolicy\"\n}\n\nresource \"aws_batch_job_definition\" \"test\" {\n  name = \"tf_test_batch_job_definition\"\n  type = \"container\"\n\n  platform_capabilities = [\n    \"FARGATE\",\n  ]\n\n  container_properties = jsonencode({\n    command    = [\"echo\", \"test\"]\n    image      = \"busybox\"\n    jobRoleArn = \"arn:aws:iam::123456789012:role/AWSBatchS3ReadOnly\"\n\n    fargatePlatformConfiguration = {\n      platformVersion = \"LATEST\"\n    }\n\n    resourceRequirements = [\n      {\n        type  = \"VCPU\"\n        value = \"0.25\"\n      },\n      {\n        type  = \"MEMORY\"\n        value = \"512\"\n      }\n    ]\n\n    executionRoleArn = aws_iam_role.ecs_task_execution_role.arn\n  })\n}"
            },
            {
                "name": "Job definition of type container using `ecs_properties`",
                "code_block": "resource \"aws_batch_job_definition\" \"test\" {\n  name = \"tf_test_batch_job_definition\"\n  type = \"container\"\n\n  platform_capabilities = [\"FARGATE\"]\n\n  ecs_properties = jsonencode({\n    taskProperties = [\n      {\n        executionRoleArn = aws_iam_role.ecs_task_execution_role.arn\n        containers = [\n          {\n            image   = \"public.ecr.aws/amazonlinux/amazonlinux:1\"\n            command = [\"sleep\", \"60\"]\n            dependsOn = [\n              {\n                containerName = \"container_b\"\n                condition     = \"COMPLETE\"\n              }\n            ]\n            secrets = [\n              {\n                name      = \"TEST\"\n                valueFrom = \"DUMMY\"\n              }\n            ]\n            environment = [\n              {\n                name  = \"test\"\n                value = \"Environment Variable\"\n              }\n            ]\n            essential = true\n            logConfiguration = {\n              logDriver = \"awslogs\"\n              options = {\n                \"awslogs-group\"         = \"tf_test_batch_job\"\n                \"awslogs-region\"        = \"us-west-2\"\n                \"awslogs-stream-prefix\" = \"ecs\"\n              }\n            }\n            name                   = \"container_a\"\n            privileged             = false\n            readonlyRootFilesystem = false\n            resourceRequirements = [\n              {\n                value = \"1.0\"\n                type  = \"VCPU\"\n              },\n              {\n                value = \"2048\"\n                type  = \"MEMORY\"\n              }\n            ]\n          },\n          {\n            image     = \"public.ecr.aws/amazonlinux/amazonlinux:1\"\n            command   = [\"sleep\", \"360\"]\n            name      = \"container_b\"\n            essential = false\n            resourceRequirements = [\n              {\n                value = \"1.0\"\n                type  = \"VCPU\"\n              },\n              {\n                value = \"2048\"\n                type  = \"MEMORY\"\n              }\n            ]\n          }\n        ]\n      }\n    ]\n  })\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the job definition.' },
            { name: 'type', label: 'Type', type: 'select', required: true, options: ['container', 'multinode'], defaultValue: 'container', description: 'Type of job definition. Must be `container` or `multinode`.' },
            { name: 'container_properties', label: 'Container Props', type: 'json', required: false, description: 'Valid [container properties](http://docs.aws.amazon.com/batch/latest/APIReference/API_RegisterJobDefinition.html) provided as a single valid JSON document. This parameter is only valid if the `type` parameter is `container`.' }
        ]
    },
    'aws-batch-scheduling-policy': {
        type: 'aws-batch-scheduling-policy',
        label: 'Scheduling Policy',
        category: 'Batch',
        service: 'Batch',
        icon: 'aws-batch',
        color: '#f97316',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/batch_scheduling_policy',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_batch_scheduling_policy\" \"example\" {\n  name = \"example\"\n\n  fair_share_policy {\n    compute_reservation = 1\n    share_decay_seconds = 3600\n\n    share_distribution {\n      share_identifier = \"A1*\"\n      weight_factor    = 0.1\n    }\n\n    share_distribution {\n      share_identifier = \"A2\"\n      weight_factor    = 0.2\n    }\n  }\n\n  tags = {\n    \"Name\" = \"Example Batch Scheduling Policy\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Specifies the name of the scheduling policy.' },
            { name: 'fair_share_policy_compute_reservation', label: 'Compute Reservation', type: 'number', required: false }
        ]
    },
    // Bedrock
    'aws-bedrock-custom-model': {
        type: 'aws-bedrock-custom-model',
        label: 'Custom Model',
        category: 'Bedrock',
        service: 'Bedrock',
        icon: 'aws-bedrock',
        color: '#10b981',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/bedrock_custom_model',
        examples: [
            {
                "name": "Example 1",
                "code_block": "data \"aws_bedrock_foundation_model\" \"example\" {\n  model_id = \"amazon.titan-text-express-v1\"\n}\n\nresource \"aws_bedrock_custom_model\" \"example\" {\n  custom_model_name     = \"example-model\"\n  job_name              = \"example-job-1\"\n  base_model_identifier = data.aws_bedrock_foundation_model.example.model_arn\n  role_arn              = aws_iam_role.example.arn\n\n  hyperparameters = {\n    \"epochCount\"              = \"1\"\n    \"batchSize\"               = \"1\"\n    \"learningRate\"            = \"0.005\"\n    \"learningRateWarmupSteps\" = \"0\"\n  }\n\n  output_data_config {\n    s3_uri = \"s3://${aws_s3_bucket.output.id}/data/\"\n  }\n\n  training_data_config {\n    s3_uri = \"s3://${aws_s3_bucket.training.id}/data/train.jsonl\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'custom_model_name', label: 'Name', type: 'string', required: true, description: 'Name for the custom model.' },
            { name: 'base_model_identifier', label: 'Base Model', type: 'string', required: true, description: 'The Amazon Resource Name (ARN) of the base model.' },
            { name: 'role_arn', label: 'Role ARN', type: 'string', required: true, description: 'The Amazon Resource Name (ARN) of an IAM role that Bedrock can assume to perform tasks on your behalf.' }
        ]
    },
    'aws-bedrock-guardrail': {
        type: 'aws-bedrock-guardrail',
        label: 'Guardrail',
        category: 'Bedrock',
        service: 'Bedrock',
        icon: 'aws-bedrock',
        color: '#10b981',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/bedrock_guardrail',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_bedrock_guardrail\" \"example\" {\n  name                      = \"example\"\n  blocked_input_messaging   = \"example\"\n  blocked_outputs_messaging = \"example\"\n  description               = \"example\"\n\n  content_policy_config {\n    filters_config {\n      input_strength  = \"MEDIUM\"\n      output_strength = \"MEDIUM\"\n      type            = \"HATE\"\n    }\n    tier_config {\n      tier_name = \"STANDARD\"\n    }\n  }\n\n  sensitive_information_policy_config {\n    pii_entities_config {\n      action         = \"BLOCK\"\n      input_action   = \"BLOCK\"\n      output_action  = \"ANONYMIZE\"\n      input_enabled  = true\n      output_enabled = true\n      type           = \"NAME\"\n    }\n\n    regexes_config {\n      action         = \"BLOCK\"\n      input_action   = \"BLOCK\"\n      output_action  = \"BLOCK\"\n      input_enabled  = true\n      output_enabled = false\n      description    = \"example regex\"\n      name           = \"regex_example\"\n      pattern        = \"^\\\\d{3}-\\\\d{2}-\\\\d{4}$\"\n    }\n  }\n\n  topic_policy_config {\n    topics_config {\n      name       = \"investment_topic\"\n      examples   = [\"Where should I invest my money ?\"]\n      type       = \"DENY\"\n      definition = \"Investment advice refers to inquiries, guidance, or recommendations regarding the management or allocation of funds or assets with the goal of generating returns .\"\n    }\n    tier_config {\n      tier_name = \"CLASSIC\"\n    }\n  }\n\n  word_policy_config {\n    managed_word_lists_config {\n      type = \"PROFANITY\"\n    }\n    words_config {\n      text = \"HATE\"\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the guardrail.' },
            { name: 'blocked_input_messaging', label: 'Blocked Msg', type: 'string', required: true, description: 'Message to return when the guardrail blocks a prompt.' }
        ]
    },
    'aws-bedrock-inference-profile': {
        type: 'aws-bedrock-inference-profile',
        label: 'Inference Profile',
        category: 'Bedrock',
        service: 'Bedrock',
        icon: 'aws-bedrock',
        color: '#10b981',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/bedrock_inference_profile',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "data \"aws_caller_identity\" \"current\" {}\n\nresource \"aws_bedrock_inference_profile\" \"example\" {\n  name        = \"Claude Sonnet for Project 123\"\n  description = \"Profile with tag for cost allocation tracking\"\n\n  model_source {\n    copy_from = \"arn:aws:bedrock:us-west-2::foundation-model/anthropic.claude-3-5-sonnet-20241022-v2:0\"\n\n    # Include account ID to use inference profiles\n    # copy_from = \"arn:aws:bedrock:eu-central-1:${data.aws_caller_identity.current.account_id}:inference-profile/eu.anthropic.claude-3-5-sonnet-20240620-v1:0\"\n  }\n\n  tags = {\n    ProjectID = \"123\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The name of the inference profile.' },
            { name: 'model_source_copy_from', label: 'Copy From', type: 'string', required: false }
        ]
    },
    'aws-bedrock-provisioned-model-throughput': {
        type: 'aws-bedrock-provisioned-model-throughput',
        label: 'Provisioned Throughput',
        category: 'Bedrock',
        service: 'Bedrock',
        icon: 'aws-bedrock',
        color: '#10b981',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/bedrock_provisioned_model_throughput',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_bedrock_provisioned_model_throughput\" \"example\" {\n  provisioned_model_name = \"example-model\"\n  model_arn              = \"arn:aws:bedrock:us-east-1::foundation-model/anthropic.claude-v2\"\n  commitment_duration    = \"SixMonths\"\n  model_units            = 1\n}"
            }
        ],
        fields: [
            { name: 'provisioned_model_name', label: 'Name', type: 'string', required: true, description: 'Unique name for this Provisioned Throughput.' },
            { name: 'model_arn', label: 'Model ARN', type: 'string', required: true, description: 'ARN of the model to associate with this Provisioned Throughput.' },
            { name: 'model_units', label: 'Units', type: 'number', required: true, description: 'Number of model units to allocate. A model unit delivers a specific throughput level for the specified model.' }
        ]
    },
    'aws-bedrockagent-agent': {
        type: 'aws-bedrockagent-agent',
        label: 'Bedrock Agent',
        category: 'Bedrockagent',
        service: 'Bedrockagent',
        icon: 'aws-bedrock',
        color: '#10b981',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/bedrockagent_agent',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "data \"aws_caller_identity\" \"current\" {}\n\ndata \"aws_partition\" \"current\" {}\n\ndata \"aws_region\" \"current\" {}\n\ndata \"aws_iam_policy_document\" \"example_agent_trust\" {\n  statement {\n    actions = [\"sts:AssumeRole\"]\n    principals {\n      identifiers = [\"bedrock.amazonaws.com\"]\n      type        = \"Service\"\n    }\n    condition {\n      test     = \"StringEquals\"\n      values   = [data.aws_caller_identity.current.account_id]\n      variable = \"aws:SourceAccount\"\n    }\n    condition {\n      test     = \"ArnLike\"\n      values   = [\"arn:${data.aws_partition.current.partition}:bedrock:${data.aws_region.current.region}:${data.aws_caller_identity.current.account_id}:agent/*\"]\n      variable = \"AWS:SourceArn\"\n    }\n  }\n}\n\ndata \"aws_iam_policy_document\" \"example_agent_permissions\" {\n  statement {\n    actions = [\"bedrock:InvokeModel\"]\n    resources = [\n      \"arn:${data.aws_partition.current.partition}:bedrock:${data.aws_region.current.region}::foundation-model/anthropic.claude-v2\",\n    ]\n  }\n}\n\nresource \"aws_iam_role\" \"example\" {\n  assume_role_policy = data.aws_iam_policy_document.example_agent_trust.json\n  name_prefix        = \"AmazonBedrockExecutionRoleForAgents_\"\n}\n\nresource \"aws_iam_role_policy\" \"example\" {\n  policy = data.aws_iam_policy_document.example_agent_permissions.json\n  role   = aws_iam_role.example.id\n}\n\nresource \"aws_bedrockagent_agent\" \"example\" {\n  agent_name                  = \"my-agent-name\"\n  agent_resource_role_arn     = aws_iam_role.example.arn\n  idle_session_ttl_in_seconds = 500\n  instruction                 = \"You are a friendly assistant who helps answer questions.\"\n  foundation_model            = \"anthropic.claude-v2\"\n}"
            }
        ],
        fields: [
            { name: 'agent_name', label: 'Name', type: 'string', required: true, description: 'Name of the agent.' },
            { name: 'agent_resource_role_arn', label: 'Role ARN', type: 'string', required: true, description: 'ARN of the IAM role with permissions to invoke API operations on the agent.' },
            { name: 'foundation_model', label: 'Model', type: 'string', required: true, description: 'Foundation model used for orchestration by the agent.' }
        ]
    },
    'aws-bedrockagent-knowledge-base': {
        type: 'aws-bedrockagent-knowledge-base',
        label: 'Knowledge Base',
        category: 'Bedrockagent',
        service: 'Bedrockagent',
        icon: 'aws-bedrock',
        color: '#10b981',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/bedrockagent_knowledge_base',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_bedrockagent_knowledge_base\" \"example\" {\n  name     = \"example\"\n  role_arn = aws_iam_role.example.arn\n  knowledge_base_configuration {\n    vector_knowledge_base_configuration {\n      embedding_model_arn = \"arn:aws:bedrock:us-west-2::foundation-model/amazon.titan-embed-text-v2:0\"\n    }\n    type = \"VECTOR\"\n  }\n  storage_configuration {\n    type = \"OPENSEARCH_SERVERLESS\"\n    opensearch_serverless_configuration {\n      collection_arn    = \"arn:aws:aoss:us-west-2:123456789012:collection/142bezjddq707i5stcrf\"\n      vector_index_name = \"bedrock-knowledge-base-default-index\"\n      field_mapping {\n        vector_field   = \"bedrock-knowledge-base-default-vector\"\n        text_field     = \"AMAZON_BEDROCK_TEXT_CHUNK\"\n        metadata_field = \"AMAZON_BEDROCK_METADATA\"\n      }\n    }\n  }\n}"
            },
            {
                "name": "Kendra Knowledge Base",
                "code_block": "resource \"aws_bedrockagent_knowledge_base\" \"kendra_example\" {\n  name     = \"example-kendra-kb\"\n  role_arn = aws_iam_role.example.arn\n\n  knowledge_base_configuration {\n    type = \"KENDRA\"\n    kendra_knowledge_base_configuration {\n      kendra_index_arn = \"arn:aws:kendra:us-east-1:123456789012:index/example-index-id\"\n    }\n  }\n}"
            },
            {
                "name": "Structured Data Store",
                "code_block": "resource \"aws_bedrockagent_knowledge_base\" \"example\" {\n  name     = \"example-kb\"\n  role_arn = aws_iam_role.example.arn\n\n  knowledge_base_configuration {\n    type = \"SQL\"\n\n    sql_knowledge_base_configuration {\n      type = \"REDSHIFT\"\n\n      redshift_configuration {\n        query_engine_configuration {\n          type = \"PROVISIONED\"\n\n          provisioned_configuration {\n            cluster_identifier = aws_redshift_cluster.example.cluster_identifier\n\n            auth_configuration {\n              type          = \"USERNAME\"\n              database_user = aws_redshift_cluster.example.master_username\n            }\n          }\n        }\n\n        storage_configuration {\n          type = \"REDSHIFT\"\n\n          redshift_configuration {\n            database_name = aws_redshift_cluster.example.database_name\n          }\n        }\n      }\n    }\n  }\n}"
            },
            {
                "name": "OpenSearch Managed Cluster Configuration",
                "code_block": "resource \"aws_bedrockagent_knowledge_base\" \"example\" {\n  name     = \"example\"\n  role_arn = aws_iam_role.example.arn\n\n  knowledge_base_configuration {\n    vector_knowledge_base_configuration {\n      embedding_model_arn = \"arn:aws:bedrock:us-west-2::foundation-model/amazon.titan-embed-text-v2:0\"\n    }\n    type = \"VECTOR\"\n  }\n\n  storage_configuration {\n    type = \"OPENSEARCH_MANAGED_CLUSTER\"\n    opensearch_managed_cluster_configuration {\n      domain_arn        = \"arn:aws:es:us-west-2:123456789012:domain/example-domain\"\n      domain_endpoint   = \"https://search-example-domain.us-west-2.es.amazonaws.com\"\n      vector_index_name = \"example_index\"\n\n      field_mapping {\n        metadata_field = \"metadata\"\n        text_field     = \"chunks\"\n        vector_field   = \"embedding\"\n      }\n    }\n  }\n}"
            },
            {
                "name": "With Supplemental Data Storage Configuration",
                "code_block": "resource \"aws_bedrockagent_knowledge_base\" \"example\" {\n  name     = \"example\"\n  role_arn = aws_iam_role.example.arn\n  knowledge_base_configuration {\n    vector_knowledge_base_configuration {\n      embedding_model_arn = \"arn:aws:bedrock:us-west-2::foundation-model/amazon.titan-embed-text-v2:0\"\n\n      embedding_model_configuration {\n        bedrock_embedding_model_configuration {\n          dimensions          = 1024\n          embedding_data_type = \"FLOAT32\"\n        }\n      }\n\n      supplemental_data_storage_configuration {\n        storage_location {\n          type = \"S3\"\n\n          s3_location {\n            uri = \"s3://my-bucket/chunk-processor/\"\n          }\n        }\n      }\n    }\n    type = \"VECTOR\"\n  }\n\n  storage_configuration {\n    type = \"OPENSEARCH_SERVERLESS\"\n    opensearch_serverless_configuration {\n      collection_arn    = \"arn:aws:aoss:us-west-2:123456789012:collection/142bezjddq707i5stcrf\"\n      vector_index_name = \"bedrock-knowledge-base-default-index\"\n      field_mapping {\n        vector_field   = \"bedrock-knowledge-base-default-vector\"\n        text_field     = \"AMAZON_BEDROCK_TEXT_CHUNK\"\n        metadata_field = \"AMAZON_BEDROCK_METADATA\"\n      }\n    }\n  }\n}"
            },
            {
                "name": "S3 Vectors Configuration",
                "code_block": "resource \"aws_s3vectors_vector_bucket\" \"example\" {\n  vector_bucket_name = \"example-bucket\"\n}\n\nresource \"aws_s3vectors_index\" \"example\" {\n  index_name         = \"example-index\"\n  vector_bucket_name = aws_s3vectors_vector_bucket.example.vector_bucket_name\n\n  data_type       = \"float32\"\n  dimension       = 256\n  distance_metric = \"euclidean\"\n}\n\nresource \"aws_bedrockagent_knowledge_base\" \"example\" {\n  name     = \"example-s3vectors-kb\"\n  role_arn = aws_iam_role.example.arn\n\n  knowledge_base_configuration {\n    vector_knowledge_base_configuration {\n      embedding_model_arn = \"arn:aws:bedrock:us-west-2::foundation-model/amazon.titan-embed-text-v2:0\"\n      embedding_model_configuration {\n        bedrock_embedding_model_configuration {\n          dimensions          = 256\n          embedding_data_type = \"FLOAT32\"\n        }\n      }\n    }\n    type = \"VECTOR\"\n  }\n\n  storage_configuration {\n    type = \"S3_VECTORS\"\n    s3_vectors_configuration {\n      index_arn = aws_s3vectors_index.example.index_arn\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the knowledge base.' },
            { name: 'role_arn', label: 'Role ARN', type: 'string', required: true, description: 'ARN of the IAM role with permissions to invoke API operations on the knowledge base.' },
            { name: 'knowledge_base_configuration_type', label: 'Type', type: 'select', required: true, options: ['VECTOR'], defaultValue: 'VECTOR' }
        ]
    },
    'aws-bedrockagent-data-source': {
        type: 'aws-bedrockagent-data-source',
        label: 'Data Source',
        category: 'Bedrockagent',
        service: 'Bedrockagent',
        icon: 'aws-bedrock',
        color: '#10b981',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/bedrockagent_data_source',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_bedrockagent_data_source\" \"example\" {\n  knowledge_base_id = \"EMDPPAYPZI\"\n  name              = \"example\"\n  data_source_configuration {\n    type = \"S3\"\n    s3_configuration {\n      bucket_arn = \"arn:aws:s3:::example-bucket\"\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true },
            { name: 'knowledge_base_id', label: 'KB ID', type: 'string', required: true, description: 'Unique identifier of the knowledge base to which the data source belongs.' }
        ]
    },
    'aws-bedrockagent-agent-action-group': {
        type: 'aws-bedrockagent-agent-action-group',
        label: 'Action Group',
        category: 'Bedrockagent',
        service: 'Bedrockagent',
        icon: 'aws-bedrock',
        color: '#10b981',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/bedrockagent_agent_action_group',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_bedrockagent_agent_action_group\" \"example\" {\n  action_group_name          = \"example\"\n  agent_id                   = \"GGRRAED6JP\"\n  agent_version              = \"DRAFT\"\n  skip_resource_in_use_check = true\n  action_group_executor {\n    lambda = \"arn:aws:lambda:us-west-2:123456789012:function:example-function\"\n  }\n  api_schema {\n    payload = file(\"path/to/schema.yaml\")\n  }\n}"
            },
            {
                "name": "API Schema in S3 Bucket",
                "code_block": "resource \"aws_bedrockagent_agent_action_group\" \"example\" {\n  action_group_name          = \"example\"\n  agent_id                   = \"GGRRAED6JP\"\n  agent_version              = \"DRAFT\"\n  skip_resource_in_use_check = true\n  action_group_executor {\n    lambda = \"arn:aws:lambda:us-west-2:123456789012:function:example-function\"\n  }\n  api_schema {\n    s3 {\n      s3_bucket_name = \"example-bucket\"\n      s3_object_key  = \"path/to/schema.json\"\n    }\n  }\n}"
            },
            {
                "name": "Function Schema (Simplified Schema)",
                "code_block": "resource \"aws_bedrockagent_agent_action_group\" \"example\" {\n  action_group_name          = \"example\"\n  agent_id                   = \"GGRRAED6JP\"\n  agent_version              = \"DRAFT\"\n  skip_resource_in_use_check = true\n  action_group_executor {\n    lambda = \"arn:aws:lambda:us-west-2:123456789012:function:example-function\"\n  }\n  function_schema {\n    member_functions {\n      functions {\n        name        = \"example-function\"\n        description = \"Example function\"\n        parameters {\n          map_block_key = \"param1\"\n          type          = \"string\"\n          description   = \"The first parameter\"\n          required      = true\n        }\n        parameters {\n          map_block_key = \"param2\"\n          type          = \"integer\"\n          description   = \"The second parameter\"\n          required      = false\n        }\n      }\n    }\n  }\n}"
            },
            {
                "name": "Return of Control",
                "code_block": "resource \"aws_bedrockagent_agent_action_group\" \"example\" {\n  action_group_name          = \"example\"\n  agent_id                   = \"GGRRAED6JP\"\n  agent_version              = \"DRAFT\"\n  skip_resource_in_use_check = true\n  action_group_executor {\n    custom_control = \"RETURN_CONTROL\"\n  }\n  api_schema {\n    payload = file(\"path/to/schema.yaml\")\n  }\n}"
            }
        ],
        fields: [
            { name: 'action_group_name', label: 'Name', type: 'string', required: true, description: 'Name of the action group.' },
            { name: 'agent_id', label: 'Agent ID', type: 'string', required: true, description: 'The unique identifier of the agent for which to create the action group.' },
            { name: 'agent_version', label: 'Version', type: 'string', required: true, defaultValue: 'DRAFT', description: 'Version of the agent for which to create the action group. Valid values: `DRAFT`.' }
        ]
    },
    'aws-bedrockagent-agent-alias': {
        type: 'aws-bedrockagent-agent-alias',
        label: 'Agent Alias',
        category: 'Bedrockagent',
        service: 'Bedrockagent',
        icon: 'aws-bedrock',
        color: '#10b981',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/bedrockagent_agent_alias',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "data \"aws_caller_identity\" \"current\" {}\n\ndata \"aws_partition\" \"current\" {}\n\ndata \"aws_region\" \"current\" {}\n\ndata \"aws_iam_policy_document\" \"example_agent_trust\" {\n  statement {\n    actions = [\"sts:AssumeRole\"]\n    principals {\n      identifiers = [\"bedrock.amazonaws.com\"]\n      type        = \"Service\"\n    }\n    condition {\n      test     = \"StringEquals\"\n      values   = [data.aws_caller_identity.current.account_id]\n      variable = \"aws:SourceAccount\"\n    }\n    condition {\n      test     = \"ArnLike\"\n      values   = [\"arn:${data.aws_partition.current.partition}:bedrock:${data.aws_region.current.region}:${data.aws_caller_identity.current.account_id}:agent/*\"]\n      variable = \"AWS:SourceArn\"\n    }\n  }\n}\n\ndata \"aws_iam_policy_document\" \"example_agent_permissions\" {\n  statement {\n    actions = [\"bedrock:InvokeModel\"]\n    resources = [\n      \"arn:${data.aws_partition.current.partition}:bedrock:${data.aws_region.current.region}::foundation-model/anthropic.claude-v2\",\n    ]\n  }\n}\n\nresource \"aws_iam_role\" \"example\" {\n  assume_role_policy = data.aws_iam_policy_document.example_agent_trust.json\n  name_prefix        = \"AmazonBedrockExecutionRoleForAgents_\"\n}\n\nresource \"aws_iam_role_policy\" \"example\" {\n  policy = data.aws_iam_policy_document.example_agent_permissions.json\n  role   = aws_iam_role.example.id\n}\n\nresource \"aws_bedrockagent_agent\" \"example\" {\n  agent_name              = \"my-agent-name\"\n  agent_resource_role_arn = aws_iam_role.example.arn\n  idle_ttl                = 500\n  foundation_model        = \"anthropic.claude-v2\"\n}\n\nresource \"aws_bedrockagent_agent_alias\" \"example\" {\n  agent_alias_name = \"my-agent-alias\"\n  agent_id         = aws_bedrockagent_agent.example.agent_id\n  description      = \"Test Alias\"\n}"
            }
        ],
        fields: [
            { name: 'agent_alias_name', label: 'Name', type: 'string', required: true, description: 'Name of the alias.' },
            { name: 'agent_id', label: 'Agent ID', type: 'string', required: true }
        ]
    },
    // Billing
    'aws-billing-view': {
        type: 'aws-billing-view',
        label: 'Billing View',
        category: 'Billing',
        service: 'Billing',
        icon: 'aws-cost-explorer',
        color: '#10b981',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/billing_view',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_billing_view\" \"example\" {\n  name         = \"example\"\n  description  = \"example description\"\n  source_views = [\"arn:aws:billing::123456789012:billingview/example\"]\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the custom billing view to be created.' },
            { name: 'description', label: 'Description', type: 'string', required: false, description: 'Description of the custom billing view.' }
        ]
    },
    // Cost Explorer
    'aws-ce-anomaly-monitor': {
        type: 'aws-ce-anomaly-monitor',
        label: 'Anomaly Monitor',
        category: 'Ce',
        service: 'Ce',
        icon: 'aws-cost-explorer',
        color: '#10b981',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/ce_anomaly_monitor',
        examples: [
            {
                "name": "Dimensional Example",
                "code_block": "resource \"aws_ce_anomaly_monitor\" \"service_monitor\" {\n  name              = \"AWSServiceMonitor\"\n  monitor_type      = \"DIMENSIONAL\"\n  monitor_dimension = \"SERVICE\"\n}"
            },
            {
                "name": "Custom Example",
                "code_block": "resource \"aws_ce_anomaly_monitor\" \"test\" {\n  name         = \"AWSCustomAnomalyMonitor\"\n  monitor_type = \"CUSTOM\"\n\n  monitor_specification = jsonencode({\n    And            = null\n    CostCategories = null\n    Dimensions     = null\n    Not            = null\n    Or             = null\n\n    Tags = {\n      Key          = \"CostCenter\"\n      MatchOptions = null\n      Values = [\n        \"10000\"\n      ]\n    }\n  })\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The name of the monitor.' },
            { name: 'monitor_type', label: 'Type', type: 'select', required: true, options: ['DIMENSIONAL', 'CUSTOM'], defaultValue: 'DIMENSIONAL', description: 'The possible type values. Valid values: `DIMENSIONAL` | `CUSTOM`.' },
            { name: 'monitor_dimension', label: 'Dimension', type: 'select', required: false, options: ['SERVICE'], defaultValue: 'SERVICE' }
        ]
    },
    'aws-ce-anomaly-subscription': {
        type: 'aws-ce-anomaly-subscription',
        label: 'Anomaly Sub',
        category: 'Ce',
        service: 'Ce',
        icon: 'aws-cost-explorer',
        color: '#10b981',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/ce_anomaly_subscription',
        examples: [
            {
                "name": "Basic Example",
                "code_block": "resource \"aws_ce_anomaly_monitor\" \"test\" {\n  name              = \"AWSServiceMonitor\"\n  monitor_type      = \"DIMENSIONAL\"\n  monitor_dimension = \"SERVICE\"\n}\n\nresource \"aws_ce_anomaly_subscription\" \"test\" {\n  name      = \"DAILYSUBSCRIPTION\"\n  frequency = \"DAILY\"\n\n  monitor_arn_list = [\n    aws_ce_anomaly_monitor.test.arn\n  ]\n\n  subscriber {\n    type    = \"EMAIL\"\n    address = \"abc@example.com\"\n  }\n\n  threshold_expression {\n    dimension {\n      key           = \"ANOMALY_TOTAL_IMPACT_ABSOLUTE\"\n      match_options = [\"GREATER_THAN_OR_EQUAL\"]\n      values        = [\"100\"]\n    }\n  }\n}"
            },
            {
                "name": "Threshold Expression Example",
                "code_block": "resource \"aws_ce_anomaly_subscription\" \"test\" {\n  name      = \"AWSServiceMonitor\"\n  frequency = \"DAILY\"\n\n  monitor_arn_list = [\n    aws_ce_anomaly_monitor.test.arn\n  ]\n\n  subscriber {\n    type    = \"EMAIL\"\n    address = \"abc@example.com\"\n  }\n\n  threshold_expression {\n    dimension {\n      key           = \"ANOMALY_TOTAL_IMPACT_PERCENTAGE\"\n      match_options = [\"GREATER_THAN_OR_EQUAL\"]\n      values        = [\"100\"]\n    }\n  }\n}"
            },
            {
                "name": "Threshold Expression Example",
                "code_block": "resource \"aws_ce_anomaly_subscription\" \"test\" {\n  name      = \"AWSServiceMonitor\"\n  frequency = \"DAILY\"\n\n  monitor_arn_list = [\n    aws_ce_anomaly_monitor.test.arn\n  ]\n\n  subscriber {\n    type    = \"EMAIL\"\n    address = \"abc@example.com\"\n  }\n\n  threshold_expression {\n    and {\n      dimension {\n        key           = \"ANOMALY_TOTAL_IMPACT_ABSOLUTE\"\n        match_options = [\"GREATER_THAN_OR_EQUAL\"]\n        values        = [\"100\"]\n      }\n    }\n    and {\n      dimension {\n        key           = \"ANOMALY_TOTAL_IMPACT_PERCENTAGE\"\n        match_options = [\"GREATER_THAN_OR_EQUAL\"]\n        values        = [\"50\"]\n      }\n    }\n  }\n}"
            },
            {
                "name": "SNS Example",
                "code_block": "resource \"aws_sns_topic\" \"cost_anomaly_updates\" {\n  name = \"CostAnomalyUpdates\"\n}\n\ndata \"aws_iam_policy_document\" \"sns_topic_policy\" {\n  policy_id = \"__default_policy_ID\"\n\n  statement {\n    sid = \"AWSAnomalyDetectionSNSPublishingPermissions\"\n\n    actions = [\n      \"SNS:Publish\"\n    ]\n\n    effect = \"Allow\"\n\n    principals {\n      type        = \"Service\"\n      identifiers = [\"costalerts.amazonaws.com\"]\n    }\n\n    resources = [\n      aws_sns_topic.cost_anomaly_updates.arn\n    ]\n  }\n\n  statement {\n    sid = \"__default_statement_ID\"\n\n    actions = [\n      \"SNS:Subscribe\",\n      \"SNS:SetTopicAttributes\",\n      \"SNS:RemovePermission\",\n      \"SNS:Receive\",\n      \"SNS:Publish\",\n      \"SNS:ListSubscriptionsByTopic\",\n      \"SNS:GetTopicAttributes\",\n      \"SNS:DeleteTopic\",\n      \"SNS:AddPermission\"\n    ]\n\n    condition {\n      test     = \"StringEquals\"\n      variable = \"AWS:SourceOwner\"\n\n      values = [\n        var.account_id\n      ]\n    }\n\n    effect = \"Allow\"\n\n    principals {\n      type        = \"AWS\"\n      identifiers = [\"*\"]\n    }\n\n    resources = [\n      aws_sns_topic.cost_anomaly_updates.arn\n    ]\n  }\n}\n\nresource \"aws_sns_topic_policy\" \"default\" {\n  arn = aws_sns_topic.cost_anomaly_updates.arn\n\n  policy = data.aws_iam_policy_document.sns_topic_policy.json\n}\n\nresource \"aws_ce_anomaly_monitor\" \"anomaly_monitor\" {\n  name              = \"AWSServiceMonitor\"\n  monitor_type      = \"DIMENSIONAL\"\n  monitor_dimension = \"SERVICE\"\n}\n\nresource \"aws_ce_anomaly_subscription\" \"realtime_subscription\" {\n  name      = \"RealtimeAnomalySubscription\"\n  frequency = \"IMMEDIATE\"\n\n  monitor_arn_list = [\n    aws_ce_anomaly_monitor.anomaly_monitor.arn\n  ]\n\n  subscriber {\n    type    = \"SNS\"\n    address = aws_sns_topic.cost_anomaly_updates.arn\n  }\n\n  depends_on = [\n    aws_sns_topic_policy.default\n  ]\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The name for the subscription.' },
            { name: 'monitor_arn_list', label: 'Monitors', type: 'json', required: true, defaultValue: '[]', description: 'A list of cost anomaly monitors.' },
            { name: 'subscriber', label: 'Subscribers', type: 'json', required: true, defaultValue: '[]', description: 'A subscriber configuration. Multiple subscribers can be defined.' },
            { name: 'frequency', label: 'Frequency', type: 'select', required: true, options: ['DAILY', 'IMMEDIATE', 'WEEKLY'], defaultValue: 'DAILY', description: 'The frequency that anomaly reports are sent. Valid Values: `DAILY` | `IMMEDIATE` | `WEEKLY`.' }
        ]
    },
    'aws-ce-cost-category': {
        type: 'aws-ce-cost-category',
        label: 'Cost Category',
        category: 'Ce',
        service: 'Ce',
        icon: 'aws-cost-explorer',
        color: '#10b981',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/ce_cost_category',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_ce_cost_category\" \"test\" {\n  name         = \"NAME\"\n  rule_version = \"CostCategoryExpression.v1\"\n  rule {\n    value = \"production\"\n    rule {\n      dimension {\n        key           = \"LINKED_ACCOUNT_NAME\"\n        values        = [\"-prod\"]\n        match_options = [\"ENDS_WITH\"]\n      }\n    }\n  }\n  rule {\n    value = \"staging\"\n    rule {\n      dimension {\n        key           = \"LINKED_ACCOUNT_NAME\"\n        values        = [\"-stg\"]\n        match_options = [\"ENDS_WITH\"]\n      }\n    }\n  }\n  rule {\n    value = \"testing\"\n    rule {\n      dimension {\n        key           = \"LINKED_ACCOUNT_NAME\"\n        values        = [\"-dev\"]\n        match_options = [\"ENDS_WITH\"]\n      }\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Unique name for the Cost Category.' },
            { name: 'rule_version', label: 'Version', type: 'string', required: true, defaultValue: 'CostCategoryExpression.v1', description: 'Rule schema version in this particular Cost Category.' },
            { name: 'rule', label: 'Rules', type: 'json', required: true, defaultValue: '[]', description: 'Configuration block for the Cost Category rules used to categorize costs. See below.' }
        ]
    },
    'aws-ce-cost-allocation-tag': {
        type: 'aws-ce-cost-allocation-tag',
        label: 'Cost Tag',
        category: 'Ce',
        service: 'Ce',
        icon: 'aws-cost-explorer',
        color: '#10b981',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/ce_cost_allocation_tag',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_ce_cost_allocation_tag\" \"example\" {\n  tag_key = \"example\"\n  status  = \"Active\"\n}"
            }
        ],
        fields: [
            { name: 'tag_key', label: 'Tag Key', type: 'string', required: true, description: 'The key for the cost allocation tag.' },
            { name: 'status', label: 'Status', type: 'select', required: true, options: ['Active', 'Inactive'], defaultValue: 'Active', description: 'The status of a cost allocation tag. Valid values are `Active` and `Inactive`.' }
        ]
    },
    // Chatbot
    'aws-chatbot-slack-channel-configuration': {
        type: 'aws-chatbot-slack-channel-configuration',
        label: 'Slack Channel',
        category: 'Chatbot',
        service: 'Chatbot',
        icon: 'aws-chatbot',
        color: '#f97316',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/chatbot_slack_channel_configuration',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_chatbot_slack_channel_configuration\" \"test\" {\n  configuration_name = \"min-slaka-kanal\"\n  iam_role_arn       = aws_iam_role.test.arn\n  slack_channel_id   = \"C07EZ1ABC23\"\n  slack_team_id      = \"T07EA123LEP\"\n\n  tags = {\n    Name = \"min-slaka-kanal\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'configuration_name', label: 'Config Name', type: 'string', required: true, description: 'Name of the Slack channel configuration.' },
            { name: 'iam_role_arn', label: 'Role ARN', type: 'string', required: true, description: 'User-defined role that AWS Chatbot assumes. This is not the service-linked role.' },
            { name: 'slack_channel_id', label: 'Channel ID', type: 'string', required: true, description: 'ID of the Slack channel. For example, `C07EZ1ABC23`.' },
            { name: 'slack_team_id', label: 'Team ID', type: 'string', required: true, description: 'ID of the Slack workspace authorized with AWS Chatbot. For example, `T07EA123LEP`.' }
        ]
    },
    'aws-chatbot-teams-channel-configuration': {
        type: 'aws-chatbot-teams-channel-configuration',
        label: 'Teams Channel',
        category: 'Chatbot',
        service: 'Chatbot',
        icon: 'aws-chatbot',
        color: '#f97316',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/chatbot_teams_channel_configuration',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_chatbot_teams_channel_configuration\" \"test\" {\n  channel_id         = \"C07EZ1ABC23\"\n  configuration_name = \"mitt-lags-kanal\"\n  iam_role_arn       = aws_iam_role.test.arn\n  team_id            = \"74361522-da01-538d-aa2e-ac7918c6bb92\"\n  tenant_id          = \"1234\"\n\n  tags = {\n    Name = \"mitt-lags-kanal\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'configuration_name', label: 'Config Name', type: 'string', required: true, description: 'Name of the Microsoft Teams channel configuration.' },
            { name: 'iam_role_arn', label: 'Role ARN', type: 'string', required: true, description: 'ARN of the IAM role that defines the permissions for AWS Chatbot. This is a user-defined role that AWS Chatbot will assume. This is not the service-linked role.' },
            { name: 'channel_id', label: 'Channel ID', type: 'string', required: true, description: 'ID of the Microsoft Teams channel.' },
            { name: 'team_id', label: 'Team ID', type: 'string', required: true, description: 'ID of the Microsoft Team authorized with AWS Chatbot. To get the team ID, you must perform the initial authorization flow with Microsoft Teams in the AWS Chatbot console. Then you can copy and paste the team ID from the console.' },
            { name: 'tenant_id', label: 'Tenant ID', type: 'string', required: true, description: 'ID of the Microsoft Teams tenant.' }
        ]
    },
    // Chime & SDK
    'aws-chime-voice-connector': {
        type: 'aws-chime-voice-connector',
        label: 'Voice Connector',
        category: 'Chime',
        service: 'Chime',
        icon: 'aws-chime',
        color: '#2563eb',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/chime_voice_connector',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_chime_voice_connector\" \"test\" {\n  name               = \"connector-test-1\"\n  require_encryption = true\n  aws_region         = \"us-east-1\"\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The name of the Amazon Chime Voice Connector.' },
            { name: 'require_encryption', label: 'Encryption', type: 'boolean', required: true, defaultValue: true, description: 'When enabled, requires encryption for the Amazon Chime Voice Connector.' }
        ]
    },
    'aws-chime-voice-connector-group': {
        type: 'aws-chime-voice-connector-group',
        label: 'Connector Group',
        category: 'Chime',
        service: 'Chime',
        icon: 'aws-chime',
        color: '#2563eb',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/chime_voice_connector_group',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_chime_voice_connector\" \"vc1\" {\n  name               = \"connector-test-1\"\n  require_encryption = true\n  aws_region         = \"us-east-1\"\n}\n\nresource \"aws_chime_voice_connector\" \"vc2\" {\n  name               = \"connector-test-2\"\n  require_encryption = true\n  aws_region         = \"us-west-2\"\n}\n\nresource \"aws_chime_voice_connector_group\" \"group\" {\n  name = \"test-group\"\n\n  connector {\n    voice_connector_id = aws_chime_voice_connector.vc1.id\n    priority           = 1\n  }\n\n  connector {\n    voice_connector_id = aws_chime_voice_connector.vc2.id\n    priority           = 3\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The name of the Amazon Chime Voice Connector group.' },
            { name: 'connector', label: 'Connectors', type: 'json', required: false, defaultValue: '[]', description: 'The Amazon Chime Voice Connectors to route inbound calls to.' }
        ]
    },
    'aws-chime-voice-connector-logging': {
        type: 'aws-chime-voice-connector-logging',
        label: 'Connector Logging',
        category: 'Chime',
        service: 'Chime',
        icon: 'aws-chime',
        color: '#2563eb',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/chime_voice_connector_logging',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_chime_voice_connector\" \"default\" {\n  name               = \"vc-name-test\"\n  require_encryption = true\n}\n\nresource \"aws_chime_voice_connector_logging\" \"default\" {\n  enable_sip_logs          = true\n  enable_media_metric_logs = true\n  voice_connector_id       = aws_chime_voice_connector.default.id\n}"
            }
        ],
        fields: [
            { name: 'voice_connector_id', label: 'Connector ID', type: 'string', required: true, description: 'The Amazon Chime Voice Connector ID.' },
            { name: 'enable_sip_logs', label: 'SIP Logs', type: 'boolean', required: false, defaultValue: true, description: 'When true, enables SIP message logs for sending to Amazon CloudWatch Logs.' }
        ]
    },
    'aws-chime-voice-connector-origination': {
        type: 'aws-chime-voice-connector-origination',
        label: 'Origination',
        category: 'Chime',
        service: 'Chime',
        icon: 'aws-chime',
        color: '#2563eb',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/chime_voice_connector_origination',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_chime_voice_connector\" \"default\" {\n  name               = \"test\"\n  require_encryption = true\n}\n\nresource \"aws_chime_voice_connector_origination\" \"default\" {\n  disabled           = false\n  voice_connector_id = aws_chime_voice_connector.default.id\n\n  route {\n    host     = \"127.0.0.1\"\n    port     = 8081\n    protocol = \"TCP\"\n    priority = 1\n    weight   = 1\n  }\n\n  route {\n    host     = \"127.0.0.2\"\n    port     = 8082\n    protocol = \"TCP\"\n    priority = 2\n    weight   = 10\n  }\n}"
            }
        ],
        fields: [
            { name: 'voice_connector_id', label: 'Connector ID', type: 'string', required: true, description: 'The Amazon Chime Voice Connector ID.' },
            { name: 'route', label: 'Routes', type: 'json', required: true, defaultValue: '[]', description: 'Set of call distribution properties defined for your SIP hosts. See [route](#route) below for more details. Minimum of 1. Maximum of 20.' }
        ]
    },
    'aws-chime-voice-connector-termination': {
        type: 'aws-chime-voice-connector-termination',
        label: 'Termination',
        category: 'Chime',
        service: 'Chime',
        icon: 'aws-chime',
        color: '#2563eb',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/chime_voice_connector_termination',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_chime_voice_connector\" \"default\" {\n  name               = \"vc-name-test\"\n  require_encryption = true\n}\n\nresource \"aws_chime_voice_connector_termination\" \"default\" {\n  disabled           = false\n  cps_limit          = 1\n  cidr_allow_list    = [\"50.35.78.96/31\"]\n  calling_regions    = [\"US\", \"CA\"]\n  voice_connector_id = aws_chime_voice_connector.default.id\n}"
            }
        ],
        fields: [
            { name: 'voice_connector_id', label: 'Connector ID', type: 'string', required: true, description: 'The Amazon Chime Voice Connector ID.' },
            { name: 'calling_regions', label: 'Regions', type: 'json', required: true, defaultValue: '["US"]', description: 'The countries to which calls are allowed, in ISO 3166-1 alpha-2 format.' },
            { name: 'cidr_allow_list', label: 'CIDR Allow', type: 'json', required: true, defaultValue: '[]', description: 'The IP addresses allowed to make calls, in CIDR format.' }
        ]
    },
    'aws-chimesdkmediapipelines-media-insights-pipeline-configuration': {
        type: 'aws-chimesdkmediapipelines-media-insights-pipeline-configuration',
        label: 'Media Pipeline',
        category: 'Chimesdkmediapipelines',
        service: 'Chimesdkmediapipelines',
        icon: 'aws-chime',
        color: '#2563eb',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/chimesdkmediapipelines_media_insights_pipeline_configuration',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_chimesdkmediapipelines_media_insights_pipeline_configuration\" \"my_configuration\" {\n  name                     = \"MyBasicConfiguration\"\n  resource_access_role_arn = aws_iam_role.call_analytics_role.arn\n  elements {\n    type = \"AmazonTranscribeCallAnalyticsProcessor\"\n    amazon_transcribe_call_analytics_processor_configuration {\n      language_code = \"en-US\"\n    }\n  }\n\n  elements {\n    type = \"KinesisDataStreamSink\"\n    kinesis_data_stream_sink_configuration {\n      insights_target = aws_kinesis_stream.example.arn\n    }\n  }\n\n  tags = {\n    Key1 = \"Value1\"\n    Key2 = \"Value2\"\n  }\n}\n\nresource \"aws_kinesis_stream\" \"example\" {\n  name        = \"example\"\n  shard_count = 2\n}\n\ndata \"aws_iam_policy_document\" \"media_pipelines_assume_role\" {\n  statement {\n    effect = \"Allow\"\n\n    principals {\n      type        = \"Service\"\n      identifiers = [\"mediapipelines.chime.amazonaws.com\"]\n    }\n\n    actions = [\"sts:AssumeRole\"]\n  }\n}\n\nresource \"aws_iam_role\" \"call_analytics_role\" {\n  name               = \"CallAnalyticsRole\"\n  assume_role_policy = data.aws_iam_policy_document.media_pipelines_assume_role.json\n}"
            },
            {
                "name": "Transcribe Call Analytics processor usage",
                "code_block": "resource \"aws_chimesdkmediapipelines_media_insights_pipeline_configuration\" \"my_configuration\" {\n  name                     = \"MyCallAnalyticsConfiguration\"\n  resource_access_role_arn = aws_iam_role.example.arn\n  elements {\n    type = \"AmazonTranscribeCallAnalyticsProcessor\"\n    amazon_transcribe_call_analytics_processor_configuration {\n      call_analytics_stream_categories = [\n        \"category_1\",\n        \"category_2\"\n      ]\n      content_redaction_type               = \"PII\"\n      enable_partial_results_stabilization = true\n      filter_partial_results               = true\n      language_code                        = \"en-US\"\n      language_model_name                  = \"MyLanguageModel\"\n      partial_results_stability            = \"high\"\n      pii_entity_types                     = \"ADDRESS,BANK_ACCOUNT_NUMBER\"\n      post_call_analytics_settings {\n        content_redaction_output     = \"redacted\"\n        data_access_role_arn         = aws_iam_role.post_call_role.arn\n        output_encryption_kms_key_id = \"MyKmsKeyId\"\n        output_location              = \"s3://MyBucket\"\n      }\n      vocabulary_filter_method = \"mask\"\n      vocabulary_filter_name   = \"MyVocabularyFilter\"\n      vocabulary_name          = \"MyVocabulary\"\n    }\n  }\n\n  elements {\n    type = \"KinesisDataStreamSink\"\n    kinesis_data_stream_sink_configuration {\n      insights_target = aws_kinesis_stream.example.arn\n    }\n  }\n}\n\ndata \"aws_iam_policy_document\" \"transcribe_assume_role\" {\n  statement {\n    effect = \"Allow\"\n\n    principals {\n      type        = \"Service\"\n      identifiers = [\"transcribe.amazonaws.com\"]\n    }\n\n    actions = [\"sts:AssumeRole\"]\n  }\n}\n\nresource \"aws_iam_role\" \"post_call_role\" {\n  name               = \"PostCallAccessRole\"\n  assume_role_policy = data.aws_iam_policy_document.transcribe_assume_role.json\n}"
            },
            {
                "name": "Real time alerts usage",
                "code_block": "resource \"aws_chimesdkmediapipelines_media_insights_pipeline_configuration\" \"my_configuration\" {\n  name                     = \"MyRealTimeAlertConfiguration\"\n  resource_access_role_arn = aws_iam_role.call_analytics_role.arn\n  elements {\n    type = \"AmazonTranscribeCallAnalyticsProcessor\"\n    amazon_transcribe_call_analytics_processor_configuration {\n      language_code = \"en-US\"\n    }\n  }\n\n  elements {\n    type = \"KinesisDataStreamSink\"\n    kinesis_data_stream_sink_configuration {\n      insights_target = aws_kinesis_stream.example.arn\n    }\n  }\n\n  real_time_alert_configuration {\n    disabled = false\n\n    rules {\n      type = \"IssueDetection\"\n      issue_detection_configuration {\n        rule_name = \"MyIssueDetectionRule\"\n      }\n    }\n\n    rules {\n      type = \"KeywordMatch\"\n      keyword_match_configuration {\n        keywords  = [\"keyword1\", \"keyword2\"]\n        negate    = false\n        rule_name = \"MyKeywordMatchRule\"\n      }\n    }\n\n    rules {\n      type = \"Sentiment\"\n      sentiment_configuration {\n        rule_name      = \"MySentimentRule\"\n        sentiment_type = \"NEGATIVE\"\n        time_period    = 60\n      }\n    }\n  }\n}"
            },
            {
                "name": "Transcribe processor usage",
                "code_block": "resource \"aws_chimesdkmediapipelines_media_insights_pipeline_configuration\" \"my_configuration\" {\n  name                     = \"MyTranscribeConfiguration\"\n  resource_access_role_arn = aws_iam_role.example.arn\n  elements {\n    type = \"AmazonTranscribeProcessor\"\n    amazon_transcribe_processor_configuration {\n      content_identification_type          = \"PII\"\n      enable_partial_results_stabilization = true\n      filter_partial_results               = true\n      language_code                        = \"en-US\"\n      language_model_name                  = \"MyLanguageModel\"\n      partial_results_stability            = \"high\"\n      pii_entity_types                     = \"ADDRESS,BANK_ACCOUNT_NUMBER\"\n      show_speaker_label                   = true\n      vocabulary_filter_method             = \"mask\"\n      vocabulary_filter_name               = \"MyVocabularyFilter\"\n      vocabulary_name                      = \"MyVocabulary\"\n    }\n  }\n\n  elements {\n    type = \"KinesisDataStreamSink\"\n    kinesis_data_stream_sink_configuration {\n      insights_target = aws_kinesis_stream.example.arn\n    }\n  }\n}"
            },
            {
                "name": "Voice analytics processor usage",
                "code_block": "resource \"aws_chimesdkmediapipelines_media_insights_pipeline_configuration\" \"my_configuration\" {\n  name                     = \"MyVoiceAnalyticsConfiguration\"\n  resource_access_role_arn = aws_iam_role.example.arn\n  elements {\n    type = \"VoiceAnalyticsProcessor\"\n    voice_analytics_processor_configuration {\n      speaker_search_status      = \"Enabled\"\n      voice_tone_analysis_status = \"Enabled\"\n    }\n  }\n\n  elements {\n    type = \"LambdaFunctionSink\"\n    lambda_function_sink_configuration {\n      insights_target = \"arn:aws:lambda:us-west-2:1111111111:function:MyFunction\"\n    }\n  }\n\n  elements {\n    type = \"SnsTopicSink\"\n    sns_topic_sink_configuration {\n      insights_target = \"arn:aws:sns:us-west-2:1111111111:topic/MyTopic\"\n    }\n  }\n\n  elements {\n    type = \"SqsQueueSink\"\n    sqs_queue_sink_configuration {\n      insights_target = \"arn:aws:sqs:us-west-2:1111111111:queue/MyQueue\"\n    }\n  }\n\n  elements {\n    type = \"KinesisDataStreamSink\"\n    kinesis_data_stream_sink_configuration {\n      insights_target = aws_kinesis_stream.test.arn\n    }\n  }\n}"
            },
            {
                "name": "S3 Recording sink usage",
                "code_block": "resource \"aws_chimesdkmediapipelines_media_insights_pipeline_configuration\" \"my_configuration\" {\n  name                     = \"MyS3RecordingConfiguration\"\n  resource_access_role_arn = aws_iam_role.example.arn\n  elements {\n    type = \"S3RecordingSink\"\n    s3_recording_sink_configuration {\n      destination = \"arn:aws:s3:::MyBucket\"\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Configuration name.' },
            { name: 'resource_access_role_arn', label: 'Role ARN', type: 'string', required: true, description: 'ARN of IAM Role used by service to invoke processors and sinks specified by configuration elements.' },
            { name: 'elements', label: 'Elements', type: 'json', required: true, defaultValue: '[]', description: 'Collection of processors and sinks to transform media and deliver data.' }
        ]
    },
    'aws-chimesdkvoice-sip-media-application': {
        type: 'aws-chimesdkvoice-sip-media-application',
        label: 'SIP Media App',
        category: 'Chimesdkvoice',
        service: 'Chimesdkvoice',
        icon: 'aws-chime',
        color: '#2563eb',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/chimesdkvoice_sip_media_application',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_chimesdkvoice_sip_media_application\" \"example\" {\n  aws_region = \"us-east-1\"\n  name       = \"example-sip-media-application\"\n  endpoints {\n    lambda_arn = aws_lambda_function.test.arn\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The name of the AWS Chime SDK Voice Sip Media Application.' },
            { name: 'aws_region', label: 'Region', type: 'string', required: true, description: 'The AWS Region in which the AWS Chime SDK Voice Sip Media Application is created.' },
            { name: 'endpoints', label: 'Endpoints', type: 'json', required: true, defaultValue: '[]', description: 'List of endpoints (Lambda Amazon Resource Names) specified for the SIP media application. Currently, only one endpoint is supported. See [`endpoints`](#endpoints).' }
        ]
    },
    'aws-chimesdkvoice-sip-rule': {
        type: 'aws-chimesdkvoice-sip-rule',
        label: 'SIP Rule',
        category: 'Chimesdkvoice',
        service: 'Chimesdkvoice',
        icon: 'aws-chime',
        color: '#2563eb',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/chimesdkvoice_sip_rule',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_chimesdkvoice_sip_rule\" \"example\" {\n  name          = \"example-sip-rule\"\n  trigger_type  = \"RequestUriHostname\"\n  trigger_value = aws_chime_voice_connector.example-voice-connector.outbound_host_name\n  target_applications {\n    priority                 = 1\n    sip_media_application_id = aws_chimesdkvoice_sip_media_application.example-sma.id\n    aws_region               = \"us-east-1\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The name of the SIP rule.' },
            { name: 'trigger_type', label: 'Trigger', type: 'select', required: true, options: ['ToPhoneNumber', 'RequestUriHostname'], defaultValue: 'ToPhoneNumber', description: 'The type of trigger assigned to the SIP rule in `trigger_value`. Valid values are `RequestUriHostname` or `ToPhoneNumber`.' },
            { name: 'trigger_value', label: 'Value', type: 'string', required: true, description: 'If `trigger_type` is `RequestUriHostname`, the value can be the outbound host name of an Amazon Chime Voice Connector. If `trigger_type` is `ToPhoneNumber`, the value can be a customer-owned phone number in the E164 format. The Sip Media Application specified in the Sip Rule is triggered if the request URI in an incoming SIP request matches the `RequestUriHostname`, or if the "To" header in the incoming SIP request matches the `ToPhoneNumber` value.' }
        ]
    },
    'aws-chimesdkvoice-voice-profile-domain': {
        type: 'aws-chimesdkvoice-voice-profile-domain',
        label: 'Voice Profile Domain',
        category: 'Chimesdkvoice',
        service: 'Chimesdkvoice',
        icon: 'aws-chime',
        color: '#2563eb',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/chimesdkvoice_voice_profile_domain',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_kms_key\" \"example\" {\n  description             = \"KMS Key for Voice Profile Domain\"\n  deletion_window_in_days = 7\n}\n\nresource \"aws_chimesdkvoice_voice_profile_domain\" \"example\" {\n  name = \"ExampleVoiceProfileDomain\"\n  server_side_encryption_configuration {\n    kms_key_arn = aws_kms_key.example.arn\n  }\n  description = \"My Voice Profile Domain\"\n  tags = {\n    key1 = \"value1\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of Voice Profile Domain.' },
            { name: 'server_side_encryption_configuration', label: 'Encryption', type: 'json', required: true, defaultValue: '{}', description: 'Configuration for server side encryption.' }
        ]
    },
    // Cloud Services
    'aws-cloudcontrolapi-resource': {
        type: 'aws-cloudcontrolapi-resource',
        label: 'Cloud Control Resource',
        category: 'Cloudcontrolapi',
        service: 'Cloudcontrolapi',
        icon: 'aws-cloudformation', // Using CloudFormation icon as proxy
        color: '#f97316',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/cloudcontrolapi_resource',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_cloudcontrolapi_resource\" \"example\" {\n  type_name = \"AWS::ECS::Cluster\"\n\n  desired_state = jsonencode({\n    ClusterName = \"example\"\n    Tags = [\n      {\n        Key   = \"CostCenter\"\n        Value = \"IT\"\n      }\n    ]\n  })\n}"
            }
        ],
        fields: [
            { name: 'type_name', label: 'Type Name', type: 'string', required: true, description: 'CloudFormation resource type name. For example, `AWS::EC2::VPC`.' },
            { name: 'desired_state', label: 'Desired State', type: 'string', required: true, description: 'JSON string matching the CloudFormation resource type schema with desired configuration. Terraform configuration expressions can be converted into JSON using the [`jsonencode()` function](https://www.terraform.io/docs/language/functions/jsonencode.html).' }
        ]
    },
    'aws-clouddirectory-directory': {
        type: 'aws-clouddirectory-directory',
        label: 'Cloud Directory',
        category: 'Security, Identity, & Compliance',
        service: 'Security, Identity, & Compliance',
        icon: 'aws-directory-service', // Using Directory Service icon
        color: '#dc2626',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/clouddirectory_directory',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-cloudhsm-v2-cluster': {
        type: 'aws-cloudhsm-v2-cluster',
        label: 'CloudHSM Cluster',
        category: 'Cloudhsm',
        service: 'Cloudhsm',
        icon: 'aws-cloudhsm',
        color: '#dc2626',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/cloudhsm_v2_cluster',
        examples: [
            {
                "name": "Example 1",
                "code_block": "provider \"aws\" {\n  region = var.aws_region\n}\n\ndata \"aws_availability_zones\" \"available\" {}\n\nresource \"aws_vpc\" \"cloudhsm_v2_vpc\" {\n  cidr_block = \"10.0.0.0/16\"\n\n  tags = {\n    Name = \"example-aws_cloudhsm_v2_cluster\"\n  }\n}\n\nresource \"aws_subnet\" \"cloudhsm_v2_subnets\" {\n  count                   = 2\n  vpc_id                  = aws_vpc.cloudhsm_v2_vpc.id\n  cidr_block              = element(var.subnets, count.index)\n  map_public_ip_on_launch = false\n  availability_zone       = element(data.aws_availability_zones.available.names, count.index)\n\n  tags = {\n    Name = \"example-aws_cloudhsm_v2_cluster\"\n  }\n}\n\nresource \"aws_cloudhsm_v2_cluster\" \"cloudhsm_v2_cluster\" {\n  hsm_type   = \"hsm1.medium\"\n  subnet_ids = aws_subnet.cloudhsm_v2_subnets[*].id\n\n  tags = {\n    Name = \"example-aws_cloudhsm_v2_cluster\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'hsm_type', label: 'HSM Type', type: 'string', required: true, description: 'The type of HSM module in the cluster. Currently, `hsm1.medium` and `hsm2m.medium` are supported.' },
            { name: 'subnet_ids', label: 'Subnets', type: 'json', required: true, defaultValue: '[]', description: 'The IDs of subnets in which cluster will operate.' }
        ]
    },
    'aws-cloudhsm-v2-hsm': {
        type: 'aws-cloudhsm-v2-hsm',
        label: 'CloudHSM HSM',
        category: 'Cloudhsm',
        service: 'Cloudhsm',
        icon: 'aws-cloudhsm',
        color: '#dc2626',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/cloudhsm_v2_hsm',
        examples: [
            {
                "name": "Example 1",
                "code_block": "data \"aws_cloudhsm_v2_cluster\" \"cluster\" {\n  cluster_id = var.cloudhsm_cluster_id\n}\n\nresource \"aws_cloudhsm_v2_hsm\" \"cloudhsm_v2_hsm\" {\n  subnet_id  = data.aws_cloudhsm_v2_cluster.cluster.subnet_ids[0]\n  cluster_id = data.aws_cloudhsm_v2_cluster.cluster.cluster_id\n}"
            }
        ],
        fields: [
            { name: 'cluster_id', label: 'Cluster ID', type: 'string', required: true, description: 'The ID of Cloud HSM v2 cluster to which HSM will be added.' },
            { name: 'availability_zone', label: 'AZ', type: 'string', required: false, description: 'The IDs of AZ in which HSM module will be located. Conflicts with `subnet_id`.' }
        ]
    },
    'aws-cloudsearch-domain': {
        type: 'aws-cloudsearch-domain',
        label: 'CloudSearch Domain',
        category: 'Cloudsearch',
        service: 'Cloudsearch',
        icon: 'aws-cloudsearch',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/cloudsearch_domain',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_cloudsearch_domain\" \"example\" {\n  name = \"example-domain\"\n\n  scaling_parameters {\n    desired_instance_type = \"search.medium\"\n  }\n\n  index_field {\n    name            = \"headline\"\n    type            = \"text\"\n    search          = true\n    return          = true\n    sort            = true\n    highlight       = false\n    analysis_scheme = \"_en_default_\"\n  }\n\n  index_field {\n    name   = \"price\"\n    type   = \"double\"\n    search = true\n    facet  = true\n    return = true\n    sort   = true\n\n    source_fields = \"headline\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The name of the CloudSearch domain.' },
            { name: 'multi_az', label: 'Multi-AZ', type: 'boolean', required: false, defaultValue: false, description: 'Whether or not to maintain extra instances for the domain in a second Availability Zone to ensure high availability.' }
        ]
    },
    // Code & Dev Tools
    'aws-codestarconnections-connection': {
        type: 'aws-codestarconnections-connection',
        label: 'CodeStar Connection',
        category: 'Codestarconnections',
        service: 'Codestarconnections',
        icon: 'aws-codestar',
        color: '#3b82f6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/codestarconnections_connection',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_codestarconnections_connection\" \"example\" {\n  name          = \"example-connection\"\n  provider_type = \"Bitbucket\"\n}\n\nresource \"aws_codepipeline\" \"example\" {\n  name     = \"tf-test-pipeline\"\n  role_arn = aws_iam_role.codepipeline_role.arn\n\n  artifact_store {\n    # ...\n  }\n\n  stage {\n    name = \"Source\"\n    action {\n      name             = \"Source\"\n      category         = \"Source\"\n      owner            = \"AWS\"\n      provider         = \"CodeStarSourceConnection\"\n      version          = \"1\"\n      output_artifacts = [\"source_output\"]\n      configuration = {\n        ConnectionArn    = aws_codestarconnections_connection.example.arn\n        FullRepositoryId = \"my-organization/test\"\n        BranchName       = \"main\"\n      }\n    }\n  }\n\n  stage {\n    name = \"Build\"\n    action {\n      # ...\n    }\n  }\n\n  stage {\n    name = \"Deploy\"\n    action {\n      # ...\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The name of the connection to be created. The name must be unique in the calling AWS account. Changing `name` will create a new resource.' },
            { name: 'provider_type', label: 'Provider', type: 'select', required: true, options: ['Bitbucket', 'GitHub', 'GitHubEnterpriseServer'], defaultValue: 'GitHub', description: 'The name of the external provider where your third-party code repository is configured. Valid values are `Bitbucket`, `GitHub`, `GitHubEnterpriseServer`, `GitLab` or `GitLabSelfManaged`. Changing `provider_type` will create a new resource. Conflicts with `host_arn`' }
        ]
    },
    'aws-codestarconnections-host': {
        type: 'aws-codestarconnections-host',
        label: 'CodeStar Host',
        category: 'Codestarconnections',
        service: 'Codestarconnections',
        icon: 'aws-codestar',
        color: '#3b82f6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/codestarconnections_host',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_codestarconnections_host\" \"example\" {\n  name              = \"example-host\"\n  provider_endpoint = \"https://example.com\"\n  provider_type     = \"GitHubEnterpriseServer\"\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The name of the host to be created. The name must be unique in the calling AWS account.' },
            { name: 'provider_type', label: 'Provider', type: 'string', required: true, defaultValue: 'GitHubEnterpriseServer', description: 'The name of the external provider where your third-party code repository is configured.' },
            { name: 'provider_endpoint', label: 'Endpoint', type: 'string', required: true, description: 'The endpoint of the infrastructure to be represented by the host after it is created.' }
        ]
    },
    'aws-codestarnotifications-notification-rule': {
        type: 'aws-codestarnotifications-notification-rule',
        label: 'Notification Rule',
        category: 'Codestarnotifications',
        service: 'Codestarnotifications',
        icon: 'aws-codestar',
        color: '#3b82f6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/codestarnotifications_notification_rule',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_codecommit_repository\" \"code\" {\n  repository_name = \"example-code-repo\"\n}\n\nresource \"aws_sns_topic\" \"notif\" {\n  name = \"notification\"\n}\n\ndata \"aws_iam_policy_document\" \"notif_access\" {\n  statement {\n    actions = [\"sns:Publish\"]\n\n    principals {\n      type        = \"Service\"\n      identifiers = [\"codestar-notifications.amazonaws.com\"]\n    }\n\n    resources = [aws_sns_topic.notif.arn]\n  }\n}\n\nresource \"aws_sns_topic_policy\" \"default\" {\n  arn    = aws_sns_topic.notif.arn\n  policy = data.aws_iam_policy_document.notif_access.json\n}\n\nresource \"aws_codestarnotifications_notification_rule\" \"commits\" {\n  detail_type    = \"BASIC\"\n  event_type_ids = [\"codecommit-repository-comments-on-commits\"]\n\n  name     = \"example-code-repo-commits\"\n  resource = aws_codecommit_repository.code.arn\n\n  target {\n    address = aws_sns_topic.notif.arn\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The name of notification rule.' },
            { name: 'resource', label: 'Resource', type: 'string', required: true, description: 'The ARN of the resource to associate with the notification rule.' },
            { name: 'detail_type', label: 'Detail Type', type: 'select', required: true, options: ['BASIC', 'FULL'], defaultValue: 'BASIC', description: 'The level of detail to include in the notifications for this resource. Possible values are `BASIC` and `FULL`.' },
            { name: 'event_type_ids', label: 'Event Types', type: 'json', required: true, defaultValue: '[]', description: 'A list of event types associated with this notification rule. For list of allowed events see [here](https://docs.aws.amazon.com/codestar-notifications/latest/userguide/concepts.html#concepts-api).' },
            { name: 'target', label: 'Targets', type: 'json', required: true, defaultValue: '[]', description: 'Configuration blocks containing notification target information. Can be specified multiple times. At least one target must be specified on creation.' }
        ]
    },
    'aws-codeguruprofiler-profiling-group': {
        type: 'aws-codeguruprofiler-profiling-group',
        label: 'Profiling Group',
        category: 'Codeguruprofiler',
        service: 'Codeguruprofiler',
        icon: 'aws-codeguru',
        color: '#3b82f6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/codeguruprofiler_profiling_group',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_codeguruprofiler_profiling_group\" \"example\" {\n  name             = \"example\"\n  compute_platform = \"Default\"\n\n  agent_orchestration_config {\n    profiling_enabled = true\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the profiling group.' },
            { name: 'compute_platform', label: 'Platform', type: 'select', required: false, options: ['Default', 'AWSLambda'], defaultValue: 'Default', description: 'Compute platform of the profiling group.' }
        ]
    },
    'aws-codegurureviewer-repository-association': {
        type: 'aws-codegurureviewer-repository-association',
        label: 'Reviewer Repo',
        category: 'Codegurureviewer',
        service: 'Codegurureviewer',
        icon: 'aws-codeguru',
        color: '#3b82f6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/codegurureviewer_repository_association',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_kms_key\" \"example\" {}\n\nresource \"aws_codecommit_repository\" \"example\" {\n  repository_name = \"example-repo\"\n\n  # ignore tag added by CodeGuru service upon association\n  lifecycle {\n    ignore_changes = [\n      tags[\"codeguru-reviewer\"]\n    ]\n  }\n}\n\nresource \"aws_codegurureviewer_repository_association\" \"example\" {\n  repository {\n    codecommit {\n      name = aws_codecommit_repository.example.repository_name\n    }\n  }\n  kms_key_details {\n    encryption_option = \"CUSTOMER_MANAGED_CMK\"\n    kms_key_id        = aws_kms_key.example.key_id\n  }\n}"
            }
        ],
        fields: [
            { name: 'repository', label: 'Repository', type: 'json', required: true, description: 'An object describing the repository to associate. Valid values: `bitbucket`, `codecommit`, `github_enterprise_server`, or `s3_bucket`. Block is documented below. Note: for repositories that leverage CodeStar connections (ex. `bitbucket`, `github_enterprise_server`) the connection must be in `Available` status prior to creating this resource.' }
        ]
    },
    // Cognito
    'aws-cognito-user-pool': {
        type: 'aws-cognito-user-pool',
        label: 'User Pool',
        category: 'Cognito',
        service: 'Cognito',
        icon: 'aws-cognito',
        color: '#dc2626',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/cognito_user_pool',
        examples: [
            {
                "name": "Basic configuration",
                "code_block": "resource \"aws_cognito_user_pool\" \"pool\" {\n  name = \"mypool\"\n}"
            },
            {
                "name": "Enabling SMS and Software Token Multi-Factor Authentication",
                "code_block": "resource \"aws_cognito_user_pool\" \"example\" {\n  # ... other configuration ...\n\n  mfa_configuration          = \"ON\"\n  sms_authentication_message = \"Your code is {####}\"\n\n  sms_configuration {\n    external_id    = \"example\"\n    sns_caller_arn = aws_iam_role.example.arn\n    sns_region     = \"us-east-1\"\n  }\n\n  software_token_mfa_configuration {\n    enabled = true\n  }\n}"
            },
            {
                "name": "Using Account Recovery Setting",
                "code_block": "resource \"aws_cognito_user_pool\" \"test\" {\n  name = \"mypool\"\n\n  account_recovery_setting {\n    recovery_mechanism {\n      name     = \"verified_email\"\n      priority = 1\n    }\n\n    recovery_mechanism {\n      name     = \"verified_phone_number\"\n      priority = 2\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the user pool.' },
            { name: 'alias_attributes', label: 'Aliases', type: 'multiselect', required: false, defaultValue: '["email"]', options: ['email', 'phone_number', 'preferred_username'], description: 'Attributes supported as an alias for this user pool. Valid values: `phone_number`, `email`, or `preferred_username`. Conflicts with `username_attributes`.' },
            { name: 'auto_verified_attributes', label: 'Auto Verify', type: 'multiselect', required: false, defaultValue: '["email"]', options: ['email', 'phone_number'], description: 'Attributes to be auto-verified. Valid values: `email`, `phone_number`.' }
        ]
    },
    'aws-cognito-user-pool-client': {
        type: 'aws-cognito-user-pool-client',
        label: 'User Pool Client',
        category: 'Cognito',
        service: 'Cognito',
        icon: 'aws-cognito',
        color: '#dc2626',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/cognito_user_pool_client',
        examples: [
            {
                "name": "Create a basic user pool client",
                "code_block": "resource \"aws_cognito_user_pool_client\" \"client\" {\n  name = \"client\"\n\n  user_pool_id = aws_cognito_user_pool.pool.id\n}\n\nresource \"aws_cognito_user_pool\" \"pool\" {\n  name = \"pool\"\n}"
            },
            {
                "name": "Create a user pool client with no SRP authentication",
                "code_block": "resource \"aws_cognito_user_pool_client\" \"client\" {\n  name = \"client\"\n\n  user_pool_id = aws_cognito_user_pool.pool.id\n\n  generate_secret     = true\n  explicit_auth_flows = [\"ADMIN_NO_SRP_AUTH\"]\n}\n\nresource \"aws_cognito_user_pool\" \"pool\" {\n  name = \"pool\"\n}"
            },
            {
                "name": "Create a user pool client with pinpoint analytics",
                "code_block": "resource \"aws_cognito_user_pool_client\" \"test\" {\n  name         = \"pool_client\"\n  user_pool_id = aws_cognito_user_pool.test.id\n\n  analytics_configuration {\n    application_id   = aws_pinpoint_app.test.application_id\n    external_id      = \"some_id\"\n    role_arn         = aws_iam_role.test.arn\n    user_data_shared = true\n  }\n}\n\nresource \"aws_cognito_user_pool\" \"test\" {\n  name = \"pool\"\n}\n\ndata \"aws_caller_identity\" \"current\" {}\n\nresource \"aws_pinpoint_app\" \"test\" {\n  name = \"pinpoint\"\n}\n\ndata \"aws_iam_policy_document\" \"assume_role\" {\n  statement {\n    effect = \"Allow\"\n\n    principals {\n      type        = \"Service\"\n      identifiers = [\"cognito-idp.amazonaws.com\"]\n    }\n\n    actions = [\"sts:AssumeRole\"]\n  }\n}\n\nresource \"aws_iam_role\" \"test\" {\n  name               = \"role\"\n  assume_role_policy = data.aws_iam_policy_document.assume_role.json\n}\n\ndata \"aws_iam_policy_document\" \"test\" {\n  statement {\n    effect = \"Allow\"\n\n    actions = [\n      \"mobiletargeting:UpdateEndpoint\",\n      \"mobiletargeting:PutEvents\",\n    ]\n\n    resources = [\"arn:aws:mobiletargeting:*:${data.aws_caller_identity.current.account_id}:apps/${aws_pinpoint_app.test.application_id}*\"]\n  }\n}\n\nresource \"aws_iam_role_policy\" \"test\" {\n  name   = \"role_policy\"\n  role   = aws_iam_role.test.id\n  policy = data.aws_iam_policy_document.test.json\n}"
            },
            {
                "name": "Create a user pool client with Cognito as the identity provider",
                "code_block": "resource \"aws_cognito_user_pool_client\" \"userpool_client\" {\n  name                                 = \"client\"\n  user_pool_id                         = aws_cognito_user_pool.pool.id\n  callback_urls                        = [\"https://example.com\"]\n  allowed_oauth_flows_user_pool_client = true\n  allowed_oauth_flows                  = [\"code\", \"implicit\"]\n  allowed_oauth_scopes                 = [\"email\", \"openid\"]\n  supported_identity_providers         = [\"COGNITO\"]\n}\n\nresource \"aws_cognito_user_pool\" \"pool\" {\n  name = \"pool\"\n}"
            },
            {
                "name": "Create a user pool client with refresh token rotation",
                "code_block": "resource \"aws_cognito_user_pool_client\" \"userpool_client\" {\n  name                = \"client\"\n  user_pool_id        = aws_cognito_user_pool.pool.id\n  explicit_auth_flows = [\"ADMIN_NO_SRP_AUTH\"]\n  refresh_token_rotation {\n    feature                    = \"ENABLED\"\n    retry_grace_period_seconds = 10\n  }\n}\n\nresource \"aws_cognito_user_pool\" \"pool\" {\n  name = \"pool\"\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the application client.' },
            { name: 'user_pool_id', label: 'User Pool ID', type: 'string', required: true, description: 'User pool the client belongs to.' },
            { name: 'generate_secret', label: 'Gen Secret', type: 'boolean', required: false, defaultValue: false, description: 'Boolean flag indicating whether an application secret should be generated.' }
        ]
    },
    'aws-cognito-user-pool-domain': {
        type: 'aws-cognito-user-pool-domain',
        label: 'User Pool Domain',
        category: 'Cognito',
        service: 'Cognito',
        icon: 'aws-cognito',
        color: '#dc2626',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/cognito_user_pool_domain',
        examples: [
            {
                "name": "Amazon Cognito domain",
                "code_block": "resource \"aws_cognito_user_pool_domain\" \"main\" {\n  domain       = \"example-domain\"\n  user_pool_id = aws_cognito_user_pool.example.id\n}\n\nresource \"aws_cognito_user_pool\" \"example\" {\n  name = \"example-pool\"\n}"
            },
            {
                "name": "Custom Cognito domain",
                "code_block": "resource \"aws_cognito_user_pool_domain\" \"main\" {\n  domain          = \"auth.example.com\"\n  certificate_arn = aws_acm_certificate.cert.arn\n  user_pool_id    = aws_cognito_user_pool.example.id\n}\n\nresource \"aws_cognito_user_pool\" \"example\" {\n  name = \"example-pool\"\n}\n\ndata \"aws_route53_zone\" \"example\" {\n  name = \"example.com\"\n}\n\nresource \"aws_route53_record\" \"auth-cognito-A\" {\n  name    = aws_cognito_user_pool_domain.main.domain\n  type    = \"A\"\n  zone_id = data.aws_route53_zone.example.zone_id\n  alias {\n    evaluate_target_health = false\n\n    name    = aws_cognito_user_pool_domain.main.cloudfront_distribution\n    zone_id = aws_cognito_user_pool_domain.main.cloudfront_distribution_zone_id\n  }\n}"
            }
        ],
        fields: [
            { name: 'domain', label: 'Domain', type: 'string', required: true, description: 'For custom domains, this is the fully-qualified domain name, such as auth.example.com. For Amazon Cognito prefix domains, this is the prefix alone, such as auth.' },
            { name: 'user_pool_id', label: 'User Pool ID', type: 'string', required: true, description: 'The user pool ID.' }
        ]
    },
    'aws-cognito-identity-pool': {
        type: 'aws-cognito-identity-pool',
        label: 'Identity Pool',
        category: 'Cognito',
        service: 'Cognito',
        icon: 'aws-cognito',
        color: '#dc2626',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/cognito_identity_pool',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_iam_saml_provider\" \"default\" {\n  name                   = \"my-saml-provider\"\n  saml_metadata_document = file(\"saml-metadata.xml\")\n}\n\nresource \"aws_cognito_identity_pool\" \"main\" {\n  identity_pool_name               = \"identity pool\"\n  allow_unauthenticated_identities = false\n  allow_classic_flow               = false\n\n  cognito_identity_providers {\n    client_id               = \"6lhlkkfbfb4q5kpp90urffae\"\n    provider_name           = \"cognito-idp.us-east-1.amazonaws.com/us-east-1_Tv0493apJ\"\n    server_side_token_check = false\n  }\n\n  cognito_identity_providers {\n    client_id               = \"7kodkvfqfb4qfkp39eurffae\"\n    provider_name           = \"cognito-idp.us-east-1.amazonaws.com/eu-west-1_Zr231apJu\"\n    server_side_token_check = false\n  }\n\n  supported_login_providers = {\n    \"graph.facebook.com\"  = \"7346241598935552\"\n    \"accounts.google.com\" = \"123456789012.apps.googleusercontent.com\"\n  }\n\n  saml_provider_arns           = [aws_iam_saml_provider.default.arn]\n  openid_connect_provider_arns = [\"arn:aws:iam::123456789012:oidc-provider/id.example.com\"]\n}"
            }
        ],
        fields: [
            { name: 'identity_pool_name', label: 'Name', type: 'string', required: true },
            { name: 'allow_unauthenticated_identities', label: 'Allow Unauth', type: 'boolean', required: true, defaultValue: false }
        ]
    },
    'aws-cognito-identity-pool-roles-attachment': {
        type: 'aws-cognito-identity-pool-roles-attachment',
        label: 'Pool Roles',
        category: 'Cognito',
        service: 'Cognito',
        icon: 'aws-cognito',
        color: '#dc2626',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/cognito_identity_pool_roles_attachment',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_cognito_identity_pool\" \"main\" {\n  identity_pool_name               = \"identity pool\"\n  allow_unauthenticated_identities = false\n\n  supported_login_providers = {\n    \"graph.facebook.com\" = \"7346241598935555\"\n  }\n}\n\ndata \"aws_iam_policy_document\" \"authenticated\" {\n  statement {\n    effect = \"Allow\"\n\n    principals {\n      type        = \"Federated\"\n      identifiers = [\"cognito-identity.amazonaws.com\"]\n    }\n\n    actions = [\"sts:AssumeRoleWithWebIdentity\"]\n\n    condition {\n      test     = \"StringEquals\"\n      variable = \"cognito-identity.amazonaws.com:aud\"\n      values   = [aws_cognito_identity_pool.main.id]\n    }\n\n    condition {\n      test     = \"ForAnyValue:StringLike\"\n      variable = \"cognito-identity.amazonaws.com:amr\"\n      values   = [\"authenticated\"]\n    }\n  }\n}\n\nresource \"aws_iam_role\" \"authenticated\" {\n  name               = \"cognito_authenticated\"\n  assume_role_policy = data.aws_iam_policy_document.authenticated.json\n}\n\ndata \"aws_iam_policy_document\" \"authenticated_role_policy\" {\n  statement {\n    effect = \"Allow\"\n\n    actions = [\n      \"mobileanalytics:PutEvents\",\n      \"cognito-sync:*\",\n      \"cognito-identity:*\",\n    ]\n\n    resources = [\"*\"]\n  }\n}\n\nresource \"aws_iam_role_policy\" \"authenticated\" {\n  name   = \"authenticated_policy\"\n  role   = aws_iam_role.authenticated.id\n  policy = data.aws_iam_policy_document.authenticated_role_policy.json\n}\n\nresource \"aws_cognito_identity_pool_roles_attachment\" \"main\" {\n  identity_pool_id = aws_cognito_identity_pool.main.id\n\n  role_mapping {\n    identity_provider         = \"graph.facebook.com\"\n    ambiguous_role_resolution = \"AuthenticatedRole\"\n    type                      = \"Rules\"\n\n    mapping_rule {\n      claim      = \"isAdmin\"\n      match_type = \"Equals\"\n      role_arn   = aws_iam_role.authenticated.arn\n      value      = \"paid\"\n    }\n  }\n\n  roles = {\n    \"authenticated\" = aws_iam_role.authenticated.arn\n  }\n}"
            }
        ],
        fields: [
            { name: 'identity_pool_id', label: 'Pool ID', type: 'string', required: true },
            { name: 'roles', label: 'Roles', type: 'json', required: true, defaultValue: '{}' }
        ]
    },
    // Connect & Customer Profiles
    'aws-connect-instance': {
        type: 'aws-connect-instance',
        label: 'Connect Instance',
        category: 'Connect',
        service: 'Connect',
        icon: 'aws-connect',
        color: '#db2777',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/connect_instance',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_connect_instance\" \"test\" {\n  identity_management_type = \"CONNECT_MANAGED\"\n  inbound_calls_enabled    = true\n  instance_alias           = \"friendly-name-connect\"\n  outbound_calls_enabled   = true\n\n  tags = {\n    \"hello\" = \"world\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'identity_management_type', label: 'Identity Type', type: 'select', required: true, options: ['CONNECT_MANAGED', 'SAML', 'EXISTING_DIRECTORY'], defaultValue: 'CONNECT_MANAGED', description: 'Specifies the identity management type attached to the instance. Allowed Values are: `SAML`, `CONNECT_MANAGED`, `EXISTING_DIRECTORY`.' },
            { name: 'inbound_calls_enabled', label: 'Inbound Calls', type: 'boolean', required: true, defaultValue: true, description: 'Specifies whether inbound calls are enabled.' },
            { name: 'outbound_calls_enabled', label: 'Outbound Calls', type: 'boolean', required: true, defaultValue: true, description: 'Specifies whether outbound calls are enabled.' }
        ]
    },
    'aws-connect-contact-flow': {
        type: 'aws-connect-contact-flow',
        label: 'Contact Flow',
        category: 'Connect',
        service: 'Connect',
        icon: 'aws-connect',
        color: '#db2777',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/connect_contact_flow',
        examples: [
            {
                "name": "Basic",
                "code_block": "resource \"aws_connect_contact_flow\" \"test\" {\n  instance_id = \"aaaaaaaa-bbbb-cccc-dddd-111111111111\"\n  name        = \"Test\"\n  description = \"Test Contact Flow Description\"\n  type        = \"CONTACT_FLOW\"\n  content = jsonencode({\n    Version     = \"2019-10-30\"\n    StartAction = \"12345678-1234-1234-1234-123456789012\"\n    Actions = [\n      {\n        Identifier = \"12345678-1234-1234-1234-123456789012\"\n        Type       = \"MessageParticipant\"\n\n        Transitions = {\n          NextAction = \"abcdef-abcd-abcd-abcd-abcdefghijkl\"\n          Errors     = []\n          Conditions = []\n        }\n\n        Parameters = {\n          Text = \"Thanks for calling the sample flow!\"\n        }\n      },\n      {\n        Identifier  = \"abcdef-abcd-abcd-abcd-abcdefghijkl\"\n        Type        = \"DisconnectParticipant\"\n        Transitions = {}\n        Parameters  = {}\n      }\n    ]\n  })\n\n  tags = {\n    \"Name\"        = \"Test Contact Flow\"\n    \"Application\" = \"Terraform\"\n    \"Method\"      = \"Create\"\n  }\n}"
            },
            {
                "name": "With External Content",
                "code_block": "resource \"aws_connect_contact_flow\" \"test\" {\n  instance_id  = \"aaaaaaaa-bbbb-cccc-dddd-111111111111\"\n  name         = \"Test\"\n  description  = \"Test Contact Flow Description\"\n  type         = \"CONTACT_FLOW\"\n  filename     = \"contact_flow.json\"\n  content_hash = filebase64sha256(\"contact_flow.json\")\n  tags = {\n    \"Name\"        = \"Test Contact Flow\",\n    \"Application\" = \"Terraform\",\n    \"Method\"      = \"Create\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'instance_id', label: 'Instance ID', type: 'string', required: true, description: 'Specifies the identifier of the hosting Amazon Connect Instance.' },
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Specifies the name of the Contact Flow.' },
            { name: 'type', label: 'Type', type: 'select', required: false, options: ['CONTACT_FLOW', 'CUSTOMER_QUEUE', 'CUSTOMER_HOLD', 'CUSTOMER_WHISPER', 'AGENT_HOLD', 'AGENT_WHISPER', 'OUTBOUND_WHISPER', 'AGENT_TRANSFER', 'QUEUE_TRANSFER'], defaultValue: 'CONTACT_FLOW' },
            { name: 'content', label: 'Content', type: 'string', required: false, description: 'Specifies the content of the Contact Flow, provided as a JSON string, written in Amazon Connect Contact Flow Language. If defined, the `filename` argument cannot be used.' }
        ]
    },
    'aws-customerprofiles-domain': {
        type: 'aws-customerprofiles-domain',
        label: 'Profile Domain',
        category: 'Customerprofiles',
        service: 'Customerprofiles',
        icon: 'aws-connect',
        color: '#db2777',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/customerprofiles_domain',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_customerprofiles_domain\" \"example\" {\n  domain_name = \"example\"\n}"
            },
            {
                "name": "With SQS DLQ and KMS set",
                "code_block": "resource \"aws_sqs_queue\" \"example\" {\n  name = \"example\"\n  policy = jsonencode({\n    Version = \"2012-10-17\"\n    Statement = [\n      {\n        Sid    = \"Customer Profiles SQS policy\"\n        Effect = \"Allow\"\n        Action = [\n          \"sqs:SendMessage\",\n        ],\n        Resource = \"*\"\n        Principal = {\n          Service = \"profile.amazonaws.com\"\n        }\n      },\n    ]\n  })\n}\n\nresource \"aws_kms_key\" \"example\" {\n  description             = \"example\"\n  deletion_window_in_days = 10\n}\n\nresource \"aws_s3_bucket\" \"example\" {\n  bucket        = \"example\"\n  force_destroy = true\n}\n\nresource \"aws_s3_bucket_policy\" \"example\" {\n  bucket = aws_s3_bucket.example.id\n  policy = jsonencode({\n    Version = \"2012-10-17\"\n    Statement = [\n      {\n        Sid    = \"Customer Profiles S3 policy\"\n        Effect = \"Allow\"\n        Action = [\n          \"s3:GetObject\",\n          \"s3:PutObject\",\n          \"s3:ListBucket\",\n        ]\n        Resource = [\n          aws_s3_bucket.example.arn,\n          \"${aws_s3_bucket.example.arn}/*\",\n        ]\n        Principal = {\n          Service = \"profile.amazonaws.com\"\n        }\n      },\n    ]\n  })\n}\n\nresource \"aws_customerprofiles_domain\" \"test\" {\n  domain_name             = example\n  dead_letter_queue_url   = aws_sqs_queue.example.id\n  default_encryption_key  = aws_kms_key.example.arn\n  default_expiration_days = 365\n}"
            }
        ],
        fields: [
            { name: 'domain_name', label: 'Domain Name', type: 'string', required: true },
            { name: 'default_expiration_days', label: 'Expiration', type: 'number', required: true, defaultValue: 365 }
        ]
    },
    // Data & Database Services
    'aws-datasync-agent': {
        type: 'aws-datasync-agent',
        label: 'DataSync Agent',
        category: 'Datasync',
        service: 'Datasync',
        icon: 'aws-datasync',
        color: '#10b981',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/datasync_agent',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_datasync_agent\" \"example\" {\n  ip_address = \"1.2.3.4\"\n  name       = \"example\"\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the DataSync Agent.' },
            { name: 'ip_address', label: 'IP Address', type: 'string', required: false, description: 'DataSync Agent IP address to retrieve activation key during resource creation. Conflicts with `activation_key`. DataSync Agent must be accessible on port 80 from where Terraform is running.' }
        ]
    },
    'aws-datasync-task': {
        type: 'aws-datasync-task',
        label: 'DataSync Task',
        category: 'Datasync',
        service: 'Datasync',
        icon: 'aws-datasync',
        color: '#10b981',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/datasync_task',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_datasync_task\" \"example\" {\n  destination_location_arn = aws_datasync_location_s3.destination.arn\n  name                     = \"example\"\n  source_location_arn      = aws_datasync_location_nfs.source.arn\n\n  options {\n    bytes_per_second = -1\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the DataSync Task.' },
            { name: 'source_location_arn', label: 'Source ARN', type: 'string', required: true, description: 'Amazon Resource Name (ARN) of source DataSync Location.' },
            { name: 'destination_location_arn', label: 'Dest ARN', type: 'string', required: true, description: 'Amazon Resource Name (ARN) of destination DataSync Location.' }
        ]
    },
    'aws-dms-replication-instance': {
        type: 'aws-dms-replication-instance',
        label: 'DMS Instance',
        category: 'Dms',
        service: 'Dms',
        icon: 'aws-dms',
        color: '#3b82f6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/dms_replication_instance',
        examples: [
            {
                "name": "Example 1",
                "code_block": "# Database Migration Service requires the below IAM Roles to be created before\n# replication instances can be created. See the DMS Documentation for\n# additional information: https://docs.aws.amazon.com/dms/latest/userguide/security-iam.html#CHAP_Security.APIRole\n#  * dms-vpc-role\n#  * dms-cloudwatch-logs-role\n#  * dms-access-for-endpoint\n\ndata \"aws_iam_policy_document\" \"dms_assume_role\" {\n  statement {\n    actions = [\"sts:AssumeRole\"]\n\n    principals {\n      identifiers = [\"dms.amazonaws.com\"]\n      type        = \"Service\"\n    }\n  }\n}\n\nresource \"aws_iam_role\" \"dms-access-for-endpoint\" {\n  assume_role_policy = data.aws_iam_policy_document.dms_assume_role.json\n  name               = \"dms-access-for-endpoint\"\n}\n\nresource \"aws_iam_role_policy_attachment\" \"dms-access-for-endpoint-AmazonDMSRedshiftS3Role\" {\n  policy_arn = \"arn:aws:iam::aws:policy/service-role/AmazonDMSRedshiftS3Role\"\n  role       = aws_iam_role.dms-access-for-endpoint.name\n}\n\nresource \"aws_iam_role\" \"dms-cloudwatch-logs-role\" {\n  assume_role_policy = data.aws_iam_policy_document.dms_assume_role.json\n  name               = \"dms-cloudwatch-logs-role\"\n}\n\nresource \"aws_iam_role_policy_attachment\" \"dms-cloudwatch-logs-role-AmazonDMSCloudWatchLogsRole\" {\n  policy_arn = \"arn:aws:iam::aws:policy/service-role/AmazonDMSCloudWatchLogsRole\"\n  role       = aws_iam_role.dms-cloudwatch-logs-role.name\n}\n\nresource \"aws_iam_role\" \"dms-vpc-role\" {\n  assume_role_policy = data.aws_iam_policy_document.dms_assume_role.json\n  name               = \"dms-vpc-role\"\n}\n\nresource \"aws_iam_role_policy_attachment\" \"dms-vpc-role-AmazonDMSVPCManagementRole\" {\n  policy_arn = \"arn:aws:iam::aws:policy/service-role/AmazonDMSVPCManagementRole\"\n  role       = aws_iam_role.dms-vpc-role.name\n}\n\n# Create a new replication instance\nresource \"aws_dms_replication_instance\" \"test\" {\n  allocated_storage            = 20\n  apply_immediately            = true\n  auto_minor_version_upgrade   = true\n  availability_zone            = \"us-west-2c\"\n  engine_version               = \"3.1.4\"\n  kms_key_arn                  = \"arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012\"\n  multi_az                     = false\n  preferred_maintenance_window = \"sun:10:30-sun:14:30\"\n  publicly_accessible          = true\n  replication_instance_class   = \"dms.t3.micro\"\n  replication_instance_id      = \"test-dms-replication-instance-tf\"\n  replication_subnet_group_id  = aws_dms_replication_subnet_group.test-dms-replication-subnet-group-tf.id\n\n  tags = {\n    Name = \"test\"\n  }\n\n  vpc_security_group_ids = [\n    \"sg-12345678\",\n  ]\n\n  depends_on = [\n    aws_iam_role_policy_attachment.dms-access-for-endpoint-AmazonDMSRedshiftS3Role,\n    aws_iam_role_policy_attachment.dms-cloudwatch-logs-role-AmazonDMSCloudWatchLogsRole,\n    aws_iam_role_policy_attachment.dms-vpc-role-AmazonDMSVPCManagementRole\n  ]\n}"
            }
        ],
        fields: [
            { name: 'replication_instance_id', label: 'Instance ID', type: 'string', required: true, description: 'The replication instance identifier. This parameter is stored as a lowercase string.' },
            { name: 'replication_instance_class', label: 'Class', type: 'string', required: true, defaultValue: 'dms.t2.micro', description: 'The compute and memory capacity of the replication instance as specified by the replication instance class. See [AWS DMS User Guide](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_ReplicationInstance.Types.html) for available instance sizes and advice on which one to choose.' },
            { name: 'allocated_storage', label: 'Storage (GB)', type: 'number', required: true, defaultValue: 20 }
        ]
    },
    'aws-dms-replication-task': {
        type: 'aws-dms-replication-task',
        label: 'DMS Task',
        category: 'Dms',
        service: 'Dms',
        icon: 'aws-dms',
        color: '#3b82f6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/dms_replication_task',
        examples: [
            {
                "name": "Example 1",
                "code_block": "# Create a new replication task\nresource \"aws_dms_replication_task\" \"test\" {\n  cdc_start_time            = \"1993-05-21T05:50:00Z\"\n  migration_type            = \"full-load\"\n  replication_instance_arn  = aws_dms_replication_instance.test-dms-replication-instance-tf.replication_instance_arn\n  replication_task_id       = \"test-dms-replication-task-tf\"\n  replication_task_settings = \"...\"\n  source_endpoint_arn       = aws_dms_endpoint.test-dms-source-endpoint-tf.endpoint_arn\n  table_mappings            = \"{\\\"rules\\\":[{\\\"rule-type\\\":\\\"selection\\\",\\\"rule-id\\\":\\\"1\\\",\\\"rule-name\\\":\\\"1\\\",\\\"object-locator\\\":{\\\"schema-name\\\":\\\"%\\\",\\\"table-name\\\":\\\"%\\\"},\\\"rule-action\\\":\\\"include\\\"}]}\"\n\n  tags = {\n    Name = \"test\"\n  }\n\n  target_endpoint_arn = aws_dms_endpoint.test-dms-target-endpoint-tf.endpoint_arn\n}"
            }
        ],
        fields: [
            { name: 'replication_task_id', label: 'Task ID', type: 'string', required: true, description: 'Replication task identifier which must contain from 1 to 255 alphanumeric characters or hyphens, first character must be a letter, cannot end with a hyphen, and cannot contain two consecutive hyphens.' },
            { name: 'migration_type', label: 'Type', type: 'select', required: true, options: ['full-load', 'cdc', 'full-load-and-cdc'], defaultValue: 'full-load', description: 'Migration type. Can be one of `full-load | cdc | full-load-and-cdc`.' },
            { name: 'replication_instance_arn', label: 'Instance ARN', type: 'string', required: true, description: 'ARN of the replication instance.' },
            { name: 'source_endpoint_arn', label: 'Source ARN', type: 'string', required: true, description: 'ARN that uniquely identifies the source endpoint.' },
            { name: 'target_endpoint_arn', label: 'Target ARN', type: 'string', required: true, description: 'ARN that uniquely identifies the target endpoint.' }
        ]
    },
    'aws-dms-endpoint': {
        type: 'aws-dms-endpoint',
        label: 'DMS Endpoint',
        category: 'Dms',
        service: 'Dms',
        icon: 'aws-dms',
        color: '#3b82f6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/dms_endpoint',
        examples: [
            {
                "name": "Example 1",
                "code_block": "# Create a new endpoint\nresource \"aws_dms_endpoint\" \"test\" {\n  certificate_arn             = \"arn:aws:acm:us-east-1:123456789012:certificate/12345678-1234-1234-1234-123456789012\"\n  database_name               = \"test\"\n  endpoint_id                 = \"test-dms-endpoint-tf\"\n  endpoint_type               = \"source\"\n  engine_name                 = \"aurora\"\n  extra_connection_attributes = \"\"\n  kms_key_arn                 = \"arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012\"\n  password                    = \"test\"\n  port                        = 3306\n  server_name                 = \"test\"\n  ssl_mode                    = \"none\"\n\n  tags = {\n    Name = \"test\"\n  }\n\n  username = \"test\"\n}"
            }
        ],
        fields: [
            { name: 'endpoint_id', label: 'Endpoint ID', type: 'string', required: true, description: 'Database endpoint identifier. Identifiers must contain from 1 to 255 alphanumeric characters or hyphens, begin with a letter, contain only ASCII letters, digits, and hyphens, not end with a hyphen, and not contain two consecutive hyphens.' },
            { name: 'endpoint_type', label: 'Type', type: 'select', required: true, options: ['source', 'target'], defaultValue: 'source', description: 'Type of endpoint. Valid values are `source`, `target`.' },
            { name: 'engine_name', label: 'Engine', type: 'string', required: true, description: 'Type of engine for the endpoint. Valid values are `aurora`, `aurora-postgresql`, `aurora-serverless`, `aurora-postgresql-serverless`,`azuredb`, `azure-sql-managed-instance`, `babelfish`, `db2`, `db2-zos`, `docdb`, `dynamodb`, `elasticsearch`, `kafka`, `kinesis`, `mariadb`, `mongodb`, `mysql`, `opensearch`, `oracle`, `postgres`, `redshift`,`redshift-serverless`, `sqlserver`, `neptune` ,`sybase`. Please note that some of engine names are available only for `target` endpoint type (e.g. `redshift`).' }
        ]
    },
    'aws-docdb-cluster': {
        type: 'aws-docdb-cluster',
        label: 'DocDB Cluster',
        category: 'Docdb',
        service: 'Docdb',
        icon: 'aws-documentdb',
        color: '#3b82f6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/docdb_cluster',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_docdb_cluster\" \"docdb\" {\n  cluster_identifier      = \"my-docdb-cluster\"\n  engine                  = \"docdb\"\n  master_username         = \"foo\"\n  master_password         = \"mustbeeightchars\"\n  backup_retention_period = 5\n  preferred_backup_window = \"07:00-09:00\"\n  skip_final_snapshot     = true\n}"
            }
        ],
        fields: [
            { name: 'cluster_identifier', label: 'Cluster ID', type: 'string', required: true },
            { name: 'master_username', label: 'Username', type: 'string', required: true },
            { name: 'master_password', label: 'Password', type: 'string', required: true }
        ]
    },
    'aws-docdb-cluster-instance': {
        type: 'aws-docdb-cluster-instance',
        label: 'DocDB Instance',
        category: 'Docdb',
        service: 'Docdb',
        icon: 'aws-documentdb',
        color: '#3b82f6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/docdb_cluster_instance',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_docdb_cluster_instance\" \"cluster_instances\" {\n  count              = 2\n  identifier         = \"docdb-cluster-demo-${count.index}\"\n  cluster_identifier = aws_docdb_cluster.default.id\n  instance_class     = \"db.r5.large\"\n}\n\nresource \"aws_docdb_cluster\" \"default\" {\n  cluster_identifier = \"docdb-cluster-demo\"\n  availability_zones = [\"us-west-2a\", \"us-west-2b\", \"us-west-2c\"]\n  master_username    = \"foo\"\n  master_password    = \"barbut8chars\"\n}"
            }
        ],
        fields: [
            { name: 'identifier', label: 'Identifier', type: 'string', required: true },
            { name: 'cluster_identifier', label: 'Cluster ID', type: 'string', required: true, description: 'The identifier of the [`aws_docdb_cluster`](/docs/providers/aws/r/docdb_cluster.html) in which to launch this instance.' },
            { name: 'instance_class', label: 'Class', type: 'string', required: true, defaultValue: 'db.r5.large', description: 'The instance class to use. For details on CPU and memory, see [Scaling for DocumentDB Instances][2]. DocumentDB currently supports the below instance classes. Please see [AWS Documentation][4] for complete details. - db.r6g.large - db.r6g.xlarge - db.r6g.2xlarge - db.r6g.4xlarge - db.r6g.8xlarge - db.r6g.12xlarge - db.r6g.16xlarge - db.r5.large - db.r5.xlarge - db.r5.2xlarge - db.r5.4xlarge - db.r5.12xlarge - db.r5.24xlarge - db.r4.large - db.r4.xlarge - db.r4.2xlarge - db.r4.4xlarge - db.r4.8xlarge - db.r4.16xlarge - db.t4g.medium - db.t3.medium' }
        ]
    },
    'aws-dax-cluster': {
        type: 'aws-dax-cluster',
        label: 'DAX Cluster',
        category: 'Dax',
        service: 'Dax',
        icon: 'aws-dynamodb', // Using DynamoDB icon as proxy
        color: '#3b82f6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/dax_cluster',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_dax_cluster\" \"bar\" {\n  cluster_name       = \"cluster-example\"\n  iam_role_arn       = data.aws_iam_role.example.arn\n  node_type          = \"dax.r4.large\"\n  replication_factor = 1\n}"
            }
        ],
        fields: [
            { name: 'cluster_name', label: 'Cluster Name', type: 'string', required: true, description: 'Group identifier. DAX converts this name to lowercase' },
            { name: 'iam_role_arn', label: 'IAM Role ARN', type: 'string', required: true, description: 'A valid Amazon Resource Name (ARN) that identifies an IAM role. At runtime, DAX will assume this role and use the role\'s permissions to access DynamoDB on your behalf' },
            { name: 'node_type', label: 'Node Type', type: 'string', required: true, defaultValue: 'dax.r4.large', description: 'The compute and memory capacity of the nodes. See [Nodes][1] for supported node types' },
            { name: 'replication_factor', label: 'Replicas', type: 'number', required: true, defaultValue: 1, description: 'The number of nodes in the DAX cluster. A replication factor of 1 will create a single-node cluster, without any read replicas' }
        ]
    },
    'aws-detective-graph': {
        type: 'aws-detective-graph',
        label: 'Detective Graph',
        category: 'Detective',
        service: 'Detective',
        icon: 'aws-detective',
        color: '#dc2626',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/detective_graph',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_detective_graph\" \"example\" {\n  tags = {\n    Name = \"example-detective-graph\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'tags', label: 'Tags', type: 'json', required: false, defaultValue: '{}', description: 'A map of tags to assign to the instance. If configured with a provider [`default_tags` configuration block](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#default_tags-configuration-block) present, tags with matching keys will overwrite those defined at the provider-level.' }
        ]
    },
    'aws-devicefarm-project': {
        type: 'aws-devicefarm-project',
        label: 'Device Farm Project',
        category: 'Devicefarm',
        service: 'Devicefarm',
        icon: 'aws-device-farm',
        color: '#f97316',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/devicefarm_project',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_devicefarm_project\" \"awesome_devices\" {\n  name = \"my-device-farm\"\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The name of the project' },
            { name: 'default_job_timeout_minutes', label: 'Timeout (min)', type: 'number', required: false, defaultValue: 150, description: 'Sets the execution timeout value (in minutes) for a project. All test runs in this project use the specified execution timeout value unless overridden when scheduling a run.' }
        ]
    },
    'aws-dlm-lifecycle-policy': {
        type: 'aws-dlm-lifecycle-policy',
        label: 'DLM Policy',
        category: 'Dlm',
        service: 'Dlm',
        icon: 'aws-dlm',
        color: '#10b981',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/dlm_lifecycle_policy',
        examples: [
            {
                "name": "Basic",
                "code_block": "data \"aws_iam_policy_document\" \"assume_role\" {\n  statement {\n    effect = \"Allow\"\n\n    principals {\n      type        = \"Service\"\n      identifiers = [\"dlm.amazonaws.com\"]\n    }\n\n    actions = [\"sts:AssumeRole\"]\n  }\n}\n\nresource \"aws_iam_role\" \"dlm_lifecycle_role\" {\n  name               = \"dlm-lifecycle-role\"\n  assume_role_policy = data.aws_iam_policy_document.assume_role.json\n}\n\ndata \"aws_iam_policy_document\" \"dlm_lifecycle\" {\n  statement {\n    effect = \"Allow\"\n\n    actions = [\n      \"ec2:CreateSnapshot\",\n      \"ec2:CreateSnapshots\",\n      \"ec2:DeleteSnapshot\",\n      \"ec2:DescribeInstances\",\n      \"ec2:DescribeVolumes\",\n      \"ec2:DescribeSnapshots\",\n    ]\n\n    resources = [\"*\"]\n  }\n\n  statement {\n    effect    = \"Allow\"\n    actions   = [\"ec2:CreateTags\"]\n    resources = [\"arn:aws:ec2:*::snapshot/*\"]\n  }\n}\n\nresource \"aws_iam_role_policy\" \"dlm_lifecycle\" {\n  name   = \"dlm-lifecycle-policy\"\n  role   = aws_iam_role.dlm_lifecycle_role.id\n  policy = data.aws_iam_policy_document.dlm_lifecycle.json\n}\n\nresource \"aws_dlm_lifecycle_policy\" \"example\" {\n  description        = \"example DLM lifecycle policy\"\n  execution_role_arn = aws_iam_role.dlm_lifecycle_role.arn\n  state              = \"ENABLED\"\n\n  policy_details {\n    resource_types = [\"VOLUME\"]\n\n    schedule {\n      name = \"2 weeks of daily snapshots\"\n\n      create_rule {\n        interval      = 24\n        interval_unit = \"HOURS\"\n        times         = [\"23:45\"]\n      }\n\n      retain_rule {\n        count = 14\n      }\n\n      tags_to_add = {\n        SnapshotCreator = \"DLM\"\n      }\n\n      copy_tags = false\n    }\n\n    target_tags = {\n      Snapshot = \"true\"\n    }\n  }\n}"
            },
            {
                "name": "Example Default Policy",
                "code_block": "resource \"aws_dlm_lifecycle_policy\" \"example\" {\n  description        = \"tf-acc-basic\"\n  execution_role_arn = aws_iam_role.example.arn\n  default_policy     = \"VOLUME\"\n\n  policy_details {\n    create_interval = 5\n    resource_type   = \"VOLUME\"\n    policy_language = \"SIMPLIFIED\"\n\n    exclusions {\n      exclude_boot_volumes = false\n      exclude_tags = {\n        test = \"exclude\"\n      }\n      exclude_volume_types = [\"gp2\"]\n    }\n  }\n}"
            },
            {
                "name": "Example Cross-Region Snapshot Copy Usage",
                "code_block": "# ...other configuration...\ndata \"aws_caller_identity\" \"current\" {}\n\ndata \"aws_iam_policy_document\" \"key\" {\n  statement {\n    sid    = \"Enable IAM User Permissions\"\n    effect = \"Allow\"\n\n    principals {\n      type        = \"AWS\"\n      identifiers = [\"arn:aws:iam::${data.aws_caller_identity.current.account_id}:root\"]\n    }\n\n    actions   = [\"kms:*\"]\n    resources = [\"*\"]\n  }\n}\n\nresource \"aws_kms_key\" \"dlm_cross_region_copy_cmk\" {\n  provider    = aws.alternate\n  description = \"Example Alternate Region KMS Key\"\n  policy      = data.aws_iam_policy_document.key.json\n}\n\nresource \"aws_dlm_lifecycle_policy\" \"example\" {\n  description        = \"example DLM lifecycle policy\"\n  execution_role_arn = aws_iam_role.dlm_lifecycle_role.arn\n  state              = \"ENABLED\"\n\n  policy_details {\n    resource_types = [\"VOLUME\"]\n\n    schedule {\n      name = \"2 weeks of daily snapshots\"\n\n      create_rule {\n        interval      = 24\n        interval_unit = \"HOURS\"\n        times         = [\"23:45\"]\n      }\n\n      retain_rule {\n        count = 14\n      }\n\n      tags_to_add = {\n        SnapshotCreator = \"DLM\"\n      }\n\n      copy_tags = false\n\n      cross_region_copy_rule {\n        target    = \"us-west-2\"\n        encrypted = true\n        cmk_arn   = aws_kms_key.dlm_cross_region_copy_cmk.arn\n        copy_tags = true\n        retain_rule {\n          interval      = 30\n          interval_unit = \"DAYS\"\n        }\n      }\n    }\n\n    target_tags = {\n      Snapshot = \"true\"\n    }\n  }\n}"
            },
            {
                "name": "Example Event Based Policy Usage",
                "code_block": "data \"aws_caller_identity\" \"current\" {}\n\nresource \"aws_dlm_lifecycle_policy\" \"example\" {\n  description        = \"tf-acc-basic\"\n  execution_role_arn = aws_iam_role.example.arn\n\n  policy_details {\n    policy_type = \"EVENT_BASED_POLICY\"\n\n    action {\n      name = \"tf-acc-basic\"\n      cross_region_copy {\n        encryption_configuration {}\n        retain_rule {\n          interval      = 15\n          interval_unit = \"MONTHS\"\n        }\n\n        target = \"us-east-1\"\n      }\n    }\n\n    event_source {\n      type = \"MANAGED_CWE\"\n      parameters {\n        description_regex = \"^.*Created for policy: policy-1234567890abcdef0.*$\"\n        event_type        = \"shareSnapshot\"\n        snapshot_owner    = [data.aws_caller_identity.current.account_id]\n      }\n    }\n  }\n}\n\ndata \"aws_iam_policy\" \"example\" {\n  name = \"AWSDataLifecycleManagerServiceRole\"\n}\n\nresource \"aws_iam_role_policy_attachment\" \"example\" {\n  role       = aws_iam_role.example.id\n  policy_arn = data.aws_iam_policy.example.arn\n}"
            },
            {
                "name": "Example Post/Pre Scripts",
                "code_block": "data \"aws_iam_policy\" \"test\" {\n  name = \"AWSDataLifecycleManagerSSMFullAccess\"\n}\n\nresource \"aws_iam_role_policy_attachment\" \"example\" {\n  role       = aws_iam_role.test.id\n  policy_arn = data.aws_iam_policy.example.arn\n}\n\nresource \"aws_dlm_lifecycle_policy\" \"example\" {\n  description        = \"tf-acc-basic\"\n  execution_role_arn = aws_iam_role.example.arn\n\n  policy_details {\n    resource_types = [\"INSTANCE\"]\n\n    schedule {\n      name = \"Windows VSS\"\n\n      create_rule {\n        interval = 12\n        scripts {\n          execute_operation_on_script_failure = false\n          execution_handler                   = \"AWS_VSS_BACKUP\"\n          maximum_retry_count                 = 2\n        }\n      }\n\n      retain_rule {\n        count = 10\n      }\n    }\n\n    target_tags = {\n      tag1 = \"Windows\"\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'description', label: 'Description', type: 'string', required: true, description: 'A description for the DLM lifecycle policy.' },
            { name: 'execution_role_arn', label: 'Role ARN', type: 'string', required: true, description: 'The ARN of an IAM role that is able to be assumed by the DLM service.' },
            { name: 'state', label: 'State', type: 'select', required: true, options: ['ENABLED', 'DISABLED'], defaultValue: 'ENABLED', description: 'Whether the lifecycle policy should be enabled or disabled. `ENABLED` or `DISABLED` are valid values. Defaults to `ENABLED`.' },
            { name: 'policy_details', label: 'Details', type: 'json', required: true, defaultValue: '{}', description: 'See the [`policy_details` configuration](#policy-details-arguments) block. Max of 1.' }
        ]
    },
    'aws-dx-connection': {
        type: 'aws-dx-connection',
        label: 'DX Connection',
        category: 'Dx',
        service: 'Dx',
        icon: 'aws-direct-connect',
        color: '#667eea',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/dx_connection',
        examples: [
            {
                "name": "Create a connection",
                "code_block": "resource \"aws_dx_connection\" \"hoge\" {\n  name      = \"tf-dx-connection\"\n  bandwidth = \"1Gbps\"\n  location  = \"EqDC2\"\n}"
            },
            {
                "name": "Request a MACsec-capable connection",
                "code_block": "resource \"aws_dx_connection\" \"example\" {\n  name           = \"tf-dx-connection\"\n  bandwidth      = \"10Gbps\"\n  location       = \"EqDA2\"\n  request_macsec = true\n}"
            },
            {
                "name": "Configure encryption mode for MACsec-capable connections",
                "code_block": "resource \"aws_dx_connection\" \"example\" {\n  name            = \"tf-dx-connection\"\n  bandwidth       = \"10Gbps\"\n  location        = \"EqDC2\"\n  request_macsec  = true\n  encryption_mode = \"must_encrypt\"\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The name of the connection.' },
            { name: 'bandwidth', label: 'Bandwidth', type: 'string', required: true, placeholder: '1Gbps', description: 'The bandwidth of the connection. Valid values for dedicated connections: 1Gbps, 10Gbps, 100Gbps, and 400Gbps. Valid values for hosted connections: 50Mbps, 100Mbps, 200Mbps, 300Mbps, 400Mbps, 500Mbps, 1Gbps, 2Gbps, 5Gbps, 10Gbps, and 25Gbps. Case sensitive. Refer to the AWS Direct Connection supported bandwidths for [Dedicated Connections](https://docs.aws.amazon.com/directconnect/latest/UserGuide/dedicated_connection.html) and [Hosted Connections](https://docs.aws.amazon.com/directconnect/latest/UserGuide/hosted_connection.html).' },
            { name: 'location', label: 'Location', type: 'string', required: true, description: 'The AWS Direct Connect location where the connection is located. See [DescribeLocations](https://docs.aws.amazon.com/directconnect/latest/APIReference/API_DescribeLocations.html) for the list of AWS Direct Connect locations. Use `locationCode`.' }
        ]
    },
    'aws-dx-gateway': {
        type: 'aws-dx-gateway',
        label: 'DX Gateway',
        category: 'Dx',
        service: 'Dx',
        icon: 'aws-direct-connect',
        color: '#667eea',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/dx_gateway',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_dx_gateway\" \"example\" {\n  name            = \"tf-dxg-example\"\n  amazon_side_asn = \"64512\"\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The name of the connection.' },
            { name: 'amazon_side_asn', label: 'ASN', type: 'string', required: true, defaultValue: '64512', description: 'The ASN to be configured on the Amazon side of the connection. The ASN must be in the private range of 64,512 to 65,534 or 4,200,000,000 to 4,294,967,294.' }
        ]
    },
    'aws-globalaccelerator-accelerator': {
        type: 'aws-globalaccelerator-accelerator',
        label: 'Global Accelerator',
        category: 'Globalaccelerator',
        service: 'Globalaccelerator',
        icon: 'aws-global-accelerator',
        color: '#667eea',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/globalaccelerator_accelerator',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_globalaccelerator_accelerator\" \"example\" {\n  name            = \"Example\"\n  ip_address_type = \"IPV4\"\n  ip_addresses    = [\"1.2.3.4\"]\n  enabled         = true\n\n  attributes {\n    flow_logs_enabled   = true\n    flow_logs_s3_bucket = \"example-bucket\"\n    flow_logs_s3_prefix = \"flow-logs/\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The name of the accelerator.' },
            { name: 'ip_address_type', label: 'IP Type', type: 'select', required: false, options: ['IPV4'], defaultValue: 'IPV4', description: 'The value for the address type. Defaults to `IPV4`. Valid values: `IPV4`, `DUAL_STACK`.' },
            { name: 'enabled', label: 'Enabled', type: 'boolean', required: false, defaultValue: true, description: 'Indicates whether the accelerator is enabled. Defaults to `true`. Valid values: `true`, `false`.' }
        ]
    },
    'aws-globalaccelerator-listener': {
        type: 'aws-globalaccelerator-listener',
        label: 'GA Listener',
        category: 'Globalaccelerator',
        service: 'Globalaccelerator',
        icon: 'aws-global-accelerator',
        color: '#667eea',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/globalaccelerator_listener',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_globalaccelerator_accelerator\" \"example\" {\n  name            = \"Example\"\n  ip_address_type = \"IPV4\"\n  enabled         = true\n\n  attributes {\n    flow_logs_enabled   = true\n    flow_logs_s3_bucket = \"example-bucket\"\n    flow_logs_s3_prefix = \"flow-logs/\"\n  }\n}\n\nresource \"aws_globalaccelerator_listener\" \"example\" {\n  accelerator_arn = aws_globalaccelerator_accelerator.example.arn\n  client_affinity = \"SOURCE_IP\"\n  protocol        = \"TCP\"\n\n  port_range {\n    from_port = 80\n    to_port   = 80\n  }\n}"
            }
        ],
        fields: [
            { name: 'accelerator_arn', label: 'Accelerator ARN', type: 'string', required: true, description: 'The Amazon Resource Name (ARN) of your accelerator.' },
            { name: 'protocol', label: 'Protocol', type: 'select', required: true, options: ['TCP', 'UDP'], defaultValue: 'TCP', description: 'The protocol for the connections from clients to the accelerator. Valid values are `TCP`, `UDP`.' },
            { name: 'port_range', label: 'Port Range', type: 'string', required: true, description: 'JSON object (from_port, to_port)' }
        ]
    },
    'aws-globalaccelerator-endpoint-group': {
        type: 'aws-globalaccelerator-endpoint-group',
        label: 'GA Endpoint Group',
        category: 'Globalaccelerator',
        service: 'Globalaccelerator',
        icon: 'aws-global-accelerator',
        color: '#667eea',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/globalaccelerator_endpoint_group',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_globalaccelerator_endpoint_group\" \"example\" {\n  listener_arn = aws_globalaccelerator_listener.example.arn\n\n  endpoint_configuration {\n    endpoint_id = aws_lb.example.arn\n    weight      = 100\n  }\n}"
            }
        ],
        fields: [
            { name: 'listener_arn', label: 'Listener ARN', type: 'string', required: true, description: 'The Amazon Resource Name (ARN) of the listener.' },
            { name: 'endpoint_configuration', label: 'Endpoints', type: 'string', required: false, description: 'JSON object (endpoint_id, weight)' }
        ]
    },
    'aws-transit-gateway': {
        type: 'aws-transit-gateway',
        label: 'Transit Gateway',
        category: 'Ec2',
        service: 'Ec2',
        icon: 'aws-transit-gateway',
        color: '#667eea',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/ec2_transit_gateway',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_ec2_transit_gateway\" \"example\" {\n  description = \"example\"\n}"
            }
        ],
        fields: [
            { name: 'description', label: 'Description', type: 'string', required: false, description: 'Description of the EC2 Transit Gateway.' },
            { name: 'amazon_side_asn', label: 'ASN', type: 'number', required: false, defaultValue: 64512, description: 'Private Autonomous System Number (ASN) for the Amazon side of a BGP session. The range is `64512` to `65534` for 16-bit ASNs and `4200000000` to `4294967294` for 32-bit ASNs. Default value: `64512`.' },
            { name: 'auto_accept_shared_attachments', label: 'Auto Accept', type: 'select', required: false, options: ['enable', 'disable'], defaultValue: 'disable', description: 'Whether resource attachment requests are automatically accepted. Valid values: `disable`, `enable`. Default value: `disable`.' }
        ]
    },
    'aws-transit-gateway-vpc-attachment': {
        type: 'aws-transit-gateway-vpc-attachment',
        label: 'TGW VPC Attachment',
        category: 'Ec2',
        service: 'Ec2',
        icon: 'aws-transit-gateway',
        color: '#667eea',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/ec2_transit_gateway_vpc_attachment',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_ec2_transit_gateway_vpc_attachment\" \"example\" {\n  subnet_ids         = [aws_subnet.example.id]\n  transit_gateway_id = aws_ec2_transit_gateway.example.id\n  vpc_id             = aws_vpc.example.id\n}"
            }
        ],
        fields: [
            { name: 'transit_gateway_id', label: 'TGW ID', type: 'string', required: true, description: 'Identifier of EC2 Transit Gateway.' },
            { name: 'vpc_id', label: 'VPC ID', type: 'string', required: true, description: 'Identifier of EC2 VPC.' },
            { name: 'subnet_ids', label: 'Subnet IDs', type: 'string', required: true, description: 'List of subnet IDs' }
        ]
    },
    'aws-ec2-client-vpn-endpoint': {
        type: 'aws-ec2-client-vpn-endpoint',
        label: 'Client VPN Endpoint',
        category: 'Ec2',
        service: 'Ec2',
        icon: 'aws-vpn-client',
        color: '#667eea',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/ec2_client_vpn_endpoint',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_ec2_client_vpn_endpoint\" \"example\" {\n  description            = \"terraform-clientvpn-example\"\n  server_certificate_arn = aws_acm_certificate.cert.arn\n  client_cidr_block      = \"10.0.0.0/16\"\n\n  authentication_options {\n    type                       = \"certificate-authentication\"\n    root_certificate_chain_arn = aws_acm_certificate.root_cert.arn\n  }\n\n  connection_log_options {\n    enabled               = true\n    cloudwatch_log_group  = aws_cloudwatch_log_group.lg.name\n    cloudwatch_log_stream = aws_cloudwatch_log_stream.ls.name\n  }\n}"
            }
        ],
        fields: [
            { name: 'description', label: 'Description', type: 'string', required: false, description: 'A brief description of the Client VPN endpoint.' },
            { name: 'server_certificate_arn', label: 'Server Cert ARN', type: 'string', required: true, description: 'The ARN of the ACM server certificate.' },
            { name: 'client_cidr_block', label: 'Client CIDR', type: 'string', required: true, placeholder: '10.0.0.0/16', description: 'The IPv4 address range, in CIDR notation, from which to assign client IP addresses. The address range cannot overlap with the local CIDR of the VPC in which the associated subnet is located, or the routes that you add manually. The address range cannot be changed after the Client VPN endpoint has been created. The CIDR block should be /22 or greater. When `traffic_ip_address_type` is set to `ipv6`, it must not be specified. Otherwise, it is required.' },
            { name: 'authentication_options', label: 'Auth Options', type: 'string', required: true, description: 'JSON object (type, active_directory_id, etc.)' }
        ]
    },
    'aws-vpn-gateway': {
        type: 'aws-vpn-gateway',
        label: 'VPN Gateway',
        category: 'Vpn',
        service: 'Vpn',
        icon: 'aws-vpn-gateway',
        color: '#667eea',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/vpn_gateway',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_vpn_gateway\" \"vpn_gw\" {\n  vpc_id = aws_vpc.main.id\n\n  tags = {\n    Name = \"main\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'vpc_id', label: 'VPC ID', type: 'string', required: true, description: 'The VPC ID to create in.' },
            { name: 'amazon_side_asn', label: 'ASN', type: 'string', required: false, defaultValue: '64512', description: 'The Autonomous System Number (ASN) for the Amazon side of the gateway. If you don\'t specify an ASN, the virtual private gateway is created with the default ASN.' }
        ]
    },
    'aws-vpn-connection': {
        type: 'aws-vpn-connection',
        label: 'VPN Connection',
        category: 'Vpn',
        service: 'Vpn',
        icon: 'aws-vpn-connection',
        color: '#667eea',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/vpn_connection',
        examples: [
            {
                "name": "EC2 Transit Gateway",
                "code_block": "resource \"aws_ec2_transit_gateway\" \"example\" {}\n\nresource \"aws_customer_gateway\" \"example\" {\n  bgp_asn    = 65000\n  ip_address = \"172.0.0.1\"\n  type       = \"ipsec.1\"\n}\n\nresource \"aws_vpn_connection\" \"example\" {\n  customer_gateway_id = aws_customer_gateway.example.id\n  transit_gateway_id  = aws_ec2_transit_gateway.example.id\n  type                = aws_customer_gateway.example.type\n}"
            },
            {
                "name": "Virtual Private Gateway",
                "code_block": "resource \"aws_vpc\" \"vpc\" {\n  cidr_block = \"10.0.0.0/16\"\n}\n\nresource \"aws_vpn_gateway\" \"vpn_gateway\" {\n  vpc_id = aws_vpc.vpc.id\n}\n\nresource \"aws_customer_gateway\" \"customer_gateway\" {\n  bgp_asn    = 65000\n  ip_address = \"172.0.0.1\"\n  type       = \"ipsec.1\"\n}\n\nresource \"aws_vpn_connection\" \"main\" {\n  vpn_gateway_id      = aws_vpn_gateway.vpn_gateway.id\n  customer_gateway_id = aws_customer_gateway.customer_gateway.id\n  type                = \"ipsec.1\"\n  static_routes_only  = true\n}"
            },
            {
                "name": "AWS Site to Site Private VPN",
                "code_block": "resource \"aws_dx_gateway\" \"example\" {\n  name            = \"terraform_ipsec_vpn_example\"\n  amazon_side_asn = \"64512\"\n}\n\nresource \"aws_ec2_transit_gateway\" \"example\" {\n  amazon_side_asn = \"64513\"\n  description     = \"terraform_ipsec_vpn_example\"\n  transit_gateway_cidr_blocks = [\n    \"10.0.0.0/24\",\n  ]\n}\n\nresource \"aws_customer_gateway\" \"example\" {\n  bgp_asn    = 64514\n  ip_address = \"10.0.0.1\"\n  type       = \"ipsec.1\"\n\n  tags = {\n    Name = \"terraform_ipsec_vpn_example\"\n  }\n}\n\nresource \"aws_dx_gateway_association\" \"example\" {\n  dx_gateway_id         = aws_dx_gateway.example.id\n  associated_gateway_id = aws_ec2_transit_gateway.example.id\n\n  allowed_prefixes = [\n    \"10.0.0.0/8\",\n  ]\n}\n\ndata \"aws_ec2_transit_gateway_dx_gateway_attachment\" \"example\" {\n  transit_gateway_id = aws_ec2_transit_gateway.example.id\n  dx_gateway_id      = aws_dx_gateway.example.id\n\n  depends_on = [\n    aws_dx_gateway_association.example\n  ]\n}\n\nresource \"aws_vpn_connection\" \"example\" {\n  customer_gateway_id                     = aws_customer_gateway.example.id\n  outside_ip_address_type                 = \"PrivateIpv4\"\n  transit_gateway_id                      = aws_ec2_transit_gateway.example.id\n  transport_transit_gateway_attachment_id = data.aws_ec2_transit_gateway_dx_gateway_attachment.example.id\n  type                                    = \"ipsec.1\"\n\n  tags = {\n    Name = \"terraform_ipsec_vpn_example\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'vpn_gateway_id', label: 'VPN Gateway ID', type: 'string', required: true, description: 'The ID of the Virtual Private Gateway.' },
            { name: 'customer_gateway_id', label: 'Customer GW ID', type: 'string', required: true, description: 'The ID of the customer gateway.' },
            { name: 'type', label: 'Type', type: 'string', required: true, defaultValue: 'ipsec.1', description: 'The type of VPN connection. The only type AWS supports at this time is "ipsec.1".' },
            { name: 'static_routes_only', label: 'Static Routes', type: 'boolean', required: false, defaultValue: true }
        ]
    },
    'aws-vpclattice-service-network': {
        type: 'aws-vpclattice-service-network',
        label: 'Lattice Network',
        category: 'Vpclattice',
        service: 'Vpclattice',
        icon: 'aws-vpc-lattice',
        color: '#667eea',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/vpclattice_service_network',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_vpclattice_service_network\" \"example\" {\n  name      = \"example\"\n  auth_type = \"AWS_IAM\"\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the service network' },
            { name: 'auth_type', label: 'Auth Type', type: 'select', required: false, options: ['NONE', 'AWS_IAM'], defaultValue: 'NONE', description: 'Type of IAM policy. Either `NONE` or `AWS_IAM`.' }
        ]
    },
    'aws-vpclattice-service': {
        type: 'aws-vpclattice-service',
        label: 'Lattice Service',
        category: 'Vpclattice',
        service: 'Vpclattice',
        icon: 'aws-vpc-lattice',
        color: '#667eea',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/vpclattice_service',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_vpclattice_service\" \"example\" {\n  name               = \"example\"\n  auth_type          = \"AWS_IAM\"\n  custom_domain_name = \"example.com\"\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the service. The name must be unique within the account. The valid characters are a-z, 0-9, and hyphens (-). You can\'t use a hyphen as the first or last character, or immediately after another hyphen.Must be between 3 and 40 characters in length.' },
            { name: 'auth_type', label: 'Auth Type', type: 'select', required: false, options: ['NONE', 'AWS_IAM'], defaultValue: 'NONE', description: 'Type of IAM policy. Either `NONE` or `AWS_IAM`.' },
            { name: 'certificate_arn', label: 'Cert ARN', type: 'string', required: false, description: 'Amazon Resource Name (ARN) of the certificate.' }
        ]
    },
    'aws-vpclattice-listener': {
        type: 'aws-vpclattice-listener',
        label: 'Lattice Listener',
        category: 'Vpclattice',
        service: 'Vpclattice',
        icon: 'aws-vpc-lattice',
        color: '#667eea',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/vpclattice_listener',
        examples: [
            {
                "name": "Fixed response action",
                "code_block": "resource \"aws_vpclattice_service\" \"example\" {\n  name = \"example\"\n}\n\nresource \"aws_vpclattice_listener\" \"example\" {\n  name               = \"example\"\n  protocol           = \"HTTPS\"\n  service_identifier = aws_vpclattice_service.example.id\n  default_action {\n    fixed_response {\n      status_code = 404\n    }\n  }\n}"
            },
            {
                "name": "Forward action",
                "code_block": "resource \"aws_vpclattice_service\" \"example\" {\n  name = \"example\"\n}\n\nresource \"aws_vpclattice_target_group\" \"example\" {\n  name = \"example-target-group-1\"\n  type = \"INSTANCE\"\n\n  config {\n    port           = 80\n    protocol       = \"HTTP\"\n    vpc_identifier = aws_vpc.example.id\n  }\n}\n\nresource \"aws_vpclattice_listener\" \"example\" {\n  name               = \"example\"\n  protocol           = \"HTTP\"\n  service_identifier = aws_vpclattice_service.example.id\n  default_action {\n    forward {\n      target_groups {\n        target_group_identifier = aws_vpclattice_target_group.example.id\n      }\n    }\n  }\n}"
            },
            {
                "name": "Forward action with weighted target groups",
                "code_block": "resource \"aws_vpclattice_service\" \"example\" {\n  name = \"example\"\n}\n\nresource \"aws_vpclattice_target_group\" \"example1\" {\n  name = \"example-target-group-1\"\n  type = \"INSTANCE\"\n\n  config {\n    port           = 80\n    protocol       = \"HTTP\"\n    vpc_identifier = aws_vpc.example.id\n  }\n}\n\nresource \"aws_vpclattice_target_group\" \"example2\" {\n  name = \"example-target-group-2\"\n  type = \"INSTANCE\"\n\n  config {\n    port           = 8080\n    protocol       = \"HTTP\"\n    vpc_identifier = aws_vpc.example.id\n  }\n}\n\nresource \"aws_vpclattice_listener\" \"example\" {\n  name               = \"example\"\n  protocol           = \"HTTP\"\n  service_identifier = aws_vpclattice_service.example.id\n  default_action {\n    forward {\n      target_groups {\n        target_group_identifier = aws_vpclattice_target_group.example1.id\n        weight                  = 80\n      }\n      target_groups {\n        target_group_identifier = aws_vpclattice_target_group.example2.id\n        weight                  = 20\n      }\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true },
            { name: 'service_identifier', label: 'Service ID', type: 'string', required: true, description: 'ID of the VPC Lattice service. You must include either the `service_arn` or `service_identifier` arguments. -> **NOTE:** You must specify one of the following arguments: `service_arn` or `service_identifier`.' },
            { name: 'protocol', label: 'Protocol', type: 'select', required: true, options: ['HTTP', 'HTTPS'], defaultValue: 'HTTPS' },
            { name: 'port', label: 'Port', type: 'number', required: true, defaultValue: 443 },
            { name: 'default_action', label: 'Default Action', type: 'string', required: true, description: 'JSON object (forward, fixed_response)' }
        ]
    },
    'aws-vpclattice-target-group': {
        type: 'aws-vpclattice-target-group',
        label: 'Lattice Target Group',
        category: 'Vpclattice',
        service: 'Vpclattice',
        icon: 'aws-vpc-lattice',
        color: '#667eea',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/vpclattice_target_group',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_vpclattice_target_group\" \"example\" {\n  name = \"example\"\n  type = \"INSTANCE\"\n\n  config {\n    vpc_identifier = aws_vpc.example.id\n\n    port     = 443\n    protocol = \"HTTPS\"\n  }\n}"
            },
            {
                "name": "Basic usage with Health check",
                "code_block": "resource \"aws_vpclattice_target_group\" \"example\" {\n  name = \"example\"\n  type = \"IP\"\n\n  config {\n    vpc_identifier = aws_vpc.example.id\n\n    ip_address_type  = \"IPV4\"\n    port             = 443\n    protocol         = \"HTTPS\"\n    protocol_version = \"HTTP1\"\n\n    health_check {\n      enabled                       = true\n      health_check_interval_seconds = 20\n      health_check_timeout_seconds  = 10\n      healthy_threshold_count       = 7\n      unhealthy_threshold_count     = 3\n\n      matcher {\n        value = \"200-299\"\n      }\n\n      path             = \"/instance\"\n      port             = 80\n      protocol         = \"HTTP\"\n      protocol_version = \"HTTP1\"\n    }\n  }\n}"
            },
            {
                "name": "ALB",
                "code_block": "resource \"aws_vpclattice_target_group\" \"example\" {\n  name = \"example\"\n  type = \"ALB\"\n\n  config {\n    vpc_identifier = aws_vpc.example.id\n\n    port             = 443\n    protocol         = \"HTTPS\"\n    protocol_version = \"HTTP1\"\n  }\n}"
            },
            {
                "name": "Lambda",
                "code_block": "resource \"aws_vpclattice_target_group\" \"example\" {\n  name = \"example\"\n  type = \"LAMBDA\"\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The name of the target group. The name must be unique within the account. The valid characters are a-z, 0-9, and hyphens (-). You can\'t use a hyphen as the first or last character, or immediately after another hyphen.' },
            { name: 'type', label: 'Type', type: 'select', required: true, options: ['IP', 'LAMBDA', 'INSTANCE', 'ALB'], defaultValue: 'IP', description: 'The type of target group. Valid Values are `IP` | `LAMBDA` | `INSTANCE` | `ALB`' },
            { name: 'config', label: 'Config', type: 'string', required: false, description: 'JSON object (port, protocol, vpc_identifier)' }
        ]
    },
    'aws-networkfirewall-firewall': {
        type: 'aws-networkfirewall-firewall',
        label: 'Network Firewall',
        category: 'Networkfirewall',
        service: 'Networkfirewall',
        icon: 'aws-network-firewall',
        color: '#667eea',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/networkfirewall_firewall',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_networkfirewall_firewall\" \"example\" {\n  name                   = \"example\"\n  firewall_policy_arn    = aws_networkfirewall_firewall_policy.example.arn\n  vpc_id                 = aws_vpc.example.id\n  enabled_analysis_types = [\"TLS_SNI\", \"HTTP_HOST\"]\n  subnet_mapping {\n    subnet_id = aws_subnet.example.id\n  }\n\n  tags = {\n    Tag1 = \"Value1\"\n    Tag2 = \"Value2\"\n  }\n\n  timeouts {\n    create = \"40m\"\n    update = \"50m\"\n    delete = \"1h\"\n  }\n}"
            },
            {
                "name": "Transit Gateway Attached Firewall",
                "code_block": "data \"aws_availability_zones\" \"example\" {\n  state = \"available\"\n}\n\nresource \"aws_networkfirewall_firewall\" \"example\" {\n  name                = \"example\"\n  firewall_policy_arn = aws_networkfirewall_firewall_policy.example.arn\n  transit_gateway_id  = aws_ec2_transit_gateway.example.id\n\n  availability_zone_mapping {\n    availability_zone_id = data.aws_availability_zones.example.zone_ids[0]\n  }\n\n  availability_zone_mapping {\n    availability_zone_id = data.aws_availability_zones.example.zone_ids[1]\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true },
            { name: 'firewall_policy_arn', label: 'Policy ARN', type: 'string', required: true, description: 'The Amazon Resource Name (ARN) of the VPC Firewall policy.' },
            { name: 'vpc_id', label: 'VPC ID', type: 'string', required: true },
            { name: 'subnet_mapping', label: 'Subnets', type: 'string', required: true, description: 'JSON object (subnet_id)' }
        ]
    },
    'aws-networkfirewall-firewall-policy': {
        type: 'aws-networkfirewall-firewall-policy',
        label: 'Firewall Policy',
        category: 'Networkfirewall',
        service: 'Networkfirewall',
        icon: 'aws-network-firewall',
        color: '#667eea',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/networkfirewall_firewall_policy',
        examples: [
            {
                "name": "Example 1",
                "code_block": "data \"aws_region\" \"current\" {}\ndata \"aws_partition\" \"current\" {}\ndata \"aws_caller_identity\" \"current\" {}\n\nresource \"aws_networkfirewall_firewall_policy\" \"example\" {\n  name = \"example\"\n\n  firewall_policy {\n    stateless_default_actions          = [\"aws:pass\"]\n    stateless_fragment_default_actions = [\"aws:drop\"]\n    stateless_rule_group_reference {\n      priority     = 1\n      resource_arn = aws_networkfirewall_rule_group.example.arn\n    }\n    tls_inspection_configuration_arn = \"arn:${data.aws_partition.current.partition}:network-firewall:${data.aws_region.current.region}:${data.aws_caller_identity.current.account_id}:tls-configuration/example\"\n  }\n\n  tags = {\n    Tag1 = \"Value1\"\n    Tag2 = \"Value2\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true },
            { name: 'firewall_policy', label: 'Policy', type: 'string', required: true, description: 'JSON object (stateless_rule_group_references, etc.)' }
        ]
    },
    'aws-networkfirewall-rule-group': {
        type: 'aws-networkfirewall-rule-group',
        label: 'Firewall Rule Group',
        category: 'Networkfirewall',
        service: 'Networkfirewall',
        icon: 'aws-network-firewall',
        color: '#667eea',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/networkfirewall_rule_group',
        examples: [
            {
                "name": "Stateful Inspection for denying access to a domain",
                "code_block": "resource \"aws_networkfirewall_rule_group\" \"example\" {\n  capacity = 100\n  name     = \"example\"\n  type     = \"STATEFUL\"\n  rule_group {\n    rules_source {\n      rules_source_list {\n        generated_rules_type = \"DENYLIST\"\n        target_types         = [\"HTTP_HOST\"]\n        targets              = [\"test.example.com\"]\n      }\n    }\n  }\n\n  tags = {\n    Tag1 = \"Value1\"\n    Tag2 = \"Value2\"\n  }\n}"
            },
            {
                "name": "Stateful Inspection for permitting packets from a source IP address",
                "code_block": "resource \"aws_networkfirewall_rule_group\" \"example\" {\n  capacity    = 50\n  description = \"Permits http traffic from source\"\n  name        = \"example\"\n  type        = \"STATEFUL\"\n  rule_group {\n    rules_source {\n      dynamic \"stateful_rule\" {\n        for_each = local.ips\n        content {\n          action = \"PASS\"\n          header {\n            destination      = \"ANY\"\n            destination_port = \"ANY\"\n            protocol         = \"HTTP\"\n            direction        = \"ANY\"\n            source_port      = \"ANY\"\n            source           = stateful_rule.value\n          }\n          rule_option {\n            keyword  = \"sid\"\n            settings = [\"1\"]\n          }\n        }\n      }\n    }\n  }\n\n  tags = {\n    Name = \"permit HTTP from source\"\n  }\n}\n\nlocals {\n  ips = [\"1.1.1.1/32\", \"1.0.0.1/32\"]\n}"
            },
            {
                "name": "Stateful Inspection for blocking packets from going to an intended destination",
                "code_block": "resource \"aws_networkfirewall_rule_group\" \"example\" {\n  capacity = 100\n  name     = \"example\"\n  type     = \"STATEFUL\"\n  rule_group {\n    rules_source {\n      stateful_rule {\n        action = \"DROP\"\n        header {\n          destination      = \"124.1.1.24/32\"\n          destination_port = 53\n          direction        = \"ANY\"\n          protocol         = \"TCP\"\n          source           = \"1.2.3.4/32\"\n          source_port      = 53\n        }\n        rule_option {\n          keyword  = \"sid\"\n          settings = [\"1\"]\n        }\n      }\n    }\n  }\n\n  tags = {\n    Tag1 = \"Value1\"\n    Tag2 = \"Value2\"\n  }\n}"
            },
            {
                "name": "Stateful Inspection from rules specifications defined in Suricata flat format",
                "code_block": "resource \"aws_networkfirewall_rule_group\" \"example\" {\n  capacity = 100\n  name     = \"example\"\n  type     = \"STATEFUL\"\n  rules    = file(\"example.rules\")\n\n  tags = {\n    Tag1 = \"Value1\"\n    Tag2 = \"Value2\"\n  }\n}"
            },
            {
                "name": "Stateful Inspection from rule group specifications using rule variables and Suricata format rules",
                "code_block": "resource \"aws_networkfirewall_rule_group\" \"example\" {\n  capacity = 100\n  name     = \"example\"\n  type     = \"STATEFUL\"\n  rule_group {\n    rule_variables {\n      ip_sets {\n        key = \"WEBSERVERS_HOSTS\"\n        ip_set {\n          definition = [\"10.0.0.0/16\", \"10.0.1.0/24\", \"192.168.0.0/16\"]\n        }\n      }\n      ip_sets {\n        key = \"EXTERNAL_HOST\"\n        ip_set {\n          definition = [\"1.2.3.4/32\"]\n        }\n      }\n      port_sets {\n        key = \"HTTP_PORTS\"\n        port_set {\n          definition = [\"443\", \"80\"]\n        }\n      }\n    }\n    rules_source {\n      rules_string = file(\"suricata_rules_file\")\n    }\n  }\n  tags = {\n    Tag1 = \"Value1\"\n    Tag2 = \"Value2\"\n  }\n}"
            },
            {
                "name": "Stateless Inspection with a Custom Action",
                "code_block": "resource \"aws_networkfirewall_rule_group\" \"example\" {\n  description = \"Stateless Rate Limiting Rule\"\n  capacity    = 100\n  name        = \"example\"\n  type        = \"STATELESS\"\n  rule_group {\n    rules_source {\n      stateless_rules_and_custom_actions {\n        custom_action {\n          action_definition {\n            publish_metric_action {\n              dimension {\n                value = \"2\"\n              }\n            }\n          }\n          action_name = \"ExampleMetricsAction\"\n        }\n        stateless_rule {\n          priority = 1\n          rule_definition {\n            actions = [\"aws:pass\", \"ExampleMetricsAction\"]\n            match_attributes {\n              source {\n                address_definition = \"1.2.3.4/32\"\n              }\n              source_port {\n                from_port = 443\n                to_port   = 443\n              }\n              destination {\n                address_definition = \"124.1.1.5/32\"\n              }\n              destination_port {\n                from_port = 443\n                to_port   = 443\n              }\n              protocols = [6]\n              tcp_flag {\n                flags = [\"SYN\"]\n                masks = [\"SYN\", \"ACK\"]\n              }\n            }\n          }\n        }\n      }\n    }\n  }\n\n  tags = {\n    Tag1 = \"Value1\"\n    Tag2 = \"Value2\"\n  }\n}"
            },
            {
                "name": "IP Set References to the Rule Group",
                "code_block": "resource \"aws_networkfirewall_rule_group\" \"example\" {\n  capacity = 100\n  name     = \"example\"\n  type     = \"STATEFUL\"\n  rule_group {\n    rules_source {\n      rules_source_list {\n        generated_rules_type = \"DENYLIST\"\n        target_types         = [\"HTTP_HOST\"]\n        targets              = [\"test.example.com\"]\n      }\n    }\n    reference_sets {\n      ip_set_references {\n        key = \"example\"\n        ip_set_reference {\n          reference_arn = aws_ec2_managed_prefix_list.this.arn\n        }\n      }\n    }\n  }\n\n  tags = {\n    Tag1 = \"Value1\"\n    Tag2 = \"Value2\"\n  }\n}"
            },
            {
                "name": "Example with S3 as source for the suricata rules",
                "code_block": "\ndata \"aws_s3_object\" \"suricata_rules\" {\n  bucket = aws_s3_bucket.suricata_rules.id\n  key    = \"rules/custom.rules\"\n}\n\nresource \"aws_networkfirewall_rule_group\" \"s3_rules_example\" {\n  capacity = 1000\n  name     = \"my-terraform-s3-rules\"\n  type     = \"STATEFUL\"\n\n  rule_group {\n    rule_variables {\n      ip_sets {\n        key = \"HOME_NET\"\n        ip_set {\n          definition = [\"10.0.0.0/16\", \"192.168.0.0/16\", \"172.16.0.0/12\"]\n        }\n      }\n      port_sets {\n        key = \"HTTP_PORTS\"\n        port_set {\n          definition = [\"443\", \"80\"]\n        }\n      }\n    }\n\n    rules_source {\n      rules_string = data.aws_s3_object.suricata_rules.body\n    }\n  }\n\n  tags = {\n    ManagedBy = \"terraform\"\n  }\n\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true },
            { name: 'type', label: 'Type', type: 'select', required: true, options: ['STATELESS', 'STATEFUL'], defaultValue: 'STATELESS', description: 'Whether the rule group is stateless (containing stateless rules) or stateful (containing stateful rules). Valid values include: `STATEFUL` or `STATELESS`.' },
            { name: 'capacity', label: 'Capacity', type: 'number', required: true, defaultValue: 100 },
            { name: 'rule_group', label: 'Rule Group', type: 'string', required: true, description: 'JSON object' }
        ]
    },
    'aws-cloud-map': {
        type: 'aws-cloud-map',
        label: 'Cloud Map',
        category: 'Network',
        service: 'Network',
        icon: 'aws-cloud-map',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-s3-glacier': {
        type: 'aws-s3-glacier',
        label: 'S3 Glacier',
        category: 'Storage',
        service: 'S3',
        icon: 'aws-s3-glacier',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-efs': {
        type: 'aws-efs',
        label: 'Elastic File System',
        category: 'Storage',
        service: 'S3',
        icon: 'aws-efs',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-fsx': {
        type: 'aws-fsx',
        label: 'FSx',
        category: 'Fsx',
        service: 'Fsx',
        icon: 'aws-fsx',
        color: '#667eea',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/fsx_windows_file_system',
        examples: [
            {
                "name": "Using AWS Directory Service",
                "code_block": "resource \"aws_fsx_windows_file_system\" \"example\" {\n  active_directory_id = aws_directory_service_directory.example.id\n  kms_key_id          = aws_kms_key.example.arn\n  storage_capacity    = 32\n  subnet_ids          = [aws_subnet.example.id]\n  throughput_capacity = 32\n}"
            },
            {
                "name": "Using a Self-Managed Microsoft Active Directory",
                "code_block": "resource \"aws_fsx_windows_file_system\" \"example\" {\n  kms_key_id          = aws_kms_key.example.arn\n  storage_capacity    = 32\n  subnet_ids          = [aws_subnet.example.id]\n  throughput_capacity = 32\n\n  self_managed_active_directory {\n    dns_ips     = [\"10.0.0.111\", \"10.0.0.222\"]\n    domain_name = \"corp.example.com\"\n    password    = \"avoid-plaintext-passwords\"\n    username    = \"Admin\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-storage-gateway': {
        type: 'aws-storage-gateway',
        label: 'Storage Gateway',
        category: 'Storage',
        service: 'S3',
        icon: 'aws-storage-gateway',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-backup': {
        type: 'aws-backup',
        label: 'Backup',
        category: 'Storage',
        service: 'S3',
        icon: 'aws-backup',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-datasync': {
        type: 'aws-datasync',
        label: 'DataSync',
        category: 'Storage',
        service: 'S3',
        icon: 'aws-datasync',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },

    // Analytics
    'aws-quicksight-dashboard': {
        type: 'aws-quicksight-dashboard',
        label: 'QuickSight Dashboard',
        category: 'Quicksight',
        service: 'Quicksight',
        icon: 'aws-quicksight',
        color: '#ec4899',
        subTypes: [
            'aws-quicksight-dashboard',
            'aws-quicksight-user',
            'aws-quicksight-group',
            'aws-quicksight-analysis',
            'aws-quicksight-dataset',
            'aws-quicksight-data-source',
            'aws-quicksight-folder',
            'aws-quicksight-template',
            'aws-quicksight-theme',
            'aws-quicksight-vpc-connection'
        ],
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/quicksight_dashboard',
        examples: [
            {
                "name": "From Source Template",
                "code_block": "resource \"aws_quicksight_dashboard\" \"example\" {\n  dashboard_id        = \"example-id\"\n  name                = \"example-name\"\n  version_description = \"version\"\n  source_entity {\n    source_template {\n      arn = aws_quicksight_template.source.arn\n      data_set_references {\n        data_set_arn         = aws_quicksight_data_set.dataset.arn\n        data_set_placeholder = \"1\"\n      }\n    }\n  }\n}"
            },
            {
                "name": "With Definition",
                "code_block": "resource \"aws_quicksight_dashboard\" \"example\" {\n  dashboard_id        = \"example-id\"\n  name                = \"example-name\"\n  version_description = \"version\"\n  definition {\n    data_set_identifiers_declarations {\n      data_set_arn = aws_quicksight_data_set.dataset.arn\n      identifier   = \"1\"\n    }\n    sheets {\n      title    = \"Example\"\n      sheet_id = \"Example1\"\n      visuals {\n        line_chart_visual {\n          visual_id = \"LineChart\"\n          title {\n            format_text {\n              plain_text = \"Line Chart Example\"\n            }\n          }\n          chart_configuration {\n            field_wells {\n              line_chart_aggregated_field_wells {\n                category {\n                  categorical_dimension_field {\n                    field_id = \"1\"\n                    column {\n                      data_set_identifier = \"1\"\n                      column_name         = \"Column1\"\n                    }\n                  }\n                }\n                values {\n                  categorical_measure_field {\n                    field_id = \"2\"\n                    column {\n                      data_set_identifier = \"1\"\n                      column_name         = \"Column1\"\n                    }\n                    aggregation_function = \"COUNT\"\n                  }\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'dashboard_id', label: 'Dashboard ID', type: 'string', required: true },
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Display name for the dashboard.' },
            { name: 'version_description', label: 'Version Description', type: 'string', required: true, description: 'A description of the current dashboard version being created/updated.' },
            { name: 'definition', label: 'Definition', type: 'string', required: false, description: 'JSON definition' }
        ]
    },
    'aws-quicksight-user': {
        type: 'aws-quicksight-user',
        label: 'QuickSight User',
        category: 'Quicksight',
        service: 'Quicksight',
        icon: 'aws-quicksight',
        color: '#ec4899',
        subTypes: [
            'aws-quicksight-dashboard',
            'aws-quicksight-user',
            'aws-quicksight-group',
            'aws-quicksight-analysis',
            'aws-quicksight-dataset',
            'aws-quicksight-data-source',
            'aws-quicksight-folder',
            'aws-quicksight-template',
            'aws-quicksight-theme',
            'aws-quicksight-vpc-connection'
        ],
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/quicksight_user',
        examples: [
            {
                "name": "Create User With IAM Identity Type Using an IAM Role",
                "code_block": "resource \"aws_quicksight_user\" \"example\" {\n  email         = \"author1@example.com\"\n  identity_type = \"IAM\"\n  user_role     = \"AUTHOR\"\n  iam_arn       = \"arn:aws:iam::123456789012:role/AuthorRole\"\n  session_name  = \"author1\"\n}"
            },
            {
                "name": "Create User With IAM Identity Type Using an IAM User",
                "code_block": "resource \"aws_quicksight_user\" \"example\" {\n  email         = \"authorpro1@example.com\"\n  identity_type = \"IAM\"\n  user_role     = \"AUTHOR_PRO\"\n  iam_arn       = \"arn:aws:iam::123456789012:user/authorpro1\"\n}"
            },
            {
                "name": "Create User With QuickSight Identity Type in Non-Default Namespace",
                "code_block": "resource \"aws_quicksight_user\" \"example\" {\n  email         = \"reader1@example.com\"\n  identity_type = \"QUICKSIGHT\"\n  user_role     = \"READER\"\n  namespace     = \"example\"\n  user_name     = \"reader1\"\n}"
            }
        ],
        fields: [
            { name: 'user_name', label: 'User Name', type: 'string', required: true, description: 'Amazon QuickSight user name that you want to create for the user you are registering. Required only for users with an identity type of `QUICKSIGHT`.' },
            { name: 'email', label: 'Email', type: 'string', required: true, description: 'Email address of the user that you want to register.' },
            { name: 'user_role', label: 'User Role', type: 'select', required: true, options: ['ADMIN', 'AUTHOR', 'READER', 'RESTRICTED_AUTHOR', 'RESTRICTED_READER'], defaultValue: 'READER', description: 'Amazon QuickSight role for the user. Valid values: `READER`, `AUTHOR`, `ADMIN`, `READER_PRO`, `AUTHOR_PRO`, `ADMIN_PRO`, `RESTRICTED_AUTHOR`, `RESTRICTED_READER`.' },
            { name: 'identity_type', label: 'Identity Type', type: 'select', required: true, options: ['IAM', 'QUICKSIGHT'], defaultValue: 'QUICKSIGHT', description: 'Identity type that your Amazon QuickSight account uses to manage the identity of users. Valid values: `IAM`, `QUICKSIGHT`, `IAM_IDENTITY_CENTER`.' }
        ]
    },
    'aws-quicksight-group': {
        type: 'aws-quicksight-group',
        label: 'QuickSight Group',
        category: 'Quicksight',
        service: 'Quicksight',
        icon: 'aws-quicksight',
        color: '#ec4899',
        subTypes: [
            'aws-quicksight-dashboard',
            'aws-quicksight-user',
            'aws-quicksight-group',
            'aws-quicksight-analysis',
            'aws-quicksight-dataset',
            'aws-quicksight-data-source',
            'aws-quicksight-folder',
            'aws-quicksight-template',
            'aws-quicksight-theme',
            'aws-quicksight-vpc-connection'
        ],
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/quicksight_group',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_quicksight_group\" \"example\" {\n  group_name = \"tf-example\"\n}"
            }
        ],
        fields: [
            { name: 'group_name', label: 'Group Name', type: 'string', required: true, description: 'A name for the group.' },
            { name: 'description', label: 'Description', type: 'string', required: false, description: 'A description for the group.' }
        ]
    },
    'aws-quicksight-analysis': {
        type: 'aws-quicksight-analysis',
        label: 'QuickSight Analysis',
        category: 'Quicksight',
        service: 'Quicksight',
        icon: 'aws-quicksight',
        color: '#ec4899',
        subTypes: [
            'aws-quicksight-dashboard',
            'aws-quicksight-user',
            'aws-quicksight-group',
            'aws-quicksight-analysis',
            'aws-quicksight-dataset',
            'aws-quicksight-data-source',
            'aws-quicksight-folder',
            'aws-quicksight-template',
            'aws-quicksight-theme',
            'aws-quicksight-vpc-connection'
        ],
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/quicksight_analysis',
        examples: [
            {
                "name": "From Source Template",
                "code_block": "resource \"aws_quicksight_analysis\" \"example\" {\n  analysis_id = \"example-id\"\n  name        = \"example-name\"\n  source_entity {\n    source_template {\n      arn = aws_quicksight_template.source.arn\n      data_set_references {\n        data_set_arn         = aws_quicksight_data_set.dataset.arn\n        data_set_placeholder = \"1\"\n      }\n    }\n  }\n}"
            },
            {
                "name": "With Definition",
                "code_block": "resource \"aws_quicksight_analysis\" \"example\" {\n  analysis_id = \"example-id\"\n  name        = \"example-name\"\n  definition {\n    data_set_identifiers_declarations {\n      data_set_arn = aws_quicksight_data_set.dataset.arn\n      identifier   = \"1\"\n    }\n    sheets {\n      title    = \"Example\"\n      sheet_id = \"Example1\"\n      visuals {\n        line_chart_visual {\n          visual_id = \"LineChart\"\n          title {\n            format_text {\n              plain_text = \"Line Chart Example\"\n            }\n          }\n          chart_configuration {\n            field_wells {\n              line_chart_aggregated_field_wells {\n                category {\n                  categorical_dimension_field {\n                    field_id = \"1\"\n                    column {\n                      data_set_identifier = \"1\"\n                      column_name         = \"Column1\"\n                    }\n                  }\n                }\n                values {\n                  categorical_measure_field {\n                    field_id = \"2\"\n                    column {\n                      data_set_identifier = \"1\"\n                      column_name         = \"Column1\"\n                    }\n                    aggregation_function = \"COUNT\"\n                  }\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'analysis_id', label: 'Analysis ID', type: 'string', required: true },
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Display name for the analysis.' },
            { name: 'theme_arn', label: 'Theme ARN', type: 'string', required: false, description: 'The Amazon Resource Name (ARN) of the theme that is being used for this analysis. The theme ARN must exist in the same AWS account where you create the analysis.' }
        ]
    },
    'aws-quicksight-dataset': {
        type: 'aws-quicksight-dataset',
        label: 'QuickSight Dataset',
        category: 'Quicksight',
        service: 'Quicksight',
        icon: 'aws-quicksight',
        color: '#ec4899',
        subTypes: [
            'aws-quicksight-dashboard',
            'aws-quicksight-user',
            'aws-quicksight-group',
            'aws-quicksight-analysis',
            'aws-quicksight-dataset',
            'aws-quicksight-data-source',
            'aws-quicksight-folder',
            'aws-quicksight-template',
            'aws-quicksight-theme',
            'aws-quicksight-vpc-connection'
        ],
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/quicksight_data_set',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_quicksight_data_set\" \"example\" {\n  data_set_id = \"example-id\"\n  name        = \"example-name\"\n  import_mode = \"SPICE\"\n\n  physical_table_map {\n    physical_table_map_id = \"example-id\"\n    s3_source {\n      data_source_arn = aws_quicksight_data_source.example.arn\n      input_columns {\n        name = \"Column1\"\n        type = \"STRING\"\n      }\n      upload_settings {\n        format = \"JSON\"\n      }\n    }\n  }\n}"
            },
            {
                "name": "With Column Level Permission Rules",
                "code_block": "resource \"aws_quicksight_data_set\" \"example\" {\n  data_set_id = \"example-id\"\n  name        = \"example-name\"\n  import_mode = \"SPICE\"\n\n  physical_table_map {\n    physical_table_map_id = \"example-id\"\n    s3_source {\n      data_source_arn = aws_quicksight_data_source.example.arn\n      input_columns {\n        name = \"Column1\"\n        type = \"STRING\"\n      }\n      upload_settings {\n        format = \"JSON\"\n      }\n    }\n  }\n  column_level_permission_rules {\n    column_names = [\"Column1\"]\n    principals   = [aws_quicksight_user.example.arn]\n  }\n}"
            },
            {
                "name": "With Field Folders",
                "code_block": "resource \"aws_quicksight_data_set\" \"example\" {\n  data_set_id = \"example-id\"\n  name        = \"example-name\"\n  import_mode = \"SPICE\"\n\n  physical_table_map {\n    physical_table_map_id = \"example-id\"\n    s3_source {\n      data_source_arn = aws_quicksight_data_source.example.arn\n      input_columns {\n        name = \"Column1\"\n        type = \"STRING\"\n      }\n      upload_settings {\n        format = \"JSON\"\n      }\n    }\n  }\n  field_folders {\n    field_folders_id = \"example-id\"\n    columns          = [\"Column1\"]\n    description      = \"example description\"\n  }\n}"
            },
            {
                "name": "With Permissions",
                "code_block": "resource \"aws_quicksight_data_set\" \"example\" {\n  data_set_id = \"example-id\"\n  name        = \"example-name\"\n  import_mode = \"SPICE\"\n\n  physical_table_map {\n    physical_table_map_id = \"example-id\"\n    s3_source {\n      data_source_arn = aws_quicksight_data_source.example.arn\n      input_columns {\n        name = \"Column1\"\n        type = \"STRING\"\n      }\n      upload_settings {\n        format = \"JSON\"\n      }\n    }\n  }\n  permissions {\n    actions = [\n      \"quicksight:DescribeDataSet\",\n      \"quicksight:DescribeDataSetPermissions\",\n      \"quicksight:PassDataSet\",\n      \"quicksight:DescribeIngestion\",\n      \"quicksight:ListIngestions\",\n    ]\n    principal = aws_quicksight_user.example.arn\n  }\n}"
            },
            {
                "name": "With Row Level Permission Tag Configuration",
                "code_block": "resource \"aws_quicksight_data_set\" \"example\" {\n  data_set_id = \"example-id\"\n  name        = \"example-name\"\n  import_mode = \"SPICE\"\n\n  physical_table_map {\n    physical_table_map_id = \"example-id\"\n    s3_source {\n      data_source_arn = aws_quicksight_data_source.example.arn\n      input_columns {\n        name = \"Column1\"\n        type = \"STRING\"\n      }\n      upload_settings {\n        format = \"JSON\"\n      }\n    }\n  }\n  row_level_permission_tag_configuration {\n    status = \"ENABLED\"\n    tag_rules {\n      column_name               = \"Column1\"\n      tag_key                   = \"tagkey\"\n      match_all_value           = \"*\"\n      tag_multi_value_delimiter = \",\"\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'data_set_id', label: 'Dataset ID', type: 'string', required: true },
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Display name for the dataset.' },
            { name: 'import_mode', label: 'Import Mode', type: 'select', required: true, options: ['SPICE', 'DIRECT_QUERY'], defaultValue: 'SPICE', description: 'Indicates whether you want to import the data into SPICE. Valid values are `SPICE` and `DIRECT_QUERY`.' }
        ]
    },
    'aws-quicksight-data-source': {
        type: 'aws-quicksight-data-source',
        label: 'QuickSight Data Source',
        category: 'Quicksight',
        service: 'Quicksight',
        icon: 'aws-quicksight',
        color: '#ec4899',
        subTypes: [
            'aws-quicksight-dashboard',
            'aws-quicksight-user',
            'aws-quicksight-group',
            'aws-quicksight-analysis',
            'aws-quicksight-dataset',
            'aws-quicksight-data-source',
            'aws-quicksight-folder',
            'aws-quicksight-template',
            'aws-quicksight-theme',
            'aws-quicksight-vpc-connection'
        ],
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/quicksight_data_source',
        examples: [
            {
                "name": "S3 Data Source",
                "code_block": "resource \"aws_quicksight_data_source\" \"default\" {\n  data_source_id = \"example-id\"\n  name           = \"My Cool Data in S3\"\n\n  parameters {\n    s3 {\n      manifest_file_location {\n        bucket = \"my-bucket\"\n        key    = \"path/to/manifest.json\"\n      }\n    }\n  }\n\n  type = \"S3\"\n}"
            },
            {
                "name": "S3 Data Source with IAM Role ARN",
                "code_block": "data \"aws_caller_identity\" \"current\" {}\ndata \"aws_partition\" \"current\" {}\ndata \"aws_region\" \"current\" {}\n\nresource \"aws_s3_bucket\" \"example\" {\n}\n\nresource \"aws_s3_object\" \"example\" {\n  bucket = aws_s3_bucket.example.bucket\n  key    = \"manifest.json\"\n  content = jsonencode({\n    fileLocations = [\n      {\n        URIPrefixes = [\n          \"https://${aws_s3_bucket.example.id}.s3-${data.aws_region.current.region}.${data.aws_partition.current.dns_suffix}\"\n        ]\n      }\n    ]\n    globalUploadSettings = {\n      format         = \"CSV\"\n      delimiter      = \",\"\n      textqualifier  = \"\\\"\"\n      containsHeader = true\n    }\n  })\n}\n\nresource \"aws_iam_role\" \"example\" {\n  name = \"example\"\n\n  assume_role_policy = jsonencode({\n    Version = \"2012-10-17\",\n    Statement = [\n      {\n        Action = \"sts:AssumeRole\"\n        Effect = \"Allow\"\n        Principal = {\n          Service = \"quicksight.amazonaws.com\"\n        }\n        Condition = {\n          StringEquals = {\n            \"aws:SourceAccount\" = data.aws_caller_identity.current.account_id\n          }\n        }\n      }\n    ]\n  })\n}\n\nresource \"aws_iam_policy\" \"example\" {\n  name        = \"example\"\n  description = \"Policy to allow QuickSight access to S3 bucket\"\n\n  policy = jsonencode({\n    Version = \"2012-10-17\",\n    Statement = [\n      {\n        Action   = [\"s3:GetObject\"],\n        Effect   = \"Allow\",\n        Resource = \"${aws_s3_bucket.example.arn}/${aws_s3_object.example.key}\"\n      },\n      {\n        Action   = [\"s3:ListBucket\"],\n        Effect   = \"Allow\",\n        Resource = aws_s3_bucket.example.arn\n      }\n    ]\n  })\n}\n\nresource \"aws_iam_role_policy_attachment\" \"example\" {\n  policy_arn = aws_iam_policy.example.arn\n  role       = aws_iam_role.example.name\n}\n\nresource \"aws_quicksight_data_source\" \"example\" {\n  data_source_id = \"example-id\"\n  name           = \"manifest in S3\"\n\n  parameters {\n    s3 {\n      manifest_file_location {\n        bucket = aws_s3_bucket.example.bucket\n        key    = aws_s3_object.example.key\n      }\n      role_arn = aws_iam_role.example.arn\n    }\n  }\n\n  type = \"S3\"\n}"
            }
        ],
        fields: [
            { name: 'data_source_id', label: 'Data Source ID', type: 'string', required: true },
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'A name for the data source, maximum of 128 characters.' },
            { name: 'type', label: 'Type', type: 'select', required: true, options: ['ADOBE_ANALYTICS', 'AMAZON_ELASTICSEARCH', 'ATHENA', 'AURORA', 'AURORA_POSTGRESQL', 'AWS_IOT_ANALYTICS', 'GITHUB', 'JIRA', 'MARIADB', 'MYSQL', 'ORACLE', 'POSTGRESQL', 'PRESTO', 'REDSHIFT', 'S3', 'SALESFORCE', 'SERVICENOW', 'SNOWFLAKE', 'SPARK', 'SQLSERVER', 'TERADATA', 'TWITTER'], defaultValue: 'S3', description: 'The type of the data source. See the [AWS Documentation](https://docs.aws.amazon.com/quicksight/latest/APIReference/API_CreateDataSource.html#QS-CreateDataSource-request-Type) for the complete list of valid values.' }
        ]
    },
    'aws-quicksight-folder': {
        type: 'aws-quicksight-folder',
        label: 'QuickSight Folder',
        category: 'Quicksight',
        service: 'Quicksight',
        icon: 'aws-quicksight',
        color: '#ec4899',
        subTypes: [
            'aws-quicksight-dashboard',
            'aws-quicksight-user',
            'aws-quicksight-group',
            'aws-quicksight-analysis',
            'aws-quicksight-dataset',
            'aws-quicksight-data-source',
            'aws-quicksight-folder',
            'aws-quicksight-template',
            'aws-quicksight-theme',
            'aws-quicksight-vpc-connection'
        ],
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/quicksight_folder',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_quicksight_folder\" \"example\" {\n  folder_id = \"example-id\"\n  name      = \"example-name\"\n}"
            },
            {
                "name": "With Permissions",
                "code_block": "resource \"aws_quicksight_folder\" \"example\" {\n  folder_id = \"example-id\"\n  name      = \"example-name\"\n\n  permissions {\n    actions = [\n      \"quicksight:CreateFolder\",\n      \"quicksight:DescribeFolder\",\n      \"quicksight:UpdateFolder\",\n      \"quicksight:DeleteFolder\",\n      \"quicksight:CreateFolderMembership\",\n      \"quicksight:DeleteFolderMembership\",\n      \"quicksight:DescribeFolderPermissions\",\n      \"quicksight:UpdateFolderPermissions\",\n    ]\n    principal = aws_quicksight_user.example.arn\n  }\n}"
            },
            {
                "name": "With Parent Folder",
                "code_block": "resource \"aws_quicksight_folder\" \"parent\" {\n  folder_id = \"parent-id\"\n  name      = \"parent-name\"\n}\n\nresource \"aws_quicksight_folder\" \"example\" {\n  folder_id = \"example-id\"\n  name      = \"example-name\"\n\n  parent_folder_arn = aws_quicksight_folder.parent.arn\n}"
            }
        ],
        fields: [
            { name: 'folder_id', label: 'Folder ID', type: 'string', required: true },
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Display name for the folder.' }
        ]
    },
    'aws-quicksight-template': {
        type: 'aws-quicksight-template',
        label: 'QuickSight Template',
        category: 'Quicksight',
        service: 'Quicksight',
        icon: 'aws-quicksight',
        color: '#ec4899',
        subTypes: [
            'aws-quicksight-dashboard',
            'aws-quicksight-user',
            'aws-quicksight-group',
            'aws-quicksight-analysis',
            'aws-quicksight-dataset',
            'aws-quicksight-data-source',
            'aws-quicksight-folder',
            'aws-quicksight-template',
            'aws-quicksight-theme',
            'aws-quicksight-vpc-connection'
        ],
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/quicksight_template',
        examples: [
            {
                "name": "From Source Template",
                "code_block": "resource \"aws_quicksight_template\" \"example\" {\n  template_id         = \"example-id\"\n  name                = \"example-name\"\n  version_description = \"version\"\n  source_entity {\n    source_template {\n      arn = aws_quicksight_template.source.arn\n    }\n  }\n}"
            },
            {
                "name": "With Definition",
                "code_block": "resource \"aws_quicksight_template\" \"example\" {\n  template_id         = \"example-id\"\n  name                = \"example-name\"\n  version_description = \"version\"\n  definition {\n    data_set_configuration {\n      data_set_schema {\n        column_schema_list {\n          name      = \"Column1\"\n          data_type = \"STRING\"\n        }\n        column_schema_list {\n          name      = \"Column2\"\n          data_type = \"INTEGER\"\n        }\n      }\n      placeholder = \"1\"\n    }\n    sheets {\n      title    = \"Test\"\n      sheet_id = \"Test1\"\n      visuals {\n        bar_chart_visual {\n          visual_id = \"BarChart\"\n          chart_configuration {\n            field_wells {\n              bar_chart_aggregated_field_wells {\n                category {\n                  categorical_dimension_field {\n                    field_id = \"1\"\n                    column {\n                      column_name         = \"Column1\"\n                      data_set_identifier = \"1\"\n                    }\n                  }\n                }\n                values {\n                  numerical_measure_field {\n                    field_id = \"2\"\n                    column {\n                      column_name         = \"Column2\"\n                      data_set_identifier = \"1\"\n                    }\n                    aggregation_function {\n                      simple_numerical_aggregation = \"SUM\"\n                    }\n                  }\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'template_id', label: 'Template ID', type: 'string', required: true },
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Display name for the template.' },
            { name: 'version_description', label: 'Version Description', type: 'string', required: true, description: 'A description of the current template version being created/updated.' }
        ]
    },
    'aws-quicksight-theme': {
        type: 'aws-quicksight-theme',
        label: 'QuickSight Theme',
        category: 'Quicksight',
        service: 'Quicksight',
        icon: 'aws-quicksight',
        color: '#ec4899',
        subTypes: [
            'aws-quicksight-dashboard',
            'aws-quicksight-user',
            'aws-quicksight-group',
            'aws-quicksight-analysis',
            'aws-quicksight-dataset',
            'aws-quicksight-data-source',
            'aws-quicksight-folder',
            'aws-quicksight-template',
            'aws-quicksight-theme',
            'aws-quicksight-vpc-connection'
        ],
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/quicksight_theme',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_quicksight_theme\" \"example\" {\n  theme_id = \"example\"\n  name     = \"example\"\n\n  base_theme_id = \"MIDNIGHT\"\n\n  configuration {\n    data_color_palette {\n      colors = [\n        \"#FFFFFF\",\n        \"#111111\",\n        \"#222222\",\n        \"#333333\",\n        \"#444444\",\n        \"#555555\",\n        \"#666666\",\n        \"#777777\",\n        \"#888888\",\n        \"#999999\"\n      ]\n      empty_fill_color = \"#FFFFFF\"\n      min_max_gradient = [\n        \"#FFFFFF\",\n        \"#111111\",\n      ]\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'theme_id', label: 'Theme ID', type: 'string', required: true },
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Display name of the theme.' },
            { name: 'base_theme_id', label: 'Base Theme ID', type: 'string', required: true, defaultValue: 'MIDNIGHT', description: 'The ID of the theme that a custom theme will inherit from. All themes inherit from one of the starting themes defined by Amazon QuickSight. For a list of the starting themes, use ListThemes or choose Themes from within an analysis.' }
        ]
    },
    'aws-quicksight-vpc-connection': {
        type: 'aws-quicksight-vpc-connection',
        label: 'QuickSight VPC Connection',
        category: 'Quicksight',
        service: 'Quicksight',
        icon: 'aws-quicksight',
        color: '#ec4899',
        subTypes: [
            'aws-quicksight-dashboard',
            'aws-quicksight-user',
            'aws-quicksight-group',
            'aws-quicksight-analysis',
            'aws-quicksight-dataset',
            'aws-quicksight-data-source',
            'aws-quicksight-folder',
            'aws-quicksight-template',
            'aws-quicksight-theme',
            'aws-quicksight-vpc-connection'
        ],
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/quicksight_vpc_connection',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "\nresource \"aws_iam_role\" \"vpc_connection_role\" {\n  assume_role_policy = jsonencode({\n    Version = \"2012-10-17\"\n    Statement = [\n      {\n        Effect = \"Allow\"\n        Action = \"sts:AssumeRole\"\n        Principal = {\n          Service = \"quicksight.amazonaws.com\"\n        }\n      }\n    ]\n  })\n  inline_policy {\n    name = \"QuickSightVPCConnectionRolePolicy\"\n    policy = jsonencode({\n      Version = \"2012-10-17\"\n      Statement = [\n        {\n          Effect = \"Allow\"\n          Action = [\n            \"ec2:CreateNetworkInterface\",\n            \"ec2:ModifyNetworkInterfaceAttribute\",\n            \"ec2:DeleteNetworkInterface\",\n            \"ec2:DescribeSubnets\",\n            \"ec2:DescribeSecurityGroups\"\n          ]\n          Resource = [\"*\"]\n        }\n      ]\n    })\n  }\n}\n\nresource \"aws_quicksight_vpc_connection\" \"example\" {\n  vpc_connection_id  = \"example-connection-id\"\n  name               = \"Example Connection\"\n  role_arn           = aws_iam_role.vpc_connection_role.arn\n  security_group_ids = [\"sg-00000000000000000\"]\n  subnet_ids = [\n    \"subnet-00000000000000000\",\n    \"subnet-00000000000000001\",\n  ]\n}"
            }
        ],
        fields: [
            { name: 'vpc_connection_id', label: 'VPC Connection ID', type: 'string', required: true, description: 'The ID of the VPC connection.' },
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The display name for the VPC connection.' },
            { name: 'role_arn', label: 'Role ARN', type: 'string', required: true, description: 'The IAM role to associate with the VPC connection.' },
            { name: 'security_group_ids', label: 'Security Group IDs', type: 'string', required: true, description: 'List of security group IDs' },
            { name: 'subnet_ids', label: 'Subnet IDs', type: 'string', required: true, description: 'List of subnet IDs' }
        ]
    },
    'aws-elasticache-cluster': {
        type: 'aws-elasticache-cluster',
        label: 'ElastiCache Cluster',
        category: 'Elasticache',
        service: 'Elasticache',
        icon: 'aws-elasticache',
        color: '#667eea',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/elasticache_cluster',
        examples: [
            {
                "name": "Memcached Cluster",
                "code_block": "resource \"aws_elasticache_cluster\" \"example\" {\n  cluster_id           = \"cluster-example\"\n  engine               = \"memcached\"\n  node_type            = \"cache.m4.large\"\n  num_cache_nodes      = 2\n  parameter_group_name = \"default.memcached1.4\"\n  port                 = 11211\n}"
            },
            {
                "name": "Redis Instance",
                "code_block": "resource \"aws_elasticache_cluster\" \"example\" {\n  cluster_id           = \"cluster-example\"\n  engine               = \"redis\"\n  node_type            = \"cache.m4.large\"\n  num_cache_nodes      = 1\n  parameter_group_name = \"default.redis3.2\"\n  engine_version       = \"3.2.10\"\n  port                 = 6379\n}"
            },
            {
                "name": "Redis Cluster Mode Disabled Read Replica Instance",
                "code_block": "resource \"aws_elasticache_cluster\" \"replica\" {\n  cluster_id           = \"cluster-example\"\n  replication_group_id = aws_elasticache_replication_group.example.id\n}"
            },
            {
                "name": "Redis Log Delivery configuration",
                "code_block": "resource \"aws_elasticache_cluster\" \"test\" {\n  cluster_id        = \"mycluster\"\n  engine            = \"redis\"\n  node_type         = \"cache.t3.micro\"\n  num_cache_nodes   = 1\n  port              = 6379\n  apply_immediately = true\n  log_delivery_configuration {\n    destination      = aws_cloudwatch_log_group.example.name\n    destination_type = \"cloudwatch-logs\"\n    log_format       = \"text\"\n    log_type         = \"slow-log\"\n  }\n  log_delivery_configuration {\n    destination      = aws_kinesis_firehose_delivery_stream.example.name\n    destination_type = \"kinesis-firehose\"\n    log_format       = \"json\"\n    log_type         = \"engine-log\"\n  }\n}"
            },
            {
                "name": "Elasticache Cluster in Outpost",
                "code_block": "data \"aws_outposts_outposts\" \"example\" {}\n\ndata \"aws_outposts_outpost\" \"example\" {\n  id = tolist(data.aws_outposts_outposts.example.ids)[0]\n}\n\nresource \"aws_vpc\" \"example\" {\n  cidr_block = \"10.0.0.0/16\"\n}\n\nresource \"aws_subnet\" \"example\" {\n  vpc_id     = aws_vpc.example.id\n  cidr_block = \"10.0.1.0/24\"\n\n  tags = {\n    Name = \"my-subnet\"\n  }\n}\n\nresource \"aws_elasticache_subnet_group\" \"example\" {\n  name       = \"my-cache-subnet\"\n  subnet_ids = [aws_subnet.example.id]\n}\n\nresource \"aws_elasticache_cluster\" \"example\" {\n  cluster_id = \"cluster-example\"\n  # Note that ElastiCache for Outposts only supports `single-outpost` currently\n  outpost_mode          = \"single-outpost\"\n  preferred_outpost_arn = data.aws_outposts_outpost.example.arn\n  engine                = \"memcached\"\n  # Note that ElastiCache for Outposts only supports M5 and R5 node families currently\n  node_type            = \"cache.r5.large\"\n  num_cache_nodes      = 2\n  parameter_group_name = \"default.memcached1.4\"\n  port                 = 11211\n  subnet_group_name    = aws_elasticache_subnet_group.example.name\n}"
            }
        ],
        fields: [
            { name: 'cluster_id', label: 'Cluster ID', type: 'string', required: true, description: 'Group identifier. ElastiCache converts this name to lowercase. Changing this value will re-create the resource.' },
            { name: 'engine', label: 'Engine', type: 'select', required: true, options: ['redis', 'memcached'], defaultValue: 'redis' },
            { name: 'node_type', label: 'Node Type', type: 'string', required: true, defaultValue: 'cache.t3.micro' },
            { name: 'num_cache_nodes', label: 'Num Nodes', type: 'number', required: true, defaultValue: 1 },
            { name: 'parameter_group_name', label: 'Param Group', type: 'string', required: false, defaultValue: 'default.redis6.x' },
            { name: 'port', label: 'Port', type: 'number', required: false, defaultValue: 6379, description: 'The port number on which each of the cache nodes will accept connections. For Memcached the default is 11211, and for Redis the default port is 6379. Cannot be provided with `replication_group_id`. Changing this value will re-create the resource.' }
        ]
    },
    'aws-elasticache-subnet-group': {
        type: 'aws-elasticache-subnet-group',
        label: 'ElastiCache Subnet Group',
        category: 'Elasticache',
        service: 'Elasticache',
        icon: 'aws-elasticache',
        color: '#667eea',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/elasticache_subnet_group',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_vpc\" \"foo\" {\n  cidr_block = \"10.0.0.0/16\"\n\n  tags = {\n    Name = \"tf-test\"\n  }\n}\n\nresource \"aws_subnet\" \"foo\" {\n  vpc_id            = aws_vpc.foo.id\n  cidr_block        = \"10.0.0.0/24\"\n  availability_zone = \"us-west-2a\"\n\n  tags = {\n    Name = \"tf-test\"\n  }\n}\n\nresource \"aws_elasticache_subnet_group\" \"bar\" {\n  name       = \"tf-test-cache-subnet\"\n  subnet_ids = [aws_subnet.foo.id]\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name for the cache subnet group. ElastiCache converts this name to lowercase.' },
            { name: 'subnet_ids', label: 'Subnet IDs', type: 'string', required: true, description: 'List of subnet IDs' }
        ]
    },
    'aws-memorydb': {
        type: 'aws-memorydb',
        label: 'MemoryDB',
        category: 'Database',
        service: 'Database',
        icon: 'aws-memorydb',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-neptune': {
        type: 'aws-neptune',
        label: 'Neptune',
        category: 'Database',
        service: 'Database',
        icon: 'aws-neptune',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-documentdb': {
        type: 'aws-documentdb',
        label: 'DocumentDB',
        category: 'Database',
        service: 'Database',
        icon: 'aws-documentdb',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-keyspaces': {
        type: 'aws-keyspaces',
        label: 'Keyspaces',
        category: 'Database',
        service: 'Database',
        icon: 'aws-keyspaces',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-qldb': {
        type: 'aws-qldb',
        label: 'QLDB',
        category: 'Database',
        service: 'Database',
        icon: 'aws-qldb',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-timestream': {
        type: 'aws-timestream',
        label: 'Timestream',
        category: 'Database',
        service: 'Database',
        icon: 'aws-timestream',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-athena-database': {
        type: 'aws-athena-database',
        label: 'Athena Database',
        category: 'Athena',
        service: 'Athena',
        icon: 'aws-athena',
        color: '#667eea',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/athena_database',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_s3_bucket\" \"example\" {\n  bucket = \"example\"\n}\n\nresource \"aws_athena_database\" \"example\" {\n  name   = \"database_name\"\n  bucket = aws_s3_bucket.example.id\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the database to create.' },
            { name: 'bucket', label: 'Bucket', type: 'string', required: true, description: 'Name of S3 bucket to save the results of the query execution.' },
            { name: 'force_destroy', label: 'Force Destroy', type: 'boolean', required: false, defaultValue: false }
        ]
    },
    'aws-athena-workgroup': {
        type: 'aws-athena-workgroup',
        label: 'Athena Workgroup',
        category: 'Athena',
        service: 'Athena',
        icon: 'aws-athena',
        color: '#667eea',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/athena_workgroup',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_athena_workgroup\" \"example\" {\n  name = \"example\"\n\n  configuration {\n    enforce_workgroup_configuration    = true\n    publish_cloudwatch_metrics_enabled = true\n\n    result_configuration {\n      output_location = \"s3://${aws_s3_bucket.example.bucket}/output/\"\n\n      encryption_configuration {\n        encryption_option = \"SSE_KMS\"\n        kms_key_arn       = aws_kms_key.example.arn\n      }\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the workgroup.' },
            { name: 'state', label: 'State', type: 'select', required: false, options: ['ENABLED', 'DISABLED'], defaultValue: 'ENABLED', description: 'State of the workgroup. Valid values are `DISABLED` or `ENABLED`. Defaults to `ENABLED`.' },
            { name: 'configuration', label: 'Config', type: 'string', required: false, description: 'JSON object (result_configuration)' }
        ]
    },
    'aws-emr': {
        type: 'aws-emr',
        label: 'EMR',
        category: 'Analytics',
        service: 'Analytics',
        icon: 'aws-emr',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-glue-catalog-database': {
        type: 'aws-glue-catalog-database',
        label: 'Glue Database',
        category: 'Glue',
        service: 'Glue',
        icon: 'aws-glue',
        color: '#667eea',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/glue_catalog_database',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_glue_catalog_database\" \"example\" {\n  name = \"MyCatalogDatabase\"\n}"
            },
            {
                "name": "Create Table Default Permissions",
                "code_block": "resource \"aws_glue_catalog_database\" \"example\" {\n  name = \"MyCatalogDatabase\"\n\n  create_table_default_permission {\n    permissions = [\"SELECT\"]\n\n    principal {\n      data_lake_principal_identifier = \"IAM_ALLOWED_PRINCIPALS\"\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the database. The acceptable characters are lowercase letters, numbers, and the underscore character.' },
            { name: 'description', label: 'Description', type: 'string', required: false, description: 'Description of the database.' }
        ]
    },
    'aws-glue-crawler': {
        type: 'aws-glue-crawler',
        label: 'Glue Crawler',
        category: 'Glue',
        service: 'Glue',
        icon: 'aws-glue',
        color: '#667eea',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/glue_crawler',
        examples: [
            {
                "name": "DynamoDB Target Example",
                "code_block": "resource \"aws_glue_crawler\" \"example\" {\n  database_name = aws_glue_catalog_database.example.name\n  name          = \"example\"\n  role          = aws_iam_role.example.arn\n\n  dynamodb_target {\n    path = \"table-name\"\n  }\n}"
            },
            {
                "name": "JDBC Target Example",
                "code_block": "resource \"aws_glue_crawler\" \"example\" {\n  database_name = aws_glue_catalog_database.example.name\n  name          = \"example\"\n  role          = aws_iam_role.example.arn\n\n  jdbc_target {\n    connection_name = aws_glue_connection.example.name\n    path            = \"database-name/%\"\n  }\n}"
            },
            {
                "name": "S3 Target Example",
                "code_block": "resource \"aws_glue_crawler\" \"example\" {\n  database_name = aws_glue_catalog_database.example.name\n  name          = \"example\"\n  role          = aws_iam_role.example.arn\n\n  s3_target {\n    path = \"s3://${aws_s3_bucket.example.bucket}\"\n  }\n}"
            },
            {
                "name": "Catalog Target Example",
                "code_block": "resource \"aws_glue_crawler\" \"example\" {\n  database_name = aws_glue_catalog_database.example.name\n  name          = \"example\"\n  role          = aws_iam_role.example.arn\n\n  catalog_target {\n    database_name = aws_glue_catalog_database.example.name\n    tables        = [aws_glue_catalog_table.example.name]\n  }\n\n  schema_change_policy {\n    delete_behavior = \"LOG\"\n  }\n\n  configuration = <<EOF\n{\n  \"Version\":1.0,\n  \"Grouping\": {\n    \"TableGroupingPolicy\": \"CombineCompatibleSchemas\"\n  }\n}\nEOF\n}"
            },
            {
                "name": "MongoDB Target Example",
                "code_block": "resource \"aws_glue_crawler\" \"example\" {\n  database_name = aws_glue_catalog_database.example.name\n  name          = \"example\"\n  role          = aws_iam_role.example.arn\n\n  mongodb_target {\n    connection_name = aws_glue_connection.example.name\n    path            = \"database-name/%\"\n  }\n}"
            },
            {
                "name": "Configuration Settings Example",
                "code_block": "resource \"aws_glue_crawler\" \"events_crawler\" {\n  database_name = aws_glue_catalog_database.glue_database.name\n  schedule      = \"cron(0 1 * * ? *)\"\n  name          = \"events_crawler_${var.environment_name}\"\n  role          = aws_iam_role.glue_role.arn\n  tags          = var.tags\n\n  configuration = jsonencode(\n    {\n      Grouping = {\n        TableGroupingPolicy = \"CombineCompatibleSchemas\"\n      }\n      CrawlerOutput = {\n        Partitions = { AddOrUpdateBehavior = \"InheritFromTable\" }\n      }\n      Version = 1\n    }\n  )\n\n  s3_target {\n    path = \"s3://${aws_s3_bucket.data_lake_bucket.bucket}\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true },
            { name: 'database_name', label: 'Database Name', type: 'string', required: true, description: 'The name of the Glue database to be synchronized.' },
            { name: 'role', label: 'IAM Role', type: 'string', required: true },
            { name: 's3_target', label: 'S3 Target', type: 'string', required: true, description: 'JSON object (path)' }
        ]
    },
    'aws-lake-formation': {
        type: 'aws-lake-formation',
        label: 'Lake Formation',
        category: 'Analytics',
        service: 'Analytics',
        icon: 'aws-lake-formation',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-kinesis': {
        type: 'aws-kinesis',
        label: 'Kinesis',
        category: 'Analytics',
        service: 'Analytics',
        icon: 'aws-kinesis',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-kinesis-firehose': {
        type: 'aws-kinesis-firehose',
        label: 'Kinesis Firehose',
        category: 'Analytics',
        service: 'Analytics',
        icon: 'aws-kinesis-firehose',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-msk': {
        type: 'aws-msk',
        label: 'Managed Kafka',
        category: 'Analytics',
        service: 'Analytics',
        icon: 'aws-msk',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-opensearch': {
        type: 'aws-opensearch',
        label: 'OpenSearch',
        category: 'Analytics',
        service: 'Analytics',
        icon: 'aws-opensearch',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-quicksight': {
        type: 'aws-quicksight',
        label: 'QuickSight',
        category: 'Analytics',
        service: 'Analytics',
        icon: 'aws-quicksight',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-redshift-cluster': {
        type: 'aws-redshift-cluster',
        label: 'Redshift Cluster',
        category: 'Redshift',
        service: 'Redshift',
        icon: 'aws-redshift',
        color: '#667eea',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/redshift_cluster',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_redshift_cluster\" \"example\" {\n  cluster_identifier = \"tf-redshift-cluster\"\n  database_name      = \"mydb\"\n  master_username    = \"exampleuser\"\n  master_password    = \"Mustbe8characters\"\n  node_type          = \"dc1.large\"\n  cluster_type       = \"single-node\"\n}"
            },
            {
                "name": "With Managed Credentials",
                "code_block": "resource \"aws_redshift_cluster\" \"example\" {\n  cluster_identifier = \"tf-redshift-cluster\"\n  database_name      = \"mydb\"\n  master_username    = \"exampleuser\"\n  node_type          = \"dc1.large\"\n  cluster_type       = \"single-node\"\n\n  manage_master_password = true\n}"
            }
        ],
        fields: [
            { name: 'cluster_identifier', label: 'Cluster ID', type: 'string', required: true, description: 'The Cluster Identifier. Must be a lower case string.' },
            { name: 'database_name', label: 'DB Name', type: 'string', required: true, defaultValue: 'mydb', description: 'The name of the first database to be created when the cluster is created. If you do not provide a name, Amazon Redshift will create a default database called `dev`.' },
            { name: 'master_username', label: 'Username', type: 'string', required: true },
            { name: 'master_password', label: 'Password', type: 'string', required: true, description: 'Password for the master DB user. Conflicts with `manage_master_password` and `master_password_wo`. One of `master_password`, `master_password_wo` or `manage_master_password` is required unless `snapshot_identifier` is provided. Note that this may show up in logs, and it will be stored in the state file. Password must contain at least 8 characters and contain at least one uppercase letter, one lowercase letter, and one number.' },
            { name: 'node_type', label: 'Node Type', type: 'string', required: true, defaultValue: 'dc2.large', description: 'The node type to be provisioned for the cluster.' },
            { name: 'cluster_type', label: 'Cluster Type', type: 'select', required: true, options: ['single-node', 'multi-node'], defaultValue: 'single-node', description: 'The cluster type to use. Either `single-node` or `multi-node`.' },
            { name: 'number_of_nodes', label: 'Num Nodes', type: 'number', required: false, defaultValue: 1, description: 'The number of compute nodes in the cluster. This parameter is required when the ClusterType parameter is specified as multi-node. Default is 1.' }
        ]
    },
    'aws-eventbridge': {
        type: 'aws-eventbridge',
        label: 'EventBridge',
        category: 'Application Integration',
        service: 'Application Integration',
        icon: 'aws-eventbridge',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-step-functions': {
        type: 'aws-step-functions',
        label: 'Step Functions',
        category: 'Application Integration',
        service: 'Application Integration',
        icon: 'aws-step-functions',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-appflow': {
        type: 'aws-appflow',
        label: 'AppFlow',
        category: 'Application Integration',
        service: 'Application Integration',
        icon: 'aws-appflow',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-appsync': {
        type: 'aws-appsync',
        label: 'AppSync',
        category: 'Application Integration',
        service: 'Application Integration',
        icon: 'aws-appsync',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-mq': {
        type: 'aws-mq',
        label: 'Amazon MQ',
        category: 'Application Integration',
        service: 'Application Integration',
        icon: 'aws-mq',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-cloud9': {
        type: 'aws-cloud9',
        label: 'Cloud9',
        category: 'Developer Tools',
        service: 'Developer Tools',
        icon: 'aws-cloud9',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-codeartifact': {
        type: 'aws-codeartifact',
        label: 'CodeArtifact',
        category: 'Developer Tools',
        service: 'Developer Tools',
        icon: 'aws-codeartifact',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-codebuild': {
        type: 'aws-codebuild',
        label: 'CodeBuild',
        category: 'Developer Tools',
        service: 'Developer Tools',
        icon: 'aws-codebuild',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-codecommit': {
        type: 'aws-codecommit',
        label: 'CodeCommit',
        category: 'Developer Tools',
        service: 'Developer Tools',
        icon: 'aws-codecommit',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-codedeploy': {
        type: 'aws-codedeploy',
        label: 'CodeDeploy',
        category: 'Developer Tools',
        service: 'Developer Tools',
        icon: 'aws-codedeploy',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-codepipeline': {
        type: 'aws-codepipeline',
        label: 'CodePipeline',
        category: 'Developer Tools',
        service: 'Developer Tools',
        icon: 'aws-codepipeline',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-x-ray': {
        type: 'aws-x-ray',
        label: 'X-Ray',
        category: 'Developer Tools',
        service: 'Developer Tools',
        icon: 'aws-x-ray',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-cloudtrail': {
        type: 'aws-cloudtrail',
        label: 'CloudTrail',
        category: 'Management & Governance',
        service: 'Management & Governance',
        icon: 'aws-cloudtrail',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-cloudwatch': {
        type: 'aws-cloudwatch',
        label: 'CloudWatch',
        category: 'Management & Governance',
        service: 'Management & Governance',
        icon: 'aws-cloudwatch',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-config': {
        type: 'aws-config',
        label: 'Config',
        category: 'Management & Governance',
        service: 'Management & Governance',
        icon: 'aws-config',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-control-tower': {
        type: 'aws-control-tower',
        label: 'Control Tower',
        category: 'Management & Governance',
        service: 'Management & Governance',
        icon: 'aws-control-tower',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-organizations': {
        type: 'aws-organizations',
        label: 'Organizations',
        category: 'Management & Governance',
        service: 'Management & Governance',
        icon: 'aws-organizations',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    // API Gateway V2 Resources
    'aws-apigatewayv2-api': {
        type: 'aws-apigatewayv2-api',
        label: 'Apigatewayv2 API (APIGW)',
        category: 'Apigatewayv2',
        service: 'Apigatewayv2',
        icon: 'aws-api-gateway',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/apigatewayv2_api',
        examples: [
            {
                "name": "Basic WebSocket API",
                "code_block": "resource \"aws_apigatewayv2_api\" \"example\" {\n  name                       = \"example-websocket-api\"\n  protocol_type              = \"WEBSOCKET\"\n  route_selection_expression = \"$request.body.action\"\n}"
            },
            {
                "name": "Basic HTTP API",
                "code_block": "resource \"aws_apigatewayv2_api\" \"example\" {\n  name          = \"example-http-api\"\n  protocol_type = \"HTTP\"\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the API. Must be less than or equal to 128 characters in length.' },
            { name: 'protocol_type', label: 'Protocol Type', type: 'select', required: true, options: ['HTTP', 'WEBSOCKET'], defaultValue: 'HTTP', description: 'API protocol. Valid values: `HTTP`, `WEBSOCKET`.' }
        ]
    },
    'aws-apigatewayv2-stage': {
        type: 'aws-apigatewayv2-stage',
        label: 'Apigatewayv2 Stage (APIGW)',
        category: 'Apigatewayv2',
        service: 'Apigatewayv2',
        icon: 'aws-api-gateway',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/apigatewayv2_stage',
        examples: [
            {
                "name": "Basic",
                "code_block": "resource \"aws_apigatewayv2_stage\" \"example\" {\n  api_id = aws_apigatewayv2_api.example.id\n  name   = \"example-stage\"\n}"
            }
        ],
        fields: [
            { name: 'api_id', label: 'API ID', type: 'string', required: true, description: 'API identifier.' },
            { name: 'name', label: 'Name', type: 'string', required: true, defaultValue: '$default', description: 'Name of the stage. Must be between 1 and 128 characters in length.' },
            { name: 'auto_deploy', label: 'Auto Deploy', type: 'boolean', required: false, defaultValue: true, description: 'Whether updates to an API automatically trigger a new deployment. Defaults to `false`. Applicable for HTTP APIs.' }
        ]
    },
    'aws-apigatewayv2-integration': {
        type: 'aws-apigatewayv2-integration',
        label: 'Apigatewayv2 Integration (APIGW)',
        category: 'Apigatewayv2',
        service: 'Apigatewayv2',
        icon: 'aws-api-gateway',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/apigatewayv2_integration',
        examples: [
            {
                "name": "Basic",
                "code_block": "resource \"aws_apigatewayv2_integration\" \"example\" {\n  api_id           = aws_apigatewayv2_api.example.id\n  integration_type = \"MOCK\"\n}"
            },
            {
                "name": "Lambda Integration",
                "code_block": "resource \"aws_lambda_function\" \"example\" {\n  filename      = \"example.zip\"\n  function_name = \"Example\"\n  role          = aws_iam_role.example.arn\n  handler       = \"index.handler\"\n  runtime       = \"nodejs20.x\"\n}\n\nresource \"aws_apigatewayv2_integration\" \"example\" {\n  api_id           = aws_apigatewayv2_api.example.id\n  integration_type = \"AWS_PROXY\"\n\n  connection_type           = \"INTERNET\"\n  content_handling_strategy = \"CONVERT_TO_TEXT\"\n  description               = \"Lambda example\"\n  integration_method        = \"POST\"\n  integration_uri           = aws_lambda_function.example.invoke_arn\n  passthrough_behavior      = \"WHEN_NO_MATCH\"\n}"
            },
            {
                "name": "AWS Service Integration",
                "code_block": "resource \"aws_apigatewayv2_integration\" \"example\" {\n  api_id              = aws_apigatewayv2_api.example.id\n  credentials_arn     = aws_iam_role.example.arn\n  description         = \"SQS example\"\n  integration_type    = \"AWS_PROXY\"\n  integration_subtype = \"SQS-SendMessage\"\n\n  request_parameters = {\n    \"QueueUrl\"    = \"$request.header.queueUrl\"\n    \"MessageBody\" = \"$request.body.message\"\n  }\n}"
            },
            {
                "name": "Private Integration",
                "code_block": "resource \"aws_apigatewayv2_integration\" \"example\" {\n  api_id           = aws_apigatewayv2_api.example.id\n  credentials_arn  = aws_iam_role.example.arn\n  description      = \"Example with a load balancer\"\n  integration_type = \"HTTP_PROXY\"\n  integration_uri  = aws_lb_listener.example.arn\n\n  integration_method = \"ANY\"\n  connection_type    = \"VPC_LINK\"\n  connection_id      = aws_apigatewayv2_vpc_link.example.id\n\n  tls_config {\n    server_name_to_verify = \"example.com\"\n  }\n\n  request_parameters = {\n    \"append:header.authforintegration\" = \"$context.authorizer.authorizerResponse\"\n    \"overwrite:path\"                   = \"staticValueForIntegration\"\n  }\n\n  response_parameters {\n    status_code = 403\n    mappings = {\n      \"append:header.auth\" = \"$context.authorizer.authorizerResponse\"\n    }\n  }\n\n  response_parameters {\n    status_code = 200\n    mappings = {\n      \"overwrite:statuscode\" = \"204\"\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'api_id', label: 'API ID', type: 'string', required: true, description: 'API identifier.' },
            { name: 'integration_type', label: 'Integration Type', type: 'select', required: true, options: ['AWS_PROXY', 'HTTP_PROXY', 'AWS', 'HTTP', 'MOCK'], defaultValue: 'AWS_PROXY', description: 'Integration type of an integration. Valid values: `AWS` (supported only for WebSocket APIs), `AWS_PROXY`, `HTTP` (supported only for WebSocket APIs), `HTTP_PROXY`, `MOCK` (supported only for WebSocket APIs). For an HTTP API private integration, use `HTTP_PROXY`.' },
            { name: 'integration_uri', label: 'Integration URI', type: 'string', required: false, description: 'Lambda ARN or HTTP URL' },
            { name: 'payload_format_version', label: 'Payload Format Version', type: 'select', required: false, options: ['1.0', '2.0'], defaultValue: '2.0', description: 'The [format of the payload](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-lambda.html#http-api-develop-integrations-lambda.proxy-format) sent to an integration. Valid values: `1.0`, `2.0`. Default is `1.0`.' }
        ]
    },
    'aws-apigatewayv2-route': {
        type: 'aws-apigatewayv2-route',
        label: 'Apigatewayv2 Route (APIGW)',
        category: 'Apigatewayv2',
        service: 'Apigatewayv2',
        icon: 'aws-api-gateway',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/apigatewayv2_route',
        examples: [
            {
                "name": "Basic",
                "code_block": "resource \"aws_apigatewayv2_api\" \"example\" {\n  name                       = \"example-websocket-api\"\n  protocol_type              = \"WEBSOCKET\"\n  route_selection_expression = \"$request.body.action\"\n}\n\nresource \"aws_apigatewayv2_route\" \"example\" {\n  api_id    = aws_apigatewayv2_api.example.id\n  route_key = \"$default\"\n}"
            },
            {
                "name": "HTTP Proxy Integration",
                "code_block": "resource \"aws_apigatewayv2_api\" \"example\" {\n  name          = \"example-http-api\"\n  protocol_type = \"HTTP\"\n}\n\nresource \"aws_apigatewayv2_integration\" \"example\" {\n  api_id           = aws_apigatewayv2_api.example.id\n  integration_type = \"HTTP_PROXY\"\n\n  integration_method = \"ANY\"\n  integration_uri    = \"https://example.com/{proxy}\"\n}\n\nresource \"aws_apigatewayv2_route\" \"example\" {\n  api_id    = aws_apigatewayv2_api.example.id\n  route_key = \"ANY /example/{proxy+}\"\n\n  target = \"integrations/${aws_apigatewayv2_integration.example.id}\"\n}"
            }
        ],
        fields: [
            { name: 'api_id', label: 'API ID', type: 'string', required: true, description: 'API identifier.' },
            { name: 'route_key', label: 'Route Key', type: 'string', required: true, defaultValue: 'ANY /{proxy+}', description: 'Route key for the route. For HTTP APIs, the route key can be either `$default`, or a combination of an HTTP method and resource path, for example, `GET /pets`.' },
            { name: 'target', label: 'Target', type: 'string', required: false, description: 'integrations/integration_id' }
        ]
    },
    'aws-apigatewayv2-authorizer': {
        type: 'aws-apigatewayv2-authorizer',
        label: 'Apigatewayv2 Authorizer (APIGW)',
        category: 'Apigatewayv2',
        service: 'Apigatewayv2',
        icon: 'aws-api-gateway',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/apigatewayv2_authorizer',
        examples: [
            {
                "name": "Basic WebSocket API",
                "code_block": "resource \"aws_apigatewayv2_authorizer\" \"example\" {\n  api_id           = aws_apigatewayv2_api.example.id\n  authorizer_type  = \"REQUEST\"\n  authorizer_uri   = aws_lambda_function.example.invoke_arn\n  identity_sources = [\"route.request.header.Auth\"]\n  name             = \"example-authorizer\"\n}"
            },
            {
                "name": "Basic HTTP API",
                "code_block": "resource \"aws_apigatewayv2_authorizer\" \"example\" {\n  api_id                            = aws_apigatewayv2_api.example.id\n  authorizer_type                   = \"REQUEST\"\n  authorizer_uri                    = aws_lambda_function.example.invoke_arn\n  identity_sources                  = [\"$request.header.Authorization\"]\n  name                              = \"example-authorizer\"\n  authorizer_payload_format_version = \"2.0\"\n}"
            }
        ],
        fields: [
            { name: 'api_id', label: 'API ID', type: 'string', required: true, description: 'API identifier.' },
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the authorizer. Must be between 1 and 128 characters in length.' },
            { name: 'authorizer_type', label: 'Authorizer Type', type: 'select', required: true, options: ['REQUEST', 'JWT'], defaultValue: 'JWT', description: 'Authorizer type. Valid values: `JWT`, `REQUEST`. Specify `REQUEST` for a Lambda function using incoming request parameters. For HTTP APIs, specify `JWT` to use JSON Web Tokens.' },
            { name: 'identity_sources', label: 'Identity Sources', type: 'string', required: false, description: 'List of identity sources' }
        ]
    },
    'aws-apigatewayv2-deployment': {
        type: 'aws-apigatewayv2-deployment',
        label: 'Apigatewayv2 Deployment (APIGW)',
        category: 'Apigatewayv2',
        service: 'Apigatewayv2',
        icon: 'aws-api-gateway',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/apigatewayv2_deployment',
        examples: [
            {
                "name": "Basic",
                "code_block": "resource \"aws_apigatewayv2_deployment\" \"example\" {\n  api_id      = aws_apigatewayv2_api.example.id\n  description = \"Example deployment\"\n\n  lifecycle {\n    create_before_destroy = true\n  }\n}"
            },
            {
                "name": "Redeployment Triggers",
                "code_block": "resource \"aws_apigatewayv2_deployment\" \"example\" {\n  api_id      = aws_apigatewayv2_api.example.id\n  description = \"Example deployment\"\n\n  triggers = {\n    redeployment = sha1(join(\",\", tolist([\n      jsonencode(aws_apigatewayv2_integration.example),\n      jsonencode(aws_apigatewayv2_route.example),\n    ])))\n  }\n\n  lifecycle {\n    create_before_destroy = true\n  }\n}"
            }
        ],
        fields: [
            { name: 'api_id', label: 'API ID', type: 'string', required: true, description: 'API identifier.' },
            { name: 'description', label: 'Description', type: 'string', required: false, description: 'Description for the deployment resource. Must be less than or equal to 1024 characters in length.' }
        ]
    },
    'aws-apigatewayv2-model': {
        type: 'aws-apigatewayv2-model',
        label: 'Apigatewayv2 Model (APIGW)',
        category: 'Apigatewayv2',
        service: 'Apigatewayv2',
        icon: 'aws-api-gateway',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/apigatewayv2_model',
        examples: [
            {
                "name": "Basic",
                "code_block": "resource \"aws_apigatewayv2_model\" \"example\" {\n  api_id       = aws_apigatewayv2_api.example.id\n  content_type = \"application/json\"\n  name         = \"example\"\n\n  schema = jsonencode({\n    \"$schema\" = \"http://json-schema.org/draft-04/schema#\"\n    title     = \"ExampleModel\"\n    type      = \"object\"\n\n    properties = {\n      id = {\n        type = \"string\"\n      }\n    }\n  })\n}"
            }
        ],
        fields: [
            { name: 'api_id', label: 'API ID', type: 'string', required: true, description: 'API identifier.' },
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the model. Must be alphanumeric. Must be between 1 and 128 characters in length.' },
            { name: 'content_type', label: 'Content Type', type: 'string', required: true, defaultValue: 'application/json', description: 'The content-type for the model, for example, `application/json`. Must be between 1 and 256 characters in length.' },
            { name: 'schema', label: 'Schema', type: 'string', required: true, description: 'Schema for the model. This should be a [JSON schema draft 4](https://tools.ietf.org/html/draft-zyp-json-schema-04) model. Must be less than or equal to 32768 characters in length.' }
        ]
    },
    'aws-apigatewayv2-vpc-link': {
        type: 'aws-apigatewayv2-vpc-link',
        label: 'Apigatewayv2 VPC Link (APIGW)',
        category: 'Apigatewayv2',
        service: 'Apigatewayv2',
        icon: 'aws-api-gateway',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/apigatewayv2_vpc_link',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_apigatewayv2_vpc_link\" \"example\" {\n  name               = \"example\"\n  security_group_ids = [data.aws_security_group.example.id]\n  subnet_ids         = data.aws_subnets.example.ids\n\n  tags = {\n    Usage = \"example\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the VPC Link. Must be between 1 and 128 characters in length.' },
            { name: 'security_group_ids', label: 'Security Group IDs', type: 'string', required: true, description: 'Security group IDs for the VPC Link.' },
            { name: 'subnet_ids', label: 'Subnet IDs', type: 'string', required: true, description: 'Subnet IDs for the VPC Link.' }
        ]
    },
    'aws-apigatewayv2-domain-name': {
        type: 'aws-apigatewayv2-domain-name',
        label: 'Apigatewayv2 Domain Name (APIGW)',
        category: 'Apigatewayv2',
        service: 'Apigatewayv2',
        icon: 'aws-api-gateway',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/apigatewayv2_domain_name',
        examples: [
            {
                "name": "Basic",
                "code_block": "resource \"aws_apigatewayv2_domain_name\" \"example\" {\n  domain_name = \"ws-api.example.com\"\n\n  domain_name_configuration {\n    certificate_arn = aws_acm_certificate.example.arn\n    endpoint_type   = \"REGIONAL\"\n    security_policy = \"TLS_1_2\"\n  }\n}"
            },
            {
                "name": "Associated Route 53 Resource Record",
                "code_block": "resource \"aws_apigatewayv2_domain_name\" \"example\" {\n  domain_name = \"http-api.example.com\"\n\n  domain_name_configuration {\n    certificate_arn = aws_acm_certificate.example.arn\n    endpoint_type   = \"REGIONAL\"\n    security_policy = \"TLS_1_2\"\n  }\n}\n\nresource \"aws_route53_record\" \"example\" {\n  name    = aws_apigatewayv2_domain_name.example.domain_name\n  type    = \"A\"\n  zone_id = aws_route53_zone.example.zone_id\n\n  alias {\n    name                   = aws_apigatewayv2_domain_name.example.domain_name_configuration[0].target_domain_name\n    zone_id                = aws_apigatewayv2_domain_name.example.domain_name_configuration[0].hosted_zone_id\n    evaluate_target_health = false\n  }\n}"
            }
        ],
        fields: [
            { name: 'domain_name', label: 'Domain Name', type: 'string', required: true, description: 'Domain name. Must be between 1 and 512 characters in length.' },
            { name: 'domain_name_configuration', label: 'Configuration', type: 'string', required: true, description: 'Certificate ARN etc.' }
        ]
    },
    'aws-apigatewayv2-api-mapping': {
        type: 'aws-apigatewayv2-api-mapping',
        label: 'Apigatewayv2 API Mapping (APIGW)',
        category: 'Apigatewayv2',
        service: 'Apigatewayv2',
        icon: 'aws-api-gateway',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/apigatewayv2_api_mapping',
        examples: [
            {
                "name": "Basic",
                "code_block": "resource \"aws_apigatewayv2_api_mapping\" \"example\" {\n  api_id      = aws_apigatewayv2_api.example.id\n  domain_name = aws_apigatewayv2_domain_name.example.id\n  stage       = aws_apigatewayv2_stage.example.id\n}"
            }
        ],
        fields: [
            { name: 'api_id', label: 'API ID', type: 'string', required: true, description: 'API identifier.' },
            { name: 'domain_name', label: 'Domain Name', type: 'string', required: true, description: 'Domain name. Use the [`aws_apigatewayv2_domain_name`](/docs/providers/aws/r/apigatewayv2_domain_name.html) resource to configure a domain name.' },
            { name: 'stage', label: 'Stage', type: 'string', required: true, description: 'API stage. Use the [`aws_apigatewayv2_stage`](/docs/providers/aws/r/apigatewayv2_stage.html) resource to configure an API stage.' }
        ]
    },
    'aws-apigatewayv2-integration-response': {
        type: 'aws-apigatewayv2-integration-response',
        label: 'Apigatewayv2 Integration Response (APIGW)',
        category: 'Apigatewayv2',
        service: 'Apigatewayv2',
        icon: 'aws-api-gateway',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/apigatewayv2_integration_response',
        examples: [
            {
                "name": "Basic",
                "code_block": "resource \"aws_apigatewayv2_integration_response\" \"example\" {\n  api_id                   = aws_apigatewayv2_api.example.id\n  integration_id           = aws_apigatewayv2_integration.example.id\n  integration_response_key = \"/200/\"\n}"
            }
        ],
        fields: [
            { name: 'api_id', label: 'API ID', type: 'string', required: true, description: 'API identifier.' },
            { name: 'integration_id', label: 'Integration ID', type: 'string', required: true, description: 'Identifier of the [`aws_apigatewayv2_integration`](/docs/providers/aws/r/apigatewayv2_integration.html).' },
            { name: 'integration_response_key', label: 'Response Key', type: 'string', required: true, description: 'Integration response key.' }
        ]
    },
    'aws-apigatewayv2-route-response': {
        type: 'aws-apigatewayv2-route-response',
        label: 'Apigatewayv2 Route Response (APIGW)',
        category: 'Apigatewayv2',
        service: 'Apigatewayv2',
        icon: 'aws-api-gateway',
        color: '#8b5cf6',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/apigatewayv2_route_response',
        examples: [
            {
                "name": "Basic",
                "code_block": "resource \"aws_apigatewayv2_route_response\" \"example\" {\n  api_id             = aws_apigatewayv2_api.example.id\n  route_id           = aws_apigatewayv2_route.example.id\n  route_response_key = \"$default\"\n}"
            }
        ],
        fields: [
            { name: 'api_id', label: 'API ID', type: 'string', required: true, description: 'API identifier.' },
            { name: 'route_id', label: 'Route ID', type: 'string', required: true, description: 'Identifier of the [`aws_apigatewayv2_route`](/docs/providers/aws/r/apigatewayv2_route.html).' },
            { name: 'route_response_key', label: 'Response Key', type: 'string', required: true, description: 'Route response key.' }
        ]
    },
    'aws-systems-manager': {
        type: 'aws-systems-manager',
        label: 'Systems Manager',
        category: 'Management & Governance',
        service: 'Management & Governance',
        icon: 'aws-systems-manager',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-trusted-advisor': {
        type: 'aws-trusted-advisor',
        label: 'Trusted Advisor',
        category: 'Management & Governance',
        service: 'Management & Governance',
        icon: 'aws-trusted-advisor',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-service-catalog': {
        type: 'aws-service-catalog',
        label: 'Service Catalog',
        category: 'Management & Governance',
        service: 'Management & Governance',
        icon: 'aws-service-catalog',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-cost-explorer': {
        type: 'aws-cost-explorer',
        label: 'Cost Explorer',
        category: 'Cost Management',
        service: 'Cost Management',
        icon: 'aws-cost-explorer',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-budgets': {
        type: 'aws-budgets',
        label: 'Budgets',
        category: 'Cost Management',
        service: 'Cost Management',
        icon: 'aws-budgets',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-compute-optimizer': {
        type: 'aws-compute-optimizer',
        label: 'Compute Optimizer',
        category: 'Cost Management',
        service: 'Cost Management',
        icon: 'aws-compute-optimizer',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-sagemaker': {
        type: 'aws-sagemaker',
        label: 'SageMaker',
        category: 'Machine Learning',
        service: 'Machine Learning',
        icon: 'aws-sagemaker',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-comprehend': {
        type: 'aws-comprehend',
        label: 'Comprehend',
        category: 'Machine Learning',
        service: 'Machine Learning',
        icon: 'aws-comprehend',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-kendra': {
        type: 'aws-kendra',
        label: 'Kendra',
        category: 'Machine Learning',
        service: 'Machine Learning',
        icon: 'aws-kendra',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-lex': {
        type: 'aws-lex',
        label: 'Lex',
        category: 'Machine Learning',
        service: 'Machine Learning',
        icon: 'aws-lex',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-polly': {
        type: 'aws-polly',
        label: 'Polly',
        category: 'Machine Learning',
        service: 'Machine Learning',
        icon: 'aws-polly',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-rekognition': {
        type: 'aws-rekognition',
        label: 'Rekognition',
        category: 'Machine Learning',
        service: 'Machine Learning',
        icon: 'aws-rekognition',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-textract': {
        type: 'aws-textract',
        label: 'Textract',
        category: 'Machine Learning',
        service: 'Machine Learning',
        icon: 'aws-textract',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-transcribe': {
        type: 'aws-transcribe',
        label: 'Transcribe',
        category: 'Machine Learning',
        service: 'Machine Learning',
        icon: 'aws-transcribe',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-translate': {
        type: 'aws-translate',
        label: 'Translate',
        category: 'Machine Learning',
        service: 'Machine Learning',
        icon: 'aws-translate',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-bedrock': {
        type: 'aws-bedrock',
        label: 'Bedrock',
        category: 'Machine Learning',
        service: 'Machine Learning',
        icon: 'aws-bedrock',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-elastic-beanstalk-application': {
        type: 'aws-elastic-beanstalk-application',
        label: 'EB App',
        category: 'Elastic',
        service: 'Elastic',
        icon: 'aws-elastic-beanstalk',
        color: '#d97706',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/elastic_beanstalk_application',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_elastic_beanstalk_application\" \"tftest\" {\n  name        = \"tf-test-name\"\n  description = \"tf-test-desc\"\n\n  appversion_lifecycle {\n    service_role          = aws_iam_role.beanstalk_service.arn\n    max_count             = 128\n    delete_source_from_s3 = true\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The name of the application, must be unique within your account' },
            { name: 'description', label: 'Description', type: 'string', required: false, description: 'Short description of the application' }
        ]
    },
    'aws-elastic-beanstalk-environment': {
        type: 'aws-elastic-beanstalk-environment',
        label: 'EB Env',
        category: 'Elastic',
        service: 'Elastic',
        icon: 'aws-elastic-beanstalk',
        color: '#d97706',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/elastic_beanstalk_environment',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_elastic_beanstalk_environment\" \"example\" {\n  name                = \"tf-test-name\"\n  application         = aws_elastic_beanstalk_application.example.name\n  solution_stack_name = \"64bit Amazon Linux 2015.03 v2.0.3 running Go 1.4\"\n}\n\nresource \"aws_elastic_beanstalk_application\" \"example\" {\n  name        = \"tf-test-name\"\n  description = \"tf-test-desc\"\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'A unique name for this Environment. This name is used in the application URL' },
            { name: 'application', label: 'Application', type: 'string', required: true, description: 'Name of the application that contains the version to be deployed' },
            { name: 'solution_stack_name', label: 'Solution Stack', type: 'string', required: false, description: 'A solution stack to base your environment off of. Example stacks can be found in the [Amazon API documentation][1]' },
            { name: 'tier', label: 'Tier', type: 'string', required: false, description: 'Elastic Beanstalk Environment tier. Valid values are `Worker` or `WebServer`. If tier is left blank `WebServer` will be used.' },
            { name: 'setting', label: 'Settings', type: 'json', required: false, defaultValue: '[]', description: 'Option settings to configure the new Environment. These override specific values that are set as defaults. The format is detailed below in [Option Settings](#option-settings)' }
        ]
    },
    'aws-gamelift-fleet': {
        type: 'aws-gamelift-fleet',
        label: 'GameLift Fleet',
        category: 'Gamelift',
        service: 'Gamelift',
        icon: 'aws-gamelift',
        color: '#7c3aed',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/gamelift_fleet',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_gamelift_fleet\" \"example\" {\n  build_id          = aws_gamelift_build.example.id\n  ec2_instance_type = \"t2.micro\"\n  fleet_type        = \"ON_DEMAND\"\n  name              = \"example-fleet-name\"\n\n  runtime_configuration {\n    server_process {\n      concurrent_executions = 1\n      launch_path           = \"C:\\\\game\\\\GomokuServer.exe\"\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The name of the fleet.' },
            { name: 'build_id', label: 'Build ID', type: 'string', required: false, description: 'ID of the GameLift Build to be deployed on the fleet. Conflicts with `script_id`.' },
            { name: 'script_id', label: 'Script ID', type: 'string', required: false, description: 'ID of the GameLift Script to be deployed on the fleet. Conflicts with `build_id`.' },
            { name: 'ec2_instance_type', label: 'Instance Type', type: 'string', required: true, description: 'Name of an EC2 instance typeE.g., `t2.micro`' },
            { name: 'fleet_type', label: 'Fleet Type', type: 'select', required: false, options: ['ON_DEMAND', 'SPOT'], defaultValue: 'ON_DEMAND', description: 'Type of fleet. This value must be `ON_DEMAND` or `SPOT`. Defaults to `ON_DEMAND`.' }
        ]
    },
    'aws-gamelift-game-session-queue': {
        type: 'aws-gamelift-game-session-queue',
        label: 'Game Session Queue',
        category: 'Gamelift',
        service: 'Gamelift',
        icon: 'aws-gamelift',
        color: '#7c3aed',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/gamelift_game_session_queue',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_gamelift_game_session_queue\" \"test\" {\n  name = \"example-session-queue\"\n\n  destinations = [\n    aws_gamelift_fleet.us_west_2_fleet.arn,\n    aws_gamelift_fleet.eu_central_1_fleet.arn,\n  ]\n\n  notification_target = aws_sns_topic.game_session_queue_notifications.arn\n\n  player_latency_policy {\n    maximum_individual_player_latency_milliseconds = 100\n    policy_duration_seconds                        = 5\n  }\n\n  player_latency_policy {\n    maximum_individual_player_latency_milliseconds = 200\n  }\n\n  timeout_in_seconds = 60\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the session queue.' },
            { name: 'destinations', label: 'Destinations', type: 'json', required: false, defaultValue: '[]', description: 'List of fleet/alias ARNs used by session queue for placing game sessions.' },
            { name: 'timeout_in_seconds', label: 'Timeout (s)', type: 'number', required: false, description: 'Maximum time a game session request can remain in the queue.' }
        ]
    },
    'aws-iot-thing': {
        type: 'aws-iot-thing',
        label: 'IoT Thing',
        category: 'Iot',
        service: 'Iot',
        icon: 'aws-iot-core',
        color: '#10b981',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/iot_thing',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_iot_thing\" \"example\" {\n  name = \"example\"\n\n  attributes = {\n    First = \"examplevalue\"\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The name of the thing.' },
            { name: 'thing_type_name', label: 'Type Name', type: 'string', required: false, description: 'The thing type name.' },
            { name: 'attributes', label: 'Attributes', type: 'json', required: false, defaultValue: '{}', description: 'Map of attributes of the thing.' }
        ]
    },
    'aws-iot-policy': {
        type: 'aws-iot-policy',
        label: 'IoT Policy',
        category: 'Iot',
        service: 'Iot',
        icon: 'aws-iot-core',
        color: '#10b981',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/iot_policy',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_iot_policy\" \"pubsub\" {\n  name = \"PubSubToAnyTopic\"\n\n  # Terraform's \"jsonencode\" function converts a\n  # Terraform expression result to valid JSON syntax.\n  policy = jsonencode({\n    Version = \"2012-10-17\"\n    Statement = [\n      {\n        Action = [\n          \"iot:*\",\n        ]\n        Effect   = \"Allow\"\n        Resource = \"*\"\n      },\n    ]\n  })\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The name of the policy.' },
            { name: 'policy', label: 'Policy Document', type: 'json', required: true, description: 'The policy document. This is a JSON formatted string. Use the [IoT Developer Guide](http://docs.aws.amazon.com/iot/latest/developerguide/iot-policies.html) for more information on IoT Policies. For more information about building AWS IAM policy documents with Terraform, see the [AWS IAM Policy Document Guide](https://learn.hashicorp.com/terraform/aws/iam-policy).' }
        ]
    },
    'aws-iot-topic-rule': {
        type: 'aws-iot-topic-rule',
        label: 'IoT Topic Rule',
        category: 'Iot',
        service: 'Iot',
        icon: 'aws-iot-core',
        color: '#10b981',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/iot_topic_rule',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_iot_topic_rule\" \"rule\" {\n  name        = \"MyRule\"\n  description = \"Example rule\"\n  enabled     = true\n  sql         = \"SELECT * FROM 'topic/test'\"\n  sql_version = \"2016-03-23\"\n\n  sns {\n    message_format = \"RAW\"\n    role_arn       = aws_iam_role.role.arn\n    target_arn     = aws_sns_topic.mytopic.arn\n  }\n\n  error_action {\n    sns {\n      message_format = \"RAW\"\n      role_arn       = aws_iam_role.role.arn\n      target_arn     = aws_sns_topic.myerrortopic.arn\n    }\n  }\n}\n\nresource \"aws_sns_topic\" \"mytopic\" {\n  name = \"mytopic\"\n}\n\nresource \"aws_sns_topic\" \"myerrortopic\" {\n  name = \"myerrortopic\"\n}\n\ndata \"aws_iam_policy_document\" \"assume_role\" {\n  statement {\n    effect = \"Allow\"\n\n    principals {\n      type        = \"Service\"\n      identifiers = [\"iot.amazonaws.com\"]\n    }\n\n    actions = [\"sts:AssumeRole\"]\n  }\n}\n\nresource \"aws_iam_role\" \"myrole\" {\n  name               = \"myrole\"\n  assume_role_policy = data.aws_iam_policy_document.assume_role.json\n}\n\ndata \"aws_iam_policy_document\" \"mypolicy\" {\n  statement {\n    effect    = \"Allow\"\n    actions   = [\"sns:Publish\"]\n    resources = [aws_sns_topic.mytopic.arn]\n  }\n}\n\nresource \"aws_iam_role_policy\" \"mypolicy\" {\n  name   = \"mypolicy\"\n  role   = aws_iam_role.myrole.id\n  policy = data.aws_iam_policy_document.mypolicy.json\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'The name of the rule.' },
            { name: 'sql', label: 'SQL', type: 'string', required: true, description: 'The SQL statement used to query the topic. For more information, see AWS IoT SQL Reference (http://docs.aws.amazon.com/iot/latest/developerguide/iot-rules.html#aws-iot-sql-reference) in the AWS IoT Developer Guide.' },
            { name: 'sql_version', label: 'SQL Version', type: 'string', required: true, defaultValue: '2016-03-23', description: 'The version of the SQL rules engine to use when evaluating the rule.' },
            { name: 'enabled', label: 'Enabled', type: 'boolean', required: true, defaultValue: true, description: 'Specifies whether the rule is enabled.' },
            { name: 'description', label: 'Description', type: 'string', required: false, description: 'The description of the rule.' }
        ]
    },
    'aws-media-convert-queue': {
        type: 'aws-media-convert-queue',
        label: 'MediaConvert Queue',
        category: 'Media',
        service: 'Media',
        icon: 'aws-elemental-mediaconvert',
        color: '#f59e0b',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/media_convert_queue',
        examples: [
            {
                "name": "Example 1",
                "code_block": "resource \"aws_media_convert_queue\" \"test\" {\n  name = \"tf-test-queue\"\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'A unique identifier describing the queue' },
            { name: 'pricing_plan', label: 'Pricing Plan', type: 'select', required: false, options: ['ON_DEMAND', 'RESERVED'], defaultValue: 'ON_DEMAND', description: 'Specifies whether the pricing plan for the queue is on-demand or reserved. Valid values are `ON_DEMAND` or `RESERVED`. Default to `ON_DEMAND`.' },
            { name: 'status', label: 'Status', type: 'select', required: false, options: ['ACTIVE', 'PAUSED'], defaultValue: 'ACTIVE', description: 'A status of the queue. Valid values are `ACTIVE` or `RESERVED`. Default to `PAUSED`.' },
            { name: 'description', label: 'Description', type: 'string', required: false, description: 'A description of the queue' }
        ]
    },
    'aws-medialive-channel': {
        type: 'aws-medialive-channel',
        label: 'MediaLive Channel',
        category: 'Medialive',
        service: 'Medialive',
        icon: 'aws-elemental-medialive',
        color: '#f59e0b',
        documentationUrl: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/medialive_channel',
        examples: [
            {
                "name": "Basic Usage",
                "code_block": "resource \"aws_medialive_channel\" \"example\" {\n  name          = \"example-channel\"\n  channel_class = \"STANDARD\"\n  role_arn      = aws_iam_role.example.arn\n\n  input_specification {\n    codec            = \"AVC\"\n    input_resolution = \"HD\"\n    maximum_bitrate  = \"MAX_20_MBPS\"\n  }\n\n  input_attachments {\n    input_attachment_name = \"example-input\"\n    input_id              = aws_medialive_input.example.id\n\n  }\n\n  destinations {\n    id = \"destination\"\n\n    settings {\n      url = \"s3://${aws_s3_bucket.main.id}/test1\"\n    }\n\n    settings {\n      url = \"s3://${aws_s3_bucket.main2.id}/test2\"\n    }\n  }\n\n  encoder_settings {\n    timecode_config {\n      source = \"EMBEDDED\"\n    }\n\n    audio_descriptions {\n      audio_selector_name = \"example audio selector\"\n      name                = \"audio-selector\"\n    }\n\n    video_descriptions {\n      name = \"example-video\"\n    }\n\n    output_groups {\n      output_group_settings {\n        archive_group_settings {\n          destination {\n            destination_ref_id = \"destination\"\n          }\n        }\n      }\n\n      outputs {\n        output_name             = \"example-name\"\n        video_description_name  = \"example-video\"\n        audio_description_names = [\"audio-selector\"]\n        output_settings {\n          archive_output_settings {\n            name_modifier = \"_1\"\n            extension     = \"m2ts\"\n            container_settings {\n              m2ts_settings {\n                audio_buffer_model = \"ATSC\"\n                buffer_model       = \"MULTIPLEX\"\n                rate_mode          = \"CBR\"\n              }\n            }\n          }\n        }\n      }\n    }\n  }\n}"
            }
        ],
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true, description: 'Name of the Channel.' },
            { name: 'channel_class', label: 'Class', type: 'select', required: true, options: ['STANDARD', 'SINGLE_PIPELINE'], defaultValue: 'STANDARD', description: 'Concise argument description.' },
            { name: 'role_arn', label: 'Role ARN', type: 'string', required: false, description: 'Concise argument description.' },
            { name: 'start_channel', label: 'Start Channel', type: 'boolean', required: false, defaultValue: false, description: 'Whether to start/stop channel. Default: `false`' }
        ]
    },

    'aws-iot-greengrass': {
        type: 'aws-iot-greengrass',
        label: 'IoT Greengrass',
        category: 'IoT',
        service: 'IoT',
        icon: 'aws-iot-greengrass',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-elemental-mediaconvert': {
        type: 'aws-elemental-mediaconvert',
        label: 'MediaConvert',
        category: 'Media Services',
        service: 'Media Services',
        icon: 'aws-elemental-mediaconvert',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-elemental-medialive': {
        type: 'aws-elemental-medialive',
        label: 'MediaLive',
        category: 'Media Services',
        service: 'Media Services',
        icon: 'aws-elemental-medialive',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-workspaces': {
        type: 'aws-workspaces',
        label: 'WorkSpaces',
        category: 'End User Computing',
        service: 'End User Computing',
        icon: 'aws-workspaces',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-appstream': {
        type: 'aws-appstream',
        label: 'AppStream 2.0',
        category: 'End User Computing',
        service: 'End User Computing',
        icon: 'aws-appstream',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-dms': {
        type: 'aws-dms',
        label: 'Database Migration Service',
        category: 'Migration & Transfer',
        service: 'Migration & Transfer',
        icon: 'aws-dms',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-transfer-family': {
        type: 'aws-transfer-family',
        label: 'Transfer Family',
        category: 'Migration & Transfer',
        service: 'Migration & Transfer',
        icon: 'aws-transfer-family',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-amplify': {
        type: 'aws-amplify',
        label: 'Amplify',
        category: 'Mobile',
        service: 'Mobile',
        icon: 'aws-amplify',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-device-farm': {
        type: 'aws-device-farm',
        label: 'Device Farm',
        category: 'Mobile',
        service: 'Mobile',
        icon: 'aws-device-farm',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-location': {
        type: 'aws-location',
        label: 'Location Service',
        category: 'Mobile',
        service: 'Mobile',
        icon: 'aws-location',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-pinpoint': {
        type: 'aws-pinpoint',
        label: 'Pinpoint',
        category: 'Mobile',
        service: 'Mobile',
        icon: 'aws-pinpoint',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-chime': {
        type: 'aws-chime',
        label: 'Chime',
        category: 'Business Applications',
        service: 'Business Applications',
        icon: 'aws-chime',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-connect': {
        type: 'aws-connect',
        label: 'Connect',
        category: 'Business Applications',
        service: 'Business Applications',
        icon: 'aws-connect',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-ses': {
        type: 'aws-ses',
        label: 'Simple Email Service',
        category: 'Business Applications',
        service: 'Business Applications',
        icon: 'aws-ses',
        color: '#667eea',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },

    // Design / Shapes
    'shape-rectangle': {
        type: 'shape-rectangle',
        label: 'Rectangle',
        category: 'Design',
        service: 'Design',
        icon: 'square',
        color: '#ffffff',
        fields: [
            { name: 'label', label: 'Label', type: 'string', required: false },
            { name: 'color', label: 'Color', type: 'string', required: false }
        ]
    },
    'shape-circle': {
        type: 'shape-circle',
        label: 'Circle',
        category: 'Design',
        service: 'Design',
        icon: 'circle',
        color: '#ffffff',
        fields: [
            { name: 'label', label: 'Label', type: 'string', required: false },
            { name: 'color', label: 'Color', type: 'string', required: false }
        ]
    },
    'shape-rounded': {
        type: 'shape-rounded',
        label: 'Rounded',
        category: 'Design',
        service: 'Design',
        icon: 'square', // Using square as closest
        color: '#ffffff',
        fields: [
            { name: 'label', label: 'Label', type: 'string', required: false },
            { name: 'color', label: 'Color', type: 'string', required: false }
        ]
    },
    'shape-cylinder': {
        type: 'shape-cylinder',
        label: 'Cylinder',
        category: 'Design',
        service: 'Design',
        icon: 'database', // Close enough
        color: '#ffffff',
        fields: [
            { name: 'label', label: 'Label', type: 'string', required: false },
            { name: 'color', label: 'Color', type: 'string', required: false }
        ]
    },
    'shape-arrow': {
        type: 'shape-arrow',
        label: 'Arrow',
        category: 'Design',
        service: 'Design',
        icon: 'move-right', // Simple arrow
        color: '#ffffff',
        fields: [
            { name: 'label', label: 'Label', type: 'string', required: false },
            { name: 'color', label: 'Color', type: 'string', required: false }
        ]
    },
    'shape-text': {
        type: 'shape-text',
        label: 'Text',
        category: 'Design',
        service: 'Design',
        icon: 'type',
        color: 'transparent',
        fields: [
            { name: 'label', label: 'Label', type: 'string', required: true },
            { name: 'fontSize', label: 'Font Size', type: 'number', required: false }
        ]
    },
    'shape-note': {
        type: 'shape-note', // treated as rectangle/text but yellow usually
        label: 'Sticky Note',
        category: 'Design',
        service: 'Design',
        icon: 'sticky-note',
        color: '#fef3c7', // Yellow-ish defaults
        fields: [
            { name: 'label', label: 'Content', type: 'string', required: true }
        ]
    },

    // S3 Glacier
    'aws-glacier-vault': {
        type: 'aws-glacier-vault',
        label: 'Glacier Vault',
        category: 'Storage',
        service: 'S3 Glacier',
        icon: 'aws-s3', // Using S3 icon as generic storage
        color: '#22c55e',
        fields: [
            { name: 'name', label: 'Vault Name', type: 'string', required: true },
            { name: 'access_policy', label: 'Access Policy', type: 'string', required: false },
            { name: 'notification', label: 'Notification', type: 'string', required: false, description: 'JSON object' }
        ]
    },
    'aws-glacier-vault-lock': {
        type: 'aws-glacier-vault-lock',
        label: 'Vault Lock',
        category: 'Storage',
        service: 'S3 Glacier',
        icon: 'aws-s3',
        color: '#22c55e',
        fields: [
            { name: 'vault_name', label: 'Vault Name', type: 'string', required: true },
            { name: 'policy', label: 'Policy Document', type: 'string', required: true },
            { name: 'complete_lock', label: 'Complete Lock', type: 'boolean', required: false, defaultValue: true }
        ]
    },

    // S3 Tables (New)
    'aws-s3tables-namespace': {
        type: 'aws-s3tables-namespace',
        label: 'S3 Tables Namespace',
        category: 'Storage',
        service: 'S3 Tables',
        icon: 'aws-s3',
        color: '#22c55e',
        fields: [
            { name: 'namespace', label: 'Namespace', type: 'string', required: true },
            { name: 'bucket_arn', label: 'Table Bucket ARN', type: 'string', required: true }
        ]
    },
    'aws-s3tables-table': {
        type: 'aws-s3tables-table',
        label: 'S3 Table',
        category: 'Storage',
        service: 'S3 Tables',
        icon: 'aws-s3',
        color: '#22c55e',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true },
            { name: 'namespace', label: 'Namespace', type: 'string', required: true },
            { name: 'table_bucket_arn', label: 'Table Bucket ARN', type: 'string', required: true },
            { name: 'format', label: 'Format', type: 'select', required: true, options: ['ICEBERG'], defaultValue: 'ICEBERG' }
        ]
    },
    'aws-s3tables-table-bucket': {
        type: 'aws-s3tables-table-bucket',
        label: 'S3 Table Bucket',
        category: 'Storage',
        service: 'S3 Tables',
        icon: 'aws-s3',
        color: '#22c55e',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true }
        ]
    },
    'aws-s3tables-table-policy': {
        type: 'aws-s3tables-table-policy',
        label: 'S3 Table Policy',
        category: 'Storage',
        service: 'S3 Tables',
        icon: 'aws-s3',
        color: '#22c55e',
        fields: [
            { name: 'resource_arn', label: 'Resource ARN', type: 'string', required: true },
            { name: 'policy', label: 'Policy Document', type: 'string', required: true }
        ]
    },

    // S3 Control - Access Grants
    'aws-s3control-access-grant': {
        type: 'aws-s3control-access-grant',
        label: 'Access Grant',
        category: 'Storage',
        service: 'S3 Control',
        icon: 'aws-s3',
        color: '#22c55e',
        fields: [
            { name: 'access_grants_location_id', label: 'Location ID', type: 'string', required: true },
            { name: 'permission', label: 'Permission', type: 'select', required: true, options: ['READ', 'WRITE', 'READWRITE'] },
            { name: 'grantee', label: 'Grantee', type: 'string', required: true, description: 'Grantee JSON' }
        ]
    },
    'aws-s3control-access-grants-instance': {
        type: 'aws-s3control-access-grants-instance',
        label: 'Access Grants Instance',
        category: 'Storage',
        service: 'S3 Control',
        icon: 'aws-s3',
        color: '#22c55e',
        fields: [
            { name: 'account_id', label: 'Account ID', type: 'string', required: false },
            { name: 'identity_center_arn', label: 'Identity Center ARN', type: 'string', required: false }
        ]
    },
    'aws-s3control-access-grants-location': {
        type: 'aws-s3control-access-grants-location',
        label: 'Access Grants Location',
        category: 'Storage',
        service: 'S3 Control',
        icon: 'aws-s3',
        color: '#22c55e',
        fields: [
            { name: 'location_scope', label: 'Location Scope', type: 'string', required: true },
            { name: 'iam_role_arn', label: 'IAM Role ARN', type: 'string', required: true }
        ]
    },
    'aws-s3control-access-point-policy': {
        type: 'aws-s3control-access-point-policy',
        label: 'Access Point Policy',
        category: 'Storage',
        service: 'S3 Control',
        icon: 'aws-s3',
        color: '#22c55e',
        fields: [
            { name: 'access_point_arn', label: 'Access Point ARN', type: 'string', required: true },
            { name: 'policy', label: 'Policy', type: 'string', required: true }
        ]
    },

    // S3 Express / Directory Buckets
    'aws-s3-directory-bucket': {
        type: 'aws-s3-directory-bucket',
        label: 'Directory Bucket',
        category: 'Storage',
        service: 'S3',
        icon: 'aws-s3',
        color: '#22c55e',
        fields: [
            { name: 'bucket', label: 'Bucket Name', type: 'string', required: true, description: 'Must end in --x-s3' },
            { name: 'location', label: 'Location', type: 'string', required: true, description: 'AZ ID e.g. use1-az1' },
            { name: 'data_redundancy', label: 'Redundancy', type: 'select', required: false, options: ['SingleAvailabilityZone'], defaultValue: 'SingleAvailabilityZone' },
            { name: 'type', label: 'Type', type: 'select', required: false, options: ['Directory'], defaultValue: 'Directory' }
        ]
    },

    // S3 Vectors (Experimental / Placeholder)
    'aws-s3vectors-index': {
        type: 'aws-s3vectors-index',
        label: 'Vector Index',
        category: 'Storage',
        service: 'S3 Vectors',
        icon: 'aws-s3',
        color: '#22c55e',
        fields: [
            { name: 'name', label: 'Name', type: 'string', required: true },
            { name: 'bucket_arn', label: 'Bucket ARN', type: 'string', required: true },
            { name: 'description', label: 'Description', type: 'string', required: false }
        ]
    }
};
