# Android access

## Recommended route

Use the hosted HTTPS site, then save it from Chrome to the Android home screen. The repository is a plain HTML site with relative links and no build step. It includes a web app manifest, a book icon, and a service worker intended to cache the home page and pages after they are opened.

The service worker needs HTTPS (or localhost), so opening `index.html` directly from a downloaded folder does not provide install or offline behavior.

## Current deployment status

The repository is public, and the live site is available at https://arrjarr-cmd.github.io/personal-interlinear-siddur/. The repository contains a site-only GitHub Actions workflow, but its latest recorded run failed at the Pages configuration step before preparing or deploying an artifact. The workflow log reported that no Pages site was available through the Actions deployment API. The active publishing source could not be read directly during the audit; verify it in repository Settings → Pages before changing the source.

The live landing page and opening reader were opened in a desktop browser during the audit. No Android device test was performed, so the Chrome installation prompt, installed appearance, and offline cache behavior on Android remain unverified.

## Install when using Android

1. Open the live HTTPS URL in Chrome on Android.
2. Open Chrome's three-dot menu and tap **Add to Home screen** or **Install app**, if offered.
3. Confirm the app name. The icon should open the hosted site.
4. Open each reader you expect to need before going offline; the service worker is best-effort and should not be treated as a complete offline download.
