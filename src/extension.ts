import * as path from 'node:path';
import * as vscode from 'vscode';
import {
    CommandsProvider,
    getAvailableMageforgeCommands,
    MAGEFORGE_COMMANDS,
    MageforgeCommand,
} from './commandsProvider';
import { ThemeTreeItem, ThemesProvider } from './themesProvider';
import { getQuickActions, WelcomeViewProvider } from './welcomeProvider';
import { ChangelogViewProvider } from './changelogProvider';
import {
    buildCommandLine,
    buildComposerUpdateCommand,
    getMagentoRoot,
    runInTerminal,
} from './magento';

export function activate(context: vscode.ExtensionContext) {
    const commandsProvider = new CommandsProvider();
    const themesProvider = new ThemesProvider();
    const changelogProvider = new ChangelogViewProvider(context.extensionUri);

    // Show menu entries immediately - the extension handles missing Magento gracefully.
    void vscode.commands.executeCommand('setContext', 'mageforge.active', true);

    context.subscriptions.push(
        vscode.window.registerWebviewViewProvider(
            WelcomeViewProvider.viewType,
            new WelcomeViewProvider(context.extensionUri),
        ),
        vscode.window.registerTreeDataProvider('mageforge.commands', commandsProvider),
        vscode.window.createTreeView('mageforge.themes', { treeDataProvider: themesProvider }),
    );

    // Refresh dynamic views when MageForge settings change.
    context.subscriptions.push(
        vscode.workspace.onDidChangeConfiguration((event) => {
            if (event.affectsConfiguration('mageforge')) {
                commandsProvider.refresh();
                themesProvider.refresh();
            }
        }),
    );

    // Notify the user and open the changelog after the extension was updated.
    void showUpdateNotificationIfNeeded(context, changelogProvider);

    // Register one VS Code command per MageForge CLI command.
    for (const cmd of MAGEFORGE_COMMANDS) {
        context.subscriptions.push(
            vscode.commands.registerCommand(cmd.id, async (item?: ThemeTreeItem) => {
                await runMageforgeCommand(cmd, themesProvider, item);
            }),
        );
    }

    // Inline text-only aliases for the themes view.
    const buildCmd = MAGEFORGE_COMMANDS.find((c) => c.id === 'mageforge.theme.build')!;
    const watchCmd = MAGEFORGE_COMMANDS.find((c) => c.id === 'mageforge.theme.watch')!;
    context.subscriptions.push(
        vscode.commands.registerCommand('mageforge.theme.buildInline', (item?: ThemeTreeItem) =>
            runMageforgeCommand(buildCmd, themesProvider, item),
        ),
        vscode.commands.registerCommand('mageforge.theme.watchInline', (item?: ThemeTreeItem) =>
            runMageforgeCommand(watchCmd, themesProvider, item),
        ),
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('mageforge.refreshCommands', () =>
            commandsProvider.refresh(),
        ),
        vscode.commands.registerCommand('mageforge.refreshThemes', () => themesProvider.refresh()),
        vscode.commands.registerCommand('mageforge.addQuickAction', () => addQuickAction()),
        vscode.commands.registerCommand('mageforge.removeQuickAction', (index: number) =>
            removeQuickAction(index),
        ),
        vscode.commands.registerCommand('mageforge.settingsQuickActions', () =>
            settingsQuickActions(),
        ),
        vscode.commands.registerCommand(
            'mageforge.reorderQuickAction',
            (fromIndex: number, toIndex: number) => reorderQuickAction(fromIndex, toIndex),
        ),
        vscode.commands.registerCommand(
            'mageforge.template.overrideFile',
            async (uri?: vscode.Uri) => {
                await overrideFile(uri, themesProvider);
            },
        ),
        vscode.commands.registerCommand('mageforge.showChangelog', () => {
            changelogProvider.show(`v${context.extension.packageJSON.version}`);
        }),
        vscode.commands.registerCommand('mageforge.updateMageforge', () => {
            const magentoRoot = getMagentoRoot();
            if (!magentoRoot) {
                void vscode.window.showErrorMessage('MageForge: No workspace folder open.');
                return;
            }
            runInTerminal('MageForge Update', buildComposerUpdateCommand(magentoRoot), magentoRoot);
            void vscode.window.showInformationMessage(
                'MageForge: Updating the MageForge CLI package in the terminal.',
            );
        }),
    );
}

/**
 * Let the user pick a MageForge command that is not already a quick action and
 * append it to the `mageforge.quickActions` setting.
 */
async function addQuickAction(): Promise<void> {
    const magentoRoot = getMagentoRoot();
    if (!magentoRoot) {
        void vscode.window.showErrorMessage('MageForge: No workspace folder open.');
        return;
    }

    const config = vscode.workspace.getConfiguration('mageforge');
    const currentActions = getQuickActions();

    let availableCliCommands: string[];
    try {
        availableCliCommands = await getAvailableMageforgeCommands(magentoRoot);
    } catch {
        void vscode.window.showErrorMessage(
            'MageForge: Could not load available commands. Is the MageForge CLI installed?',
        );
        return;
    }

    const commandByCli = new Map(MAGEFORGE_COMMANDS.map((cmd) => [cmd.cliCommand, cmd]));
    const existingCommands = new Set(
        currentActions.filter((a) => a.command).map((a) => a.command!),
    );

    const choices = availableCliCommands
        .map((cliCommand) => commandByCli.get(cliCommand))
        .filter((cmd): cmd is MageforgeCommand => Boolean(cmd))
        .filter((cmd) => !existingCommands.has(cmd.id))
        .map((cmd) => ({
            label: cmd.label,
            description: cmd.description,
            mageforgeCommand: cmd,
        }));

    if (choices.length === 0) {
        void vscode.window.showInformationMessage(
            'MageForge: All available commands are already quick actions.',
        );
        return;
    }

    const picked = await vscode.window.showQuickPick(choices, {
        placeHolder: 'Select a command to add as quick action',
    });
    if (!picked) {
        return;
    }

    const icon = await pickQuickActionIcon(picked.mageforgeCommand.label);
    if (!icon) {
        return;
    }

    const newAction = {
        label: picked.mageforgeCommand.label,
        command: picked.mageforgeCommand.id,
        icon,
    };

    await config.update(
        'quickActions',
        [...currentActions, newAction],
        vscode.ConfigurationTarget.Workspace,
    );
    void vscode.window.showInformationMessage(
        `MageForge: Added "${picked.mageforgeCommand.label}" to quick actions.`,
    );
}

/**
 * Reorder quick actions by moving an item from one index to another.
 */
async function reorderQuickAction(fromIndex: number, toIndex: number): Promise<void> {
    const config = vscode.workspace.getConfiguration('mageforge');
    const currentActions = getQuickActions();

    if (
        fromIndex < 0 ||
        fromIndex >= currentActions.length ||
        toIndex < 0 ||
        toIndex >= currentActions.length ||
        fromIndex === toIndex
    ) {
        return;
    }

    const updated = [...currentActions];
    const [moved] = updated.splice(fromIndex, 1);
    updated.splice(toIndex, 0, moved);

    await config.update('quickActions', updated, vscode.ConfigurationTarget.Workspace);
}

/**
 * Remove a quick action by its index in the settings array.
 */
async function removeQuickAction(index: number): Promise<void> {
    const config = vscode.workspace.getConfiguration('mageforge');
    const currentActions = getQuickActions();

    if (index < 0 || index >= currentActions.length) {
        return;
    }

    const removed = currentActions[index];
    const updated = [...currentActions.slice(0, index), ...currentActions.slice(index + 1)];

    await config.update('quickActions', updated, vscode.ConfigurationTarget.Workspace);
    void vscode.window.showInformationMessage(
        `MageForge: Removed "${removed.label}" from quick actions.`,
    );
}

/**
 * Open settings.json with the mageforge.quickActions key focused so the user
 * can reorder, rename and change icons manually.
 */
async function settingsQuickActions(): Promise<void> {
    await vscode.commands.executeCommand('workbench.action.openSettings', 'mageforge');
}

/**
 * Let the user pick a Tabler icon for the new quick action.
 */
async function pickQuickActionIcon(commandLabel: string): Promise<string | undefined> {
    const icons = [
        { label: 'Hammer', codicon: 'tools', icon: 'hammer' },
        { label: 'Eye', codicon: 'eye', icon: 'eye' },
        { label: 'Search', codicon: 'search', icon: 'search' },
        { label: 'Checklist', codicon: 'checklist', icon: 'checklist' },
        { label: 'Tools', codicon: 'tools', icon: 'tools' },
        { label: 'Trash', codicon: 'trash', icon: 'trash' },
        { label: 'List', codicon: 'list-unordered', icon: 'list' },
        { label: 'Copy', codicon: 'copy', icon: 'copy' },
        { label: 'Cloud Download', codicon: 'cloud-download', icon: 'cloud-download' },
        { label: 'Pulse', codicon: 'pulse', icon: 'heartbeat' },
        { label: 'Info', codicon: 'info', icon: 'info-circle' },
        { label: 'Star', codicon: 'star', icon: 'star' },
        { label: 'Bulb', codicon: 'lightbulb', icon: 'bulb' },
        { label: 'Color', codicon: 'symbol-color', icon: 'palette' },
        { label: 'Refresh', codicon: 'refresh', icon: 'refresh' },
        { label: 'Shield', codicon: 'shield', icon: 'shield' },
        { label: 'Package', codicon: 'package', icon: 'package' },
        { label: 'Rocket', codicon: 'rocket', icon: 'rocket' },
        { label: 'Settings', codicon: 'settings-gear', icon: 'settings' },
        { label: 'Terminal', codicon: 'terminal', icon: 'terminal' },
    ];

    const choices = icons.map((item) => ({
        label: `$(${item.codicon}) ${item.label}`,
        icon: item.icon,
    }));

    const picked = await vscode.window.showQuickPick(choices, {
        placeHolder: `Select an icon for "${commandLabel}"`,
    });

    return picked?.icon;
}

/**
 * Shows an update notification and opens the changelog tab when the extension
 * version has changed since the last activation.
 */
export async function showUpdateNotificationIfNeeded(
    context: vscode.ExtensionContext,
    changelogProvider: ChangelogViewProvider,
): Promise<void> {
    const currentVersion = context.extension.packageJSON.version as string;
    const lastVersion = context.globalState.get<string>('mageforge.lastSeenVersion');

    // Persist the version BEFORE showing any UI: an ignored notification or a
    // window reload (e.g. when switching projects) must not cause the update
    // message to reappear on every activation.
    await context.globalState.update('mageforge.lastSeenVersion', currentVersion);

    if (lastVersion && lastVersion !== currentVersion) {
        changelogProvider.show(`v${currentVersion}`);
        const selection = await vscode.window.showInformationMessage(
            `MageForge has been updated to v${currentVersion}.`,
            'Open Changelog',
            'Dismiss',
        );
        if (selection === 'Open Changelog') {
            changelogProvider.show(`v${currentVersion}`);
        }
    }
}

/**
 * Explorer context menu: override the selected template file in a chosen theme.
 * Runs: bin/magento mageforge:template:override <file> --theme <Vendor/theme>
 */
export async function overrideFile(
    uri: vscode.Uri | undefined,
    themesProvider: ThemesProvider,
): Promise<void> {
    if (!uri) {
        uri = vscode.window.activeTextEditor?.document.uri;
    }
    if (!uri) {
        void vscode.window.showErrorMessage('MageForge: No file selected.');
        return;
    }

    const magentoRoot = getMagentoRoot();
    if (!magentoRoot) {
        void vscode.window.showErrorMessage('MageForge: No workspace folder open.');
        return;
    }

    // Use a POSIX-normalized path relative to the Magento root so the command
    // works on Windows hosts and inside Linux containers (ddev, docker-compose, lando).
    const rawRelativePath = path.relative(magentoRoot, uri.fsPath);
    if (!rawRelativePath || rawRelativePath.startsWith('..') || path.isAbsolute(rawRelativePath)) {
        void vscode.window.showErrorMessage(
            'MageForge: Selected file must be inside the Magento root directory.',
        );
        return;
    }
    const relativeTemplatePath = rawRelativePath.split(path.sep).join('/');

    // Pick the target theme (frontend themes only make sense for overrides).
    const themes = await themesProvider.getThemeCodes();
    const theme = await vscode.window.showQuickPick(themes, {
        placeHolder: 'Override into which theme?',
        title: `MageForge: Override ${uri.path.split('/').pop()}`,
    });
    if (!theme) {
        return;
    }

    const commandLine = buildCommandLine(magentoRoot, 'mageforge:template:override', [
        relativeTemplatePath,
        '--theme',
        theme,
    ]);
    runInTerminal('MageForge: template:override', commandLine, magentoRoot);
}

export async function runMageforgeCommand(
    cmd: MageforgeCommand,
    themesProvider: ThemesProvider,
    item?: ThemeTreeItem,
): Promise<void> {
    const magentoRoot = getMagentoRoot();
    if (!magentoRoot) {
        void vscode.window.showErrorMessage('MageForge: No workspace folder open.');
        return;
    }

    const args: string[] = [];

    // Theme argument: from tree item context menu or via quick pick.
    if (cmd.acceptsThemes) {
        let themeCode = item?.theme?.code;

        if (!themeCode) {
            const themes = await themesProvider.getThemeCodes();
            if (themes.length > 0) {
                const picked = await vscode.window.showQuickPick(themes, {
                    placeHolder: 'Select a theme',
                    canPickMany: false,
                });
                if (!picked) {
                    return;
                }
                themeCode = picked;
            }
        }

        if (themeCode) {
            args.push(themeCode);
        }
    }

    const commandLine = buildCommandLine(magentoRoot, cmd.cliCommand, args);
    const terminalName = cmd.isWatch ? `MageForge: ${cmd.label}` : `MageForge: ${cmd.cliCommand}`;
    runInTerminal(terminalName, commandLine, magentoRoot);
}

export function deactivate() {}
