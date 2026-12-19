# Open PDF in Skim (`open-pdf-in-skim`)

**Author:** `lalitaalaalitah` | https://www.lalitaalaalitah.com | https://github.com/lalitaalaalitah

Lightweight VS Code / Antigravity IDE / VSCodium custom editor extension (`v2.0.0`) that intercepts `*.pdf` opens (Explorer clicks, Quick Open, and `file://` links) and hands them directly to macOS **Skim.app** (or any configured macOS PDF viewer via `/usr/bin/open -a <appPath>`), then closes the placeholder editor tab.

## Features

- Intercepts `*.pdf` files automatically as the default custom editor.
- Defaults to **Skim** (`/Applications/Skim.app`).
- Configurable viewer application path or name (e.g., Skim, Preview, Adobe Acrobat, PDF Expert).
- Optional background launch (`-g`), extra `/usr/bin/open` arguments, and placeholder tab close delay.
- Dynamic status and error messages showing the configured viewer's name.

## Configuration

| Setting | Type | Default | Description |
| --- | --- | --- | --- |
| `openPdfInSkim.appPath` | `string` | `"/Applications/Skim.app"` | Path or name of the macOS PDF viewer application. |
| `openPdfInSkim.background` | `boolean` | `false` | Open the PDF without bringing the viewer to the foreground (`-g`). |
| `openPdfInSkim.extraArgs` | `string[]` | `[]` | Optional extra arguments passed to `/usr/bin/open` before the PDF path. |
| `openPdfInSkim.closeDelayMs` | `number` | `50` | Delay in milliseconds before closing the placeholder editor tab. |

### Example `settings.json`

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

## Documentation & License

- Usage and installation guide: [HOW_TO_USE.md](HOW_TO_USE.md)
- Release history: [CHANGELOG.md](CHANGELOG.md)
- License: [MIT](LICENSE)
