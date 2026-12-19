// Author: lalitaalaalitah | https://www.lalitaalaalitah.com | https://github.com/lalitaalaalitah
// Version: 2.0.0

const path = require('path');
const vscode = require('vscode');
const { execFile } = require('child_process');

function escapeHtml(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

class SkimPdfEditorProvider {
    openCustomDocument(uri) {
        return { uri, dispose() {} };
    }

    resolveCustomEditor(document, webviewPanel) {
        const config = vscode.workspace.getConfiguration('openPdfInSkim');
        const appPath = String(config.get('appPath', '/Applications/Skim.app') || '/Applications/Skim.app').trim();
        const background = Boolean(config.get('background', false));
        const rawExtraArgs = config.get('extraArgs', []);
        const extraArgs = Array.isArray(rawExtraArgs)
            ? rawExtraArgs.filter((arg) => typeof arg === 'string' && arg.length > 0)
            : [];
        const rawDelay = Number(config.get('closeDelayMs', 50));
        const closeDelayMs = Number.isFinite(rawDelay) && rawDelay >= 0 ? rawDelay : 50;

        const appName = path.basename(appPath, '.app') || 'Skim';
        const args = [];
        if (background) {
            args.push('-g');
        }
        args.push('-a', appPath, ...extraArgs, document.uri.fsPath);

        webviewPanel.webview.html = `<!DOCTYPE html><html><body><p>Opening in ${escapeHtml(appName)}...</p></body></html>`;

        execFile('/usr/bin/open', args, (err) => {
            if (err) {
                vscode.window.showErrorMessage(`Open PDF in ${appName} failed: ${err.message}`);
            }
        });

        setTimeout(() => {
            webviewPanel.dispose();
        }, closeDelayMs);
    }
}

function activate(context) {
    context.subscriptions.push(
        vscode.window.registerCustomEditorProvider(
            'lalitaalaalitah.openPdfInSkim',
            new SkimPdfEditorProvider(),
            { supportsMultipleEditorsPerDocument: true }
        )
    );
}

function deactivate() {}

module.exports = { activate, deactivate };
