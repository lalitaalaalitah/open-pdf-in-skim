# How to Use `open-pdf-in-skim`

## Installation

### From Marketplace / Open VSX
Search for **`Open PDF in Skim`** (`lalitaalaalitah.open-pdf-in-skim`) in your editor's Extensions view, or install from the CLI:

```sh
# VS Code
code --install-extension lalitaalaalitah.open-pdf-in-skim

# VSCodium / Open VSX-compatible editors
codium --install-extension lalitaalaalitah.open-pdf-in-skim
```

### From a Local `.vsix` Package
```sh
code --install-extension open-pdf-in-skim-2.0.0.vsix
```

### Local Development Symlink
```sh
ln -sfn "<path-to-open-pdf-in-skim>" ~/.vscode/extensions/lalitaalaalitah.open-pdf-in-skim-2.0.0
```

Reload the IDE window (`Developer: Reload Window`) after installing.

## Settings (`settings.json`)

Default configuration (uses **Skim**):

```json
{
  "workbench.editorAssociations": {
    "*.pdf": "lalitaalaalitah.openPdfInSkim"
  },
  "openPdfInSkim.appPath": "/Applications/Skim.app",
  "openPdfInSkim.background": false,
  "openPdfInSkim.extraArgs": [],
  "openPdfInSkim.closeDelayMs": 50
}
```

### Using a Different macOS PDF Viewer
Set `openPdfInSkim.appPath` to any macOS application path or name:

```json
"openPdfInSkim.appPath": "/Applications/Preview.app"
```

Other examples: `"Skim"`, `"Preview"`, `"/Applications/Adobe Acrobat.app"`.

### Opening in the Background
Keep focus in the editor when opening a PDF:

```json
"openPdfInSkim.background": true
```

### Passing Extra Arguments
Pass additional arguments to `/usr/bin/open` before the file path (for example, flags forwarded after `--args`):

```json
"openPdfInSkim.extraArgs": ["-n"]
```

### Adjusting Placeholder Tab Close Delay
If the placeholder tab flashes or closes too early on your machine, adjust `openPdfInSkim.closeDelayMs` (minimum `0`, default `50`).

## Packaging & Publishing

```sh
vsce package
vsce publish
ovsx publish open-pdf-in-skim-2.0.0.vsix
```

## Troubleshooting

- **Viewer fails to launch:** Verify that `openPdfInSkim.appPath` points to an installed macOS application bundle (default: `/Applications/Skim.app`).
- **PDF still opens inside the editor:** Confirm `"*.pdf": "lalitaalaalitah.openPdfInSkim"` is set under `workbench.editorAssociations` in `settings.json`, or right-click a PDF and choose **Open With...** → **Configure default editor for '*.pdf'...** → **Open PDF in Skim**.
