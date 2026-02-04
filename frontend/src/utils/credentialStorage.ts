
export interface AWSCredentials {
    accessKeyId: string;
    secretAccessKey: string;
    region: string;
}

interface StoredCredentials {
    creds: AWSCredentials;
    timestamp: number;
}

const STORAGE_KEY = 'aws_session_creds';
const EXPIRATION_MS = 30 * 60 * 1000; // 30 minutes

export function saveCredentials(creds: AWSCredentials) {
    const data: StoredCredentials = {
        creds,
        timestamp: Date.now()
    };
    try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
        console.error('Failed to save credentials to session storage:', e);
    }
}

export function getCachedCredentials(): AWSCredentials | null {
    try {
        const raw = sessionStorage.getItem(STORAGE_KEY);
        if (!raw) return null;

        const data: StoredCredentials = JSON.parse(raw);
        const age = Date.now() - data.timestamp;

        if (age > EXPIRATION_MS) {
            sessionStorage.removeItem(STORAGE_KEY);
            return null;
        }

        return data.creds;
    } catch (e) {
        console.error('Failed to retrieve credentials:', e);
        return null;
    }
}

export function clearCredentials() {
    sessionStorage.removeItem(STORAGE_KEY);
}
