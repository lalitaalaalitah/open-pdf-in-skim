# Changelog

## 2.0.0
- Made PDF launcher behavior configurable while keeping **Skim** (`/Applications/Skim.app`) as the default viewer.
- Added settings `openPdfInSkim.extraArgs` (default `[]`) and `openPdfInSkim.closeDelayMs` (default `50`, minimum `0`).
- Derived viewer display name dynamically from `openPdfInSkim.appPath` for webview placeholder text and error messages, with HTML escaping.
- Added input sanitization for `appPath`, `extraArgs`, and `closeDelayMs`.
- Removed machine-specific local filesystem paths from `HOW_TO_USE.md`.
- Added `LICENSE` (MIT), `.vscodeignore`, `keywords`, `bugs`, and packaging/publishing npm scripts.
- Expanded `README.md` and `HOW_TO_USE.md` with Marketplace, Open VSX, and `.vsix` installation instructions and full configuration documentation.

## 1.0.0
- Initial release: custom editor provider `lalitaalaalitah.openPdfInSkim` for `*.pdf` launching `/usr/bin/open -a /Applications/Skim.app` and disposing the placeholder tab.
