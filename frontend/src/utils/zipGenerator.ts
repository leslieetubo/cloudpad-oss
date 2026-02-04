import JSZip from 'jszip';

import type { Node } from 'reactflow';
import { organizeTerraformByFiles } from './terraformFileOrganizer';

// Helper for file-saver since it might not have types or be installed
// We can just use a simple anchor tag download if file-saver is an issue, 
// but let's try to use a simple blob download function first to avoid extra deps if possible,
// or just use the standard way.
// Actually, let's just implement a simple download trigger.

const downloadBlob = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
};

export const downloadCodeZip = async (nodes: Node[]) => {
    const zip = new JSZip();
    const files = organizeTerraformByFiles(nodes);

    files.forEach(file => {
        zip.file(file.name, file.content);
    });

    try {
        const content = await zip.generateAsync({
            type: 'blob',
            mimeType: 'application/zip'
        });
        downloadBlob(content, 'terraform-project.zip');
    } catch (error) {
        console.error('Failed to generate zip:', error);
    }
};
