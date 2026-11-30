import * as assert from 'assert';
import mockRequire = require('mock-require');
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { createMockWebviewView, restoreVscodeMock } from './setup';

function makeTestUrl(path: string): string {
    return `https://github.com/${path}`;
}

type MockMagento = {
    getMagentoRoot: () => string | undefined;
    getExecutionEnvironment: (root: string) => string;
};

function loadWelcomeProvider(magentoMock: MockMagento) {
    mockRequire('../../magento', magentoMock);
    return mockRequire.reRequire('../../welcomeProvider') as typeof import('../../welcomeProvider');
}

suite('welcomeProvider.ts unit tests', () => {
    let sandbox: string;

    setup(() => {
        sandbox = fs.mkdtempSync(path.join(os.tmpdir(), 'mageforge-welcome-test-'));
    });

    teardown(() => {
        mockRequire.stop('../../magento');
        restoreVscodeMock();
        fs.rmSync(sandbox, { recursive: true, force: true });
    });

    function createMagentoRoot(): string {
        fs.mkdirSync(path.join(sandbox, 'bin', 'magento'), { recursive: true });
        return sandbox;
    }

    test('renders welcome HTML with environment badge', async () => {
        const { WelcomeViewProvider } = loadWelcomeProvider({
            getMagentoRoot: () => createMagentoRoot(),
            getExecutionEnvironment: () => 'ddev',
        });

        const provider = new WelcomeViewProvider({ fsPath: '/ext' } as import('vscode').Uri);
        const view = createMockWebviewView();
        await provider.resolveWebviewView(view as unknown as import('vscode').WebviewView);

        assert.ok(view.webview.html.includes('DDEV'));
        assert.ok(view.webview.html.includes('badge-website'));
        assert.ok(view.webview.html.includes('badge-website-pill'));
        assert.ok(view.webview.html.includes('https://openforgeproject.github.io/mageforge/'));
        assert.ok(view.webview.html.includes('Build Theme'));
        assert.ok(view.webview.html.includes('mageforge.theme.build'));
    });

    test('renders configured quick actions', async () => {
        const vscode = require('vscode');
        vscode.workspace.getConfiguration = () => ({
            get: <T>(_key: string, defaultValue?: T): T => defaultValue as T,
        });

        const { WelcomeViewProvider } = loadWelcomeProvider({
            getMagentoRoot: () => createMagentoRoot(),
            getExecutionEnvironment: () => 'local',
        });

        const provider = new WelcomeViewProvider({ fsPath: '/ext' } as import('vscode').Uri);
        const view = createMockWebviewView();
        await provider.resolveWebviewView(view as unknown as import('vscode').WebviewView);

        assert.ok(view.webview.html.includes('Build Theme'));
        assert.ok(view.webview.html.includes('Rate'));
    });

    test('falls back to defaults when quick actions setting is undefined', async () => {
        const vscode = require('vscode');
        vscode.workspace.getConfiguration = () => ({
            get: <T>(_key: string, defaultValue?: T): T => defaultValue as T,
        });

        const { WelcomeViewProvider } = loadWelcomeProvider({
            getMagentoRoot: () => createMagentoRoot(),
            getExecutionEnvironment: () => 'local',
        });

        const provider = new WelcomeViewProvider({ fsPath: '/ext' } as import('vscode').Uri);
        const view = createMockWebviewView();
        await provider.resolveWebviewView(view as unknown as import('vscode').WebviewView);

        assert.ok(view.webview.html.includes('Build Theme'));
        assert.ok(view.webview.html.includes('Feature Request'));
        assert.ok(view.webview.html.includes('template=feature_request.yml'));
        assert.ok(!view.webview.html.includes('template=feature_request.md'));
    });

    test('preserves an explicitly empty quickActions array without resetting to defaults', async () => {
        const vscode = require('vscode');
        vscode.workspace.getConfiguration = () => ({
            get: <T>(key: string, defaultValue?: T): T =>
                (key === 'quickActions' ? [] : defaultValue) as T,
        });

        const { WelcomeViewProvider } = loadWelcomeProvider({
            getMagentoRoot: () => createMagentoRoot(),
            getExecutionEnvironment: () => 'local',
        });

        const provider = new WelcomeViewProvider({ fsPath: '/ext' } as import('vscode').Uri);
        const view = createMockWebviewView();
        await provider.resolveWebviewView(view as unknown as import('vscode').WebviewView);

        assert.ok(!view.webview.html.includes('Build Theme'));
        assert.ok(!view.webview.html.includes('Feature Request'));
        assert.ok(view.webview.html.includes('btn-add-quick-action'));
    });

    test('maps legacy codicon names to valid Tabler icons', async () => {
        const vscode = require('vscode');
        vscode.workspace.getConfiguration = () => ({
            get: <T>(_key: string, defaultValue?: T): T =>
                [
                    { label: 'Themes', command: 'mageforge.theme.list', icon: 'list-unordered' },
                    { label: 'Tokens', command: 'mageforge.hyva.tokens', icon: 'symbol-color' },
                ] as unknown as T,
        });

        const { WelcomeViewProvider } = loadWelcomeProvider({
            getMagentoRoot: () => createMagentoRoot(),
            getExecutionEnvironment: () => 'local',
        });

        const provider = new WelcomeViewProvider({ fsPath: '/ext' } as import('vscode').Uri);
        const view = createMockWebviewView();
        await provider.resolveWebviewView(view as unknown as import('vscode').WebviewView);

        assert.ok(view.webview.html.includes('ti-list'));
        assert.ok(!view.webview.html.includes('ti-list-unordered'));
        assert.ok(view.webview.html.includes('ti-palette'));
        assert.ok(!view.webview.html.includes('ti-symbol-color'));
    });

    test('filters invalid quick actions from settings', async () => {
        const vscode = require('vscode');
        vscode.workspace.getConfiguration = () => ({
            get: <T>(_key: string, defaultValue?: T): T =>
                [
                    { label: 'Valid', command: 'mageforge.theme.build', icon: 'hammer' },
                    { label: 'Bad URL', url: 'javascript:alert(1)', icon: 'bug' },
                    { label: 'HTTP URL', url: 'http://example.com', icon: 'bug' },
                    { label: 'No action', icon: 'bug' },
                    {
                        label: 'External command',
                        command: 'workbench.action.closeAllEditors',
                        icon: 'bug',
                    },
                ] as unknown as T,
        });

        const { WelcomeViewProvider } = loadWelcomeProvider({
            getMagentoRoot: () => createMagentoRoot(),
            getExecutionEnvironment: () => 'local',
        });

        const provider = new WelcomeViewProvider({ fsPath: '/ext' } as import('vscode').Uri);
        const view = createMockWebviewView();
        await provider.resolveWebviewView(view as unknown as import('vscode').WebviewView);

        assert.ok(view.webview.html.includes('Valid'));
        assert.ok(!view.webview.html.includes('Bad URL'));
        assert.ok(!view.webview.html.includes('HTTP URL'));
        assert.ok(!view.webview.html.includes('No action'));
        assert.ok(!view.webview.html.includes('External command'));
        assert.ok(!view.webview.html.includes('cdn.jsdelivr.net'));
        assert.ok(view.webview.html.includes('tabler-icons.min.css'));
    });

    test('renders remove buttons and add/edit buttons when Magento root exists', async () => {
        const vscode = require('vscode');
        vscode.workspace.getConfiguration = () => ({
            get: <T>(_key: string, defaultValue?: T): T => defaultValue as T,
        });

        const { WelcomeViewProvider } = loadWelcomeProvider({
            getMagentoRoot: () => createMagentoRoot(),
            getExecutionEnvironment: () => 'local',
        });

        const provider = new WelcomeViewProvider({ fsPath: '/ext' } as import('vscode').Uri);
        const view = createMockWebviewView();
        await provider.resolveWebviewView(view as unknown as import('vscode').WebviewView);

        assert.ok(view.webview.html.includes('data-remove-index="0"'));
        assert.ok(view.webview.html.includes('btn-add-quick-action'));
        assert.ok(view.webview.html.includes('btn-edit-quick-actions'));
    });

    test('does not render manage buttons without Magento root', async () => {
        const vscode = require('vscode');
        vscode.workspace.getConfiguration = () => ({
            get: <T>(_key: string, defaultValue?: T): T => defaultValue as T,
        });

        const { WelcomeViewProvider } = loadWelcomeProvider({
            getMagentoRoot: () => undefined,
            getExecutionEnvironment: () => 'local',
        });

        const provider = new WelcomeViewProvider({ fsPath: '/ext' } as import('vscode').Uri);
        const view = createMockWebviewView();
        await provider.resolveWebviewView(view as unknown as import('vscode').WebviewView);

        assert.ok(!view.webview.html.includes('<button class="action action-add"'));
        assert.ok(!view.webview.html.includes('<button class="action action-edit"'));
        assert.ok(!view.webview.html.includes('class="action-remove"'));
    });

    test('handles webviewReady message by sending version info and caches latest release lookup', async () => {
        const root = createMagentoRoot();
        fs.mkdirSync(path.join(root, 'vendor', 'composer'), { recursive: true });
        fs.writeFileSync(
            path.join(root, 'vendor', 'composer', 'installed.json'),
            JSON.stringify({
                packages: [{ name: 'openforgeproject/mageforge', version: '1.2.3' }],
            }),
        );

        let fetchCalls = 0;
        const originalFetch = globalThis.fetch;
        globalThis.fetch = (async () => {
            fetchCalls++;
            return {
                ok: true,
                json: async () => ({ tag_name: 'v1.3.0' }),
            } as Response;
        }) as typeof fetch;

        try {
            const { WelcomeViewProvider, resetLatestVersionCache } = loadWelcomeProvider({
                getMagentoRoot: () => root,
                getExecutionEnvironment: () => 'local',
            });
            resetLatestVersionCache();

            const provider = new WelcomeViewProvider({ fsPath: '/ext' } as import('vscode').Uri);
            const view = createMockWebviewView();
            await provider.resolveWebviewView(view as unknown as import('vscode').WebviewView);

            assert.ok(view.webview.onDidReceiveMessageHandler);
            view.webview.onDidReceiveMessageHandler!({ type: 'webviewReady' });

            let versionMessage = view.webview.messages.find((m) => m.type === 'versionInfo');
            for (let i = 0; i < 50 && !versionMessage; i++) {
                await new Promise((resolve) => setTimeout(resolve, 10));
                versionMessage = view.webview.messages.find((m) => m.type === 'versionInfo');
            }

            assert.ok(versionMessage, `messages: ${JSON.stringify(view.webview.messages)}`);
            assert.strictEqual(versionMessage.mageforge, '1.2.3');
            assert.strictEqual(versionMessage.latest, '1.3.0');
            assert.strictEqual(versionMessage.outdated, true);
            assert.strictEqual(fetchCalls, 1);

            // A second visibility/ready refresh should use the in-memory TTL cache.
            view.webview.onDidReceiveMessageHandler!({ type: 'webviewReady' });
            await new Promise((resolve) => setTimeout(resolve, 20));
            assert.strictEqual(fetchCalls, 1);
        } finally {
            globalThis.fetch = originalFetch;
        }
    });

    test('falls back to GitHub release redirect when API call fails', async () => {
        const originalFetch = globalThis.fetch;
        globalThis.fetch = (async (input: string | URL | Request) => {
            const url = typeof input === 'string' ? input : input.toString();
            if (url.includes('api.github.com')) {
                return { ok: false } as Response;
            }
            return {
                ok: false,
                url,
                headers: new Headers({
                    location: 'https://github.com/OpenForgeProject/mageforge/releases/tag/v1.5.0',
                }),
            } as Response;
        }) as typeof fetch;

        try {
            const { WelcomeViewProvider, resetLatestVersionCache } = loadWelcomeProvider({
                getMagentoRoot: () => undefined,
                getExecutionEnvironment: () => 'local',
            });
            resetLatestVersionCache();

            const provider = new WelcomeViewProvider({ fsPath: '/ext' } as import('vscode').Uri);
            const latest = await (provider as any).getLatestMageforgeVersion();
            assert.strictEqual(latest, '1.5.0');
        } finally {
            globalThis.fetch = originalFetch;
        }
    });

    test('webview message with url opens external link', async () => {
        const vscode = require('vscode');
        const { WelcomeViewProvider } = loadWelcomeProvider({
            getMagentoRoot: () => createMagentoRoot(),
            getExecutionEnvironment: () => 'local',
        });

        const provider = new WelcomeViewProvider({ fsPath: '/ext' } as import('vscode').Uri);
        const view = createMockWebviewView();
        await provider.resolveWebviewView(view as unknown as import('vscode').WebviewView);
        const testUrl = makeTestUrl('OpenForgeProject/mageforge');

        view.webview.onDidReceiveMessageHandler!({
            url: testUrl,
        });

        await new Promise((resolve) => setTimeout(resolve, 10));
        assert.ok(vscode.env.openedExternals.includes(testUrl));
    });

    test('webview message with dangerous url is ignored', async () => {
        const vscode = require('vscode');
        const { WelcomeViewProvider } = loadWelcomeProvider({
            getMagentoRoot: () => createMagentoRoot(),
            getExecutionEnvironment: () => 'local',
        });

        const provider = new WelcomeViewProvider({ fsPath: '/ext' } as import('vscode').Uri);
        const view = createMockWebviewView();
        await provider.resolveWebviewView(view as unknown as import('vscode').WebviewView);

        view.webview.onDidReceiveMessageHandler!({
            url: 'javascript:alert(1)',
        });
        view.webview.onDidReceiveMessageHandler!({
            url: 'http://insecure.example.com',
        });

        await new Promise((resolve) => setTimeout(resolve, 10));
        assert.strictEqual(vscode.env.openedExternals.length, 0);
    });

    test('webview message with command executes command', async () => {
        const vscode = require('vscode');
        const { WelcomeViewProvider } = loadWelcomeProvider({
            getMagentoRoot: () => createMagentoRoot(),
            getExecutionEnvironment: () => 'local',
        });

        const provider = new WelcomeViewProvider({ fsPath: '/ext' } as import('vscode').Uri);
        const view = createMockWebviewView();
        await provider.resolveWebviewView(view as unknown as import('vscode').WebviewView);

        view.webview.onDidReceiveMessageHandler!({
            command: 'mageforge.theme.build',
        });

        await new Promise((resolve) => setTimeout(resolve, 10));
        assert.ok(vscode.commands.executedCommands.includes('mageforge.theme.build'));
    });

    test('webview message with non-mageforge command is rejected', async () => {
        const vscode = require('vscode');
        const { WelcomeViewProvider } = loadWelcomeProvider({
            getMagentoRoot: () => createMagentoRoot(),
            getExecutionEnvironment: () => 'local',
        });

        const provider = new WelcomeViewProvider({ fsPath: '/ext' } as import('vscode').Uri);
        const view = createMockWebviewView();
        await provider.resolveWebviewView(view as unknown as import('vscode').WebviewView);

        view.webview.onDidReceiveMessageHandler!({
            command: 'workbench.action.closeAllEditors',
        });

        await new Promise((resolve) => setTimeout(resolve, 10));
        assert.ok(!vscode.commands.executedCommands.includes('workbench.action.closeAllEditors'));
    });

    test('escapes HTML in quick action labels and attributes', async () => {
        const vscode = require('vscode');
        vscode.workspace.getConfiguration = () => ({
            get: <T>(): T =>
                [
                    {
                        label: '<img src=x onerror=alert(1)> "Quote"',
                        command: 'mageforge.theme.build',
                        icon: 'hammer"><script>alert(1)</script>',
                    },
                ] as unknown as T,
        });

        const { WelcomeViewProvider } = loadWelcomeProvider({
            getMagentoRoot: () => createMagentoRoot(),
            getExecutionEnvironment: () => 'local',
        });

        const provider = new WelcomeViewProvider({ fsPath: '/ext' } as import('vscode').Uri);
        const view = createMockWebviewView();
        await provider.resolveWebviewView(view as unknown as import('vscode').WebviewView);

        assert.ok(!view.webview.html.includes('<img src=x onerror=alert(1)>'));
        assert.ok(!view.webview.html.includes('<script>alert(1)</script>'));
        assert.ok(view.webview.html.includes('&lt;img src=x onerror=alert(1)&gt;'));
    });

    test('isOutdated detects older versions', async () => {
        const { WelcomeViewProvider } = loadWelcomeProvider({
            getMagentoRoot: () => undefined,
            getExecutionEnvironment: () => 'local',
        });

        const provider = new WelcomeViewProvider({ fsPath: '/ext' } as import('vscode').Uri);
        assert.strictEqual((provider as any).isOutdated('1.2.3', '1.2.4'), true);
        assert.strictEqual((provider as any).isOutdated('1.2.3', '1.3.0'), true);
        assert.strictEqual((provider as any).isOutdated('1.2.3', '2.0.0'), true);
        assert.strictEqual((provider as any).isOutdated('1.2.3', '1.2.3'), false);
        assert.strictEqual((provider as any).isOutdated('1.2.3', '1.2.2'), false);
        assert.strictEqual((provider as any).isOutdated('v1.2.3', '1.2.3'), false);
        assert.strictEqual((provider as any).isOutdated('v1.2.2', 'v1.2.3'), true);
    });

    test('strips leading v from installed.json version', async () => {
        const root = createMagentoRoot();
        fs.mkdirSync(path.join(root, 'vendor', 'composer'), { recursive: true });
        fs.writeFileSync(
            path.join(root, 'vendor', 'composer', 'installed.json'),
            JSON.stringify({
                packages: [{ name: 'openforgeproject/mageforge', version: 'v1.4.0' }],
            }),
        );

        const { WelcomeViewProvider } = loadWelcomeProvider({
            getMagentoRoot: () => root,
            getExecutionEnvironment: () => 'local',
        });

        const provider = new WelcomeViewProvider({ fsPath: '/ext' } as import('vscode').Uri);
        const version = await (provider as any).getMageforgeVersion(root);
        assert.strictEqual(version, '1.4.0');
    });

    test('disposes webview listeners when view is disposed', async () => {
        const vscode = require('vscode');
        let configDisposed = false;
        vscode.workspace.onDidChangeConfiguration = () => ({
            dispose: () => {
                configDisposed = true;
            },
        });

        const { WelcomeViewProvider } = loadWelcomeProvider({
            getMagentoRoot: () => createMagentoRoot(),
            getExecutionEnvironment: () => 'local',
        });

        const provider = new WelcomeViewProvider({ fsPath: '/ext' } as import('vscode').Uri);
        const view = createMockWebviewView();
        await provider.resolveWebviewView(view as unknown as import('vscode').WebviewView);

        assert.ok(view.onDidDisposeHandler);
        assert.ok(view.webview.onDidReceiveMessageHandler);
        assert.ok(view.onDidChangeVisibilityHandler);

        view.onDidDisposeHandler!();

        assert.strictEqual(configDisposed, true);
        assert.strictEqual(view.webview.onDidReceiveMessageHandler, undefined);
        assert.strictEqual(view.onDidChangeVisibilityHandler, undefined);
    });
});
