import * as assert from 'node:assert';
import { escapeHtml, escapeHtmlAttribute, formatLoadError, getNonce, stripAnsi } from '../../utils';

suite('utils.ts unit tests', () => {
    test('stripAnsi removes ANSI color sequences', () => {
        assert.strictEqual(stripAnsi('\x1B[32mgreen\x1B[0m'), 'green');
    });

    test('formatLoadError maps container and CLI errors to friendly messages', () => {
        assert.ok(formatLoadError('ddev could not connect').includes('DDEV'));
        assert.ok(formatLoadError('docker compose failed').includes('Docker Compose'));
        assert.ok(formatLoadError('lando is down').includes('Lando'));
        assert.ok(formatLoadError('bin/magento: No such file or directory').includes('composer'));
        assert.strictEqual(formatLoadError('x'.repeat(130)).length, 121);
    });

    test('escapeHtml and escapeHtmlAttribute escape special characters', () => {
        assert.strictEqual(escapeHtml('<b>&</b>'), '&lt;b&gt;&amp;&lt;/b&gt;');
        assert.strictEqual(escapeHtmlAttribute(`"a'b"`), '&quot;a&#39;b&quot;');
    });

    test('getNonce returns unique 32-char hex tokens', () => {
        const a = getNonce();
        const b = getNonce();
        assert.match(a, /^[0-9a-f]{32}$/);
        assert.notStrictEqual(a, b);
    });
});
