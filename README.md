# Codeline

Learn to code from HTML to building AI from scratch: 348 lessons on seven lines (HTML, CSS, JavaScript, Python, SQL, Algorithms, AI), each with a narrated walkthrough, a built-in editor and automatic checking.

- **Bundle ID:** `com.stevenwilliams.codeline`
- **App Store Connect app ID:** 6841702909
- **Built with:** Capacitor 8, built and uploaded to TestFlight by Codemagic (`codemagic.yaml`)

## How it builds
1. Push to `main`.
2. Codemagic installs packages, bundles Python (Pyodide, NumPy, sqlite3) into `www/pyodide`, syncs the web app into the iOS project, signs it with the "Berfau ASC" integration and uploads to TestFlight.

## Updating the app content
The whole app is `www/index.html`. Replace it with a new build, commit and push.

## Files
- `www/index.html` – the app
- `scripts/prepare-web.mjs` – copies Pyodide into the app and downloads NumPy/sqlite3
- `assets/` – icon and splash sources (regenerate with `npx capacitor-assets generate --ios`)
- `ios/` – the Xcode project
