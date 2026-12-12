# Android access

## Recommended route

Use a hosted HTTPS copy of the static site, then save it from Chrome to the Android home screen. The repository is a plain HTML site with relative links and no build step. It now includes a web app manifest, a small book icon, and a service worker that caches the home page and pages as they are opened.

The service worker needs HTTPS (or localhost), so opening `index.html` directly from a downloaded folder does not provide install or offline behavior.

## Deployment status

No hosting or deployment was configured when this work began. GitHub Pages is the simplest fit, but the repository is private. Publishing it on GitHub Pages would make the selected prayer pages publicly reachable. An attempted Pages deployment workflow was blocked by the automatic review because that public disclosure was not explicitly approved. No deployment workflow was added and the site has not been published.

To proceed, explicitly confirm that the siddur pages may be publicly accessible, or choose a private hosting provider/account. After that, configure GitHub Pages for GitHub Actions and deploy only the application files (home page, reader HTML/JavaScript, manifest, service worker and icon). Keep project documentation, the archive and source references out of the public artifact.

## Once a hosted URL is available

1. Open the URL in Chrome on Android.
2. Open Chrome's three-dot menu and tap **Add to Home screen** or **Install app**.
3. Confirm **Personal Siddur**. The icon then opens the site directly.
4. Open each reader you expect to need before going offline. The service worker caches pages after they load once.

The offline cache is a convenience for previously opened pages; it does not guarantee every reader has been downloaded in advance.
