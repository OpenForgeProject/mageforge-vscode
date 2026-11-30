import * as crypto from 'node:crypto';

/** Strip ANSI escape sequences (colors, cursor movement) from console output. */
export function stripAnsi(text: string): string {
    return text.replace(/\x1B(?:[@-Z\\-_]|\[[0-?]*[ -/]*[@-~])/g, '');
}

/**
 * Convert a raw command failure into a user-friendly error message.
 * Long messages are truncated so they do not break the tree view layout.
 */
export function formatLoadError(message: string): string {
    const normalized = message.toLowerCase();

    if (
        normalized.includes('ddev') &&
        /not (running|started)|could not|failed|unable/i.test(message)
    ) {
        return 'DDEV is not running. Start the project with `ddev start` and try again.';
    }
    if (normalized.includes('docker-compose') || normalized.includes('docker compose')) {
        return 'Docker Compose service unavailable. Check that containers are running.';
    }
    if (normalized.includes('lando')) {
        return 'Lando environment unavailable. Start the project with `lando start`.';
    }
    if (normalized.includes('command not found') || normalized.includes('no such file')) {
        return 'MageForge CLI not found. Run `composer require openforgeproject/mageforge`.';
    }

    return message.length > 120 ? `${message.slice(0, 120)}…` : message;
}

export function escapeHtml(text: string): string {
    return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function escapeHtmlAttribute(text: string): string {
    return escapeHtml(text).replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

/** Generate a cryptographically random CSP nonce for webview inline scripts. */
export function getNonce(): string {
    return crypto.randomBytes(16).toString('hex');
}
