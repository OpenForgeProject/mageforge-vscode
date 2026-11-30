const ALLOWED_PROTOCOLS = ['http:', 'https:'];

/**
 * Validate that a value is a safe URL for opening in an external browser.
 * Pass `httpsOnly: true` to require encrypted `https:` URLs.
 */
export function isAllowedExternalUrl(value: string, httpsOnly: boolean = false): boolean {
    try {
        const url = new URL(value);
        if (httpsOnly) {
            return url.protocol === 'https:';
        }
        return ALLOWED_PROTOCOLS.includes(url.protocol);
    } catch {
        return false;
    }
}
