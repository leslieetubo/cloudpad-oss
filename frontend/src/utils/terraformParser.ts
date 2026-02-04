import type { Node, Edge } from 'reactflow';
import { resourceSchemas } from '../data/resourceSchemas';
import { TF_TYPE_MAPPINGS } from './terraformGenerator';

// --- HCL Parser Implementation ---

type TokenType = 'IDENTIFIER' | 'STRING' | 'NUMBER' | 'LBRACE' | 'RBRACE' | 'LBRACKET' | 'RBRACKET' | 'EQUALS' | 'COMMA' | 'EOF';

interface Token {
    type: TokenType;
    value: string;
    line: number;
}

class HCLTokenizer {
    private input: string;
    private position: number = 0;
    private line: number = 1;

    constructor(input: string) {
        this.input = input;
    }

    private peek(): string {
        return this.position < this.input.length ? this.input[this.position] : '';
    }

    private advance(): string {
        const char = this.peek();
        this.position++;
        if (char === '\n') this.line++;
        return char;
    }

    getNextToken(): Token {
        this.skipWhitespace();

        if (this.position >= this.input.length) {
            return { type: 'EOF', value: '', line: this.line };
        }

        const char = this.peek();

        if (char === '{') { this.advance(); return { type: 'LBRACE', value: '{', line: this.line }; }
        if (char === '}') { this.advance(); return { type: 'RBRACE', value: '}', line: this.line }; }
        if (char === '[') { this.advance(); return { type: 'LBRACKET', value: '[', line: this.line }; }
        if (char === ']') { this.advance(); return { type: 'RBRACKET', value: ']', line: this.line }; }
        if (char === '=') { this.advance(); return { type: 'EQUALS', value: '=', line: this.line }; }
        if (char === ',') { this.advance(); return { type: 'COMMA', value: ',', line: this.line }; }

        if (char === '"') return this.readString();
        if (/[0-9]/.test(char)) return this.readNumber();
        if (/[a-zA-Z0-9_\-]/.test(char)) return this.readIdentifier();
        if (char === '#') {
            this.skipComment();
            return this.getNextToken();
        }
        if (char === '/' && this.input[this.position + 1] === '/') {
            this.skipComment();
            return this.getNextToken();
        }

        // Unexpected character, skip
        this.advance();
        return this.getNextToken();
    }

    private skipWhitespace() {
        while (this.position < this.input.length) {
            const char = this.peek();
            if (char === ' ' || char === '\t' || char === '\n' || char === '\r') {
                this.advance();
            } else {
                break;
            }
        }
    }

    private skipComment() {
        while (this.position < this.input.length && this.peek() !== '\n') {
            this.advance();
        }
    }

    private readString(): Token {
        this.advance(); // Skip opening quote
        let value = '';
        while (this.position < this.input.length) {
            const char = this.peek();
            if (char === '"') {
                this.advance(); // Skip closing quote
                break;
            }
            if (char === '\\') {
                this.advance();
                value += this.advance(); // Simple escape handling
            } else {
                value += this.advance();
            }
        }
        return { type: 'STRING', value, line: this.line };
    }

    private readNumber(): Token {
        let value = '';
        while (this.position < this.input.length && /[0-9.]/.test(this.peek())) {
            value += this.advance();
        }
        return { type: 'NUMBER', value, line: this.line };
    }

    private readIdentifier(): Token {
        let value = '';
        while (this.position < this.input.length && /[a-zA-Z0-9_\-.]/.test(this.peek())) {
            value += this.advance();
        }
        return { type: 'IDENTIFIER', value, line: this.line };
    }
}

// Minimal AST Types
interface HCLResource {
    type: string;
    name: string;
    properties: Record<string, any>;
}

class HCLParser {
    private tokenizer: HCLTokenizer;
    private currentToken: Token;

    constructor(input: string) {
        this.tokenizer = new HCLTokenizer(input);
        this.currentToken = this.tokenizer.getNextToken();
    }

    private eat(type: TokenType) {
        if (this.currentToken.type === type) {
            this.currentToken = this.tokenizer.getNextToken();
        } else {
            // console.warn(`Expected ${type}, got ${this.currentToken.type} at line ${this.currentToken.line}`);
        }
    }

    parse(): HCLResource[] {
        const resources: HCLResource[] = [];
        while (this.currentToken.type !== 'EOF') {
            if (this.currentToken.type === 'IDENTIFIER' && this.currentToken.value === 'resource') {
                const res = this.parseResource();
                if (res) resources.push(res);
            } else {
                this.currentToken = this.tokenizer.getNextToken(); // Skip unknown top-level items
            }
        }
        return resources;
    }

    private parseResource(): HCLResource | null {
        this.eat('IDENTIFIER'); // 'resource'

        let type = '';
        let name = '';

        if (this.currentToken.type === 'STRING') {
            type = this.currentToken.value;
            this.eat('STRING');
        }

        if (this.currentToken.type === 'STRING') {
            name = this.currentToken.value;
            this.eat('STRING');
        }

        if (this.currentToken.type === 'LBRACE') {
            this.eat('LBRACE');
            const properties = this.parseBlockBody();
            return { type, name, properties };
        }

        return null;
    }

    private parseBlockBody(): Record<string, any> {
        const props: Record<string, any> = {};

        while (this.currentToken.type !== 'RBRACE' && this.currentToken.type !== 'EOF') {
            if (this.currentToken.type === 'IDENTIFIER') {
                const key = this.currentToken.value;
                this.eat('IDENTIFIER');

                // Case 1: key = value
                if ((this.currentToken as Token).type === 'EQUALS') {
                    this.eat('EQUALS');
                    props[key] = this.parseValue();
                }
                // Case 2: nested_block { ... }
                else if ((this.currentToken as Token).type === 'LBRACE') {
                    this.eat('LBRACE');
                    const blockVal = this.parseBlockBody();
                    // Handle repeated blocks (e.g. ingress rules) by making array
                    if (props[key]) {
                        if (Array.isArray(props[key])) {
                            props[key].push(blockVal);
                        } else {
                            props[key] = [props[key], blockVal];
                        }
                    } else {
                        props[key] = blockVal;
                    }
                }
            } else {
                // Recover
                this.currentToken = this.tokenizer.getNextToken();
            }
        }
        this.eat('RBRACE');
        return props;
    }

    private parseValue(): any {
        if (this.currentToken.type === 'STRING') {
            const val = this.currentToken.value;
            this.eat('STRING');
            return val;
        }
        if (this.currentToken.type === 'NUMBER') {
            const val = Number(this.currentToken.value);
            this.eat('NUMBER');
            return val;
        }
        if (this.currentToken.type === 'IDENTIFIER') {
            // boolean or reference
            const val = this.currentToken.value;
            this.eat('IDENTIFIER');
            if (val === 'true') return true;
            if (val === 'false') return false;
            // It's a reference (e.g. aws_vpc.main.id)
            // We return it as a special reference string to be processed later
            return `__REF__${val}`;
        }
        if (this.currentToken.type === 'LBRACKET') {
            this.eat('LBRACKET');
            const arr = [];
            // TS thinks currentToken.type is still LBRACKET because of the if guard above
            // We use a type assertion to reset narrowing
            while ((this.currentToken as Token).type !== 'RBRACKET' && (this.currentToken as Token).type !== 'EOF') {
                arr.push(this.parseValue());
                if ((this.currentToken as Token).type === 'COMMA') this.eat('COMMA');
            }
            this.eat('RBRACKET');
            return arr;
        }
        if (this.currentToken.type === 'LBRACE') {
            // Map
            this.eat('LBRACE');
            const mapVal = this.parseBlockBody();
            return mapVal;
        }
        return null;
    }
}

// --- Main Parsing Function ---

export const parseTerraform = (code: string): { nodes: Node[], edges: Edge[] } => {
    // 1. Parse HCL to AST
    const parser = new HCLParser(code);
    const resources = parser.parse();

    const nodes: Node[] = [];
    const edges: Edge[] = [];
    const resourceMap = new Map<string, string>(); // "type.name" -> nodeId

    // Reverse mapping for types (aws_instance -> aws-ec2)
    const tfToInternalType: Record<string, string> = {};
    Object.entries(TF_TYPE_MAPPINGS).forEach(([internal, tf]) => {
        tfToInternalType[tf] = internal;
    });

    // 2. Create Nodes
    resources.forEach((res, index) => {
        // Find internal type
        // 1. Try direct match from TF_TYPE_MAPPINGS
        // 2. Fallback to replacing _ with -
        let internalType = tfToInternalType[res.type] || res.type.replace(/_/g, '-');

        let schema = resourceSchemas[internalType];

        // If exact match failed, try to find by fuzzy match
        if (!schema) {
            // Sometimes mapping misses, e.g. aws_s3_bucket -> aws-s3-bucket is roughly same
            // but specific ones might differ.
            // Keep internalType as is if no schema found, will use generic node?
            // Or fallback to aws-generic
        }

        if (!schema) {
            // Check if it's a known missing one or create generic
            internalType = 'aws-generic';
            schema = resourceSchemas['aws-generic'];
        }

        const nodeId = `node_${res.type}_${res.name}`;
        resourceMap.set(`${res.type}.${res.name}`, nodeId);

        // Extract label from Name tag if present, else use resource name
        let label = res.name;
        if (res.properties.tags && res.properties.tags.Name) {
            label = res.properties.tags.Name;
        }

        // Clean properties for data
        const dataProps: any = { ...res.properties };

        // Flatten simple properties that match schema fields
        // For now, we populate 'data' with flattened props because our Node data structure is flat
        // e.g. data.bucket = "name"

        const nodeData: any = {
            label,
            type: internalType,
            ...dataProps,
            terraformId: `${res.type}.${res.name}`
        };

        // Special handling for tags (often a map, but we might store as string or object?)
        // Our generator expects data.tags to be... handled in generator.

        const node: Node = {
            id: nodeId,
            type: schema?.isContainer ? 'container' : 'resource',
            position: { x: (index % 5) * 250, y: Math.floor(index / 5) * 150 }, // Initial Layout grid
            data: nodeData,
            style: schema?.isContainer ? { width: 300, height: 200, zIndex: -1 } : undefined,
        };

        nodes.push(node);
    });

    // 3. Create Edges
    resources.forEach((res) => {
        const sourceId = resourceMap.get(`${res.type}.${res.name}`);
        if (!sourceId) return;

        // Recursive search for references in properties
        const findRefs = (obj: any) => {
            if (typeof obj === 'string') {
                if (obj.startsWith('__REF__')) {
                    const refChain = obj.replace('__REF__', '');
                    // refChain = aws_vpc.main.id
                    // We need to match type.name
                    const parts = refChain.split('.');
                    if (parts.length >= 2) {
                        const targetKey = `${parts[0]}.${parts[1]}`;
                        const targetId = resourceMap.get(targetKey);
                        if (targetId && targetId !== sourceId) {
                            // Create Edge
                            // Edge direction: Source depends on Target?
                            // In Terraform: Resource A refs Resource B. A depends on B.
                            // Visual Edge: Usually A -> B (A points to B).
                            const edgeId = `edge_${sourceId}_${targetId}`;
                            // Check duplicates
                            if (!edges.some(e => e.id === edgeId)) {
                                edges.push({
                                    id: edgeId,
                                    source: sourceId,
                                    target: targetId,
                                    type: 'floating',
                                    animated: true
                                });
                            }
                        }
                    }
                }
            } else if (typeof obj === 'object' && obj !== null) {
                Object.values(obj).forEach(findRefs);
            }
        };

        findRefs(res.properties);
    });

    return { nodes, edges };
};
