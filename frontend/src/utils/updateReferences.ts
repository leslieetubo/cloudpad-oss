
import { type Node } from 'reactflow';
import { TF_TYPE_MAPPINGS } from './terraformGenerator';

// Helper to sanitize label to resource name (Must match terraformGenerator logic)
export const sanitizeResourceName = (label: string): string => {
    return (label || 'resource').toLowerCase().replace(/[^a-z0-9_]/g, '_');
};

/**
 * Updates references in all nodes when a target node is renamed.
 * @param nodes All current nodes
 * @param targetNodeId The ID of the node being renamed
 * @param newLabel The new label being assigned
 * @returns A new array of nodes with updated references, or the original array if no changes needed.
 */
export const updateNodeReferences = (nodes: Node[], targetNodeId: string, newLabel: string): Node[] => {
    const targetNode = nodes.find(n => n.id === targetNodeId);
    if (!targetNode) return nodes;

    const oldLabel = targetNode.data.label;
    if (oldLabel === newLabel) return nodes; // No change

    const oldName = sanitizeResourceName(oldLabel);
    const newName = sanitizeResourceName(newLabel);

    if (oldName === newName) return nodes; // Sanitized name didn't change (e.g. "My Vpc" -> "My-Vpc" both become "my_vpc"?) 
    // Actually regex replaces space with _, so "My Vpc" -> "my_vpc", "My-Vpc" -> "my_vpc".
    // Wait, regex above for terraformGenerator was `replace(/[^a-z0-9_]/g, '_')`.
    // So "My Vpc" -> "my_vpc". "My-Vpc" -> "my_vpc".
    // So distinct labels could map to same resource name? 
    // Yes, but if they map to same, we don't need to update terraform references.

    const resourceType = TF_TYPE_MAPPINGS[targetNode.data.type] || targetNode.data.type.replace(/-/g, '_');

    // Pattern to look for: "${resource_type.old_name."
    // We strictly look for starting with ${ and the resource path.
    // Actually, references can be anywhere in a string if it's an interpolation?
    // Usually values are exactly "${...}" or "something ${...}".
    // Let's use a global replace.
    // The syntax is usually `${resource_type.resource_name.attribute}`

    const searchPattern = new RegExp(`\\$\\{${resourceType}\\.${oldName}\\.`, 'g');
    const replacement = `\${${resourceType}.${newName}.`;

    let hasChanges = false;
    const updatedNodes = nodes.map(node => {
        // Skip modifying the target node itself (unless it references itself? unlikely/invalid)
        // Actually, we might want to update self-references if any.

        let nodeChanged = false;
        const newData = { ...node.data };

        Object.keys(newData).forEach(key => {
            const value = newData[key];
            if (typeof value === 'string' && value.includes(`\${${resourceType}.${oldName}.`)) {
                // Perform replacement
                const newValue = value.replace(searchPattern, replacement);
                if (newValue !== value) {
                    newData[key] = newValue;
                    nodeChanged = true;
                    hasChanges = true;
                }
            }
            // Handle arrays/objects if deep references exist (e.g. tags, security group lists)?
            // Usually lists are lists of strings.
            // Let's handle generic object/array recursion if really needed, but explicit fields top level is most common.
            // SGs might be an array of strings?
            if (Array.isArray(value)) {
                // Check if string array
                const newArray = value.map(item => {
                    if (typeof item === 'string' && item.includes(`\${${resourceType}.${oldName}.`)) {
                        nodeChanged = true;
                        hasChanges = true;
                        return item.replace(searchPattern, replacement);
                    }
                    return item;
                });
                if (nodeChanged) newData[key] = newArray;
            }
        });

        // Also check 'extra_hcl' field
        if (newData.extra_hcl && typeof newData.extra_hcl === 'string') {
            if (newData.extra_hcl.includes(`${resourceType}.${oldName}.`)) { // broader check for HCL?
                // In HCL, it might be `resource_type.old_name.id` (without ${} if key is not interpolated?)
                // But usually inputs are interpolations.
                // Let's stick to replacing `${...}` style for now.
                // Or simply `resource_type.old_name.` token?
                // Be careful not to replace `resource_type.old_name_2`.
                // Regex boundary `\b`?

                // Safe strategy: Replace specific interpolation pattern first.
                const newHcl = newData.extra_hcl.replace(searchPattern, replacement);
                if (newHcl !== newData.extra_hcl) {
                    newData.extra_hcl = newHcl;
                    nodeChanged = true;
                    hasChanges = true;
                }
            }
        }

        return nodeChanged ? { ...node, data: newData } : node;
    });

    return hasChanges ? updatedNodes : nodes;
};
