
import { generateProjectStructure } from './terraformGenerator';

// Mock types
// type Node = any; // Removed unused type
type Edge = any;

async function runTest() {
    console.log('Starting Test...');

    // Test 1: Variable generation reference check (from previous)
    const node1 = {
        id: 'node-1',
        type: 'aws-ec2', // Internal type
        data: {
            label: 'TestInstance',
            type: 'aws-instance', // TF type
            ami: '${var.my_ami}',
            instance_type: 't2.micro'
        },
        position: { x: 0, y: 0 }
    };

    // Test 3: String that looks like a reference
    const nodeRefTest = {
        id: 'node-3',
        type: 'aws-instance',
        data: {
            label: 'RefInstance',
            type: 'aws-instance',
            subnet_id: 'aws_subnet.my_subnet.id', // Should be unquoted
            ami: 'ami-12345678', // Should be quoted
            instance_type: 't2.micro'
        },
        position: { x: 0, y: 0 }
    };

    // Test 4: Broken Reference (Stale)
    const nodeBrokenRef = {
        id: 'node-4',
        type: 'aws-instance',
        data: {
            label: 'BrokenRefInstance',
            type: 'aws-instance',
            subnet_id: 'aws_subnet.deleted_subnet.id', // REF DOES NOT EXIST
            ami: 'ami-99999999',
            instance_type: 't2.micro'
        },
        position: { x: 0, y: 100 }
    };

    // Note: We are NOT passing a subnet node named 'deleted_subnet' or 'my_subnet'
    // But for Test 3 (RefInstance) to work with UNQUOTING, it assumes valid syntax, but our new validation 
    // MIGHT fail it if 'my_subnet' node doesn't exist?
    // Wait, the new validation CHECKS existence. So Test 3 might actually FAIL (be dropped) if I don't provide the node!
    // I need to provide 'my_subnet' node for Test 3 to pass validation, and NOT provide 'deleted_subnet' for Test 4.

    const validSubnetNode = {
        id: 'node-subnet',
        type: 'aws-subnet',
        data: {
            label: 'my_subnet',
            type: 'aws-subnet',
            vpc_id: 'vpc-123'
        },
        position: { x: 0, y: 0 }
    };

    // Test 2: Unquoted Reference Check (The fix)
    const node2 = {
        id: 'node-2',
        type: 'aws-ec2',
        data: {
            label: 'RefInstance',
            type: 'aws-instance',
            subnet_id: 'aws_subnet.my_subnet.id', // Should be unquoted
            ami: 'ami-12345678', // Should be quoted
            instance_type: 't2.micro'
        },
        position: { x: 0, y: 100 }
    };

    // Mock Edges
    const edges: Edge[] = [];

    const structure = generateProjectStructure([node1, node2], edges);
    const mainTf = structure['main.tf'];
    const variablesTf = structure['variables.tf'];

    console.log('\n--- generated main.tf ---');
    console.log(mainTf);

    console.log('\n--- generated variables.tf ---');
    console.log(variablesTf);

    // Verification 1: Variable detected
    if (variablesTf && variablesTf.includes('variable "my_ami"')) {
        console.log('✅ Variable "my_ami" generated correctly.');
    } else {
        console.error('❌ Variable "my_ami" generation failed.');
    }

    // Verification 2: Reference unquoting
    if (mainTf.includes('subnet_id = aws_subnet.my_subnet.id') && !mainTf.includes('subnet_id = "aws_subnet.my_subnet.id"')) {
        console.log('✅ Reference string unquoted correctly.');
    } else {
        console.error('❌ Reference string failed unquoting check.');
        console.log('Expect: subnet_id = aws_subnet.my_subnet.id');
    }

    // Verification 3: Normal string quoting
    if (mainTf.includes('ami = "ami-12345678"')) {
        console.log('✅ Normal string quoted correctly.');
    } else {
        console.error('❌ Normal string failed quoting check.');
    }

    const structure2 = generateProjectStructure([nodeRefTest, nodeBrokenRef, validSubnetNode], []);
    const mainTf2 = structure2['main.tf'];

    console.log('\n--- Ref Test Main.tf ---');
    console.log(mainTf2);

    // Test 3 Verification
    if (mainTf2.includes('subnet_id = aws_subnet.my_subnet.id')) {
        console.log('✅ Valid reference preserved and unquoted.');
    } else {
        console.error('❌ Valid reference was dropped or quoted incorrectly.');
    }

    // Test 4 Verification
    if (!mainTf2.includes('subnet_id = aws_subnet.deleted_subnet.id') && !mainTf2.includes('subnet_id = "aws_subnet.deleted_subnet.id"')) {
        console.log('✅ Stale reference was correctly dropped/ignored.');
        if (mainTf2.includes('var.subnet_id') || mainTf2.includes('# subnet_id =')) {
            console.log('   (Fell back to default/variable/comment)');
        }
    } else {
        console.error('❌ Stale reference was NOT dropped. (Fix failed)');
    }

    if (mainTf2.includes('ami = "ami-12345678"')) {
        console.log('✅ Normal string quoted correctly.');
    } else {
        console.error('❌ Normal string failed quoting check.');
    }
}

runTest();
