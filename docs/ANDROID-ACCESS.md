# Android access

## Recommended route

Use the hosted HTTPS site, then save it from Chrome to the Android home screen. The repository is a plain HTML site with relative links and no build step. It includes a web app manifest, a book icon, and a service worker intended to cache the home page and pages after they are opened.

The service worker needs HTTPS (or localhost), so opening `index.html` directly from a downloaded folder does not provide install or offline behavior. When online, cached assets are refreshed from the site; when offline, the saved copies are used where available.

## Current deployment status

The repository is public, and the live site is available at https://arrjarr-cmd.github.io/personal-interlinear-siddur/. The repository contains a site-only GitHub Actions workflow, but its latest recorded run failed at the Pages configuration step before preparing or deploying an artifact. The workflow log reported that no Pages site was available through the Actions deployment API. The live site serves the repository's `archive/maariv-v1.0/README.md`, which is not included in the Actions artifact. This confirms that the active output is currently built from the repository branch rather than the site-only artifact. The user confirms that the Pages publishing setting remains **Build**, rather than GitHub Actions. In practical terms, GitHub continues publishing from the selected branch when changes are pushed to it; the separate site-only Actions workflow is manual-only and is not controlling the live site.

The live landing page, opening reader and an archived repository file were opened in a desktop browser during the audit. The user has since confirmed that installation on their Android device works well while online and that the layout looks good on a narrow screen. The user has since confirmed that the installed site works well offline on their Android device.

## Install when using Android

1. Open the live HTTPS URL in Chrome on Android.
2. Open Chrome's three-dot menu and tap **Add to Home screen** or **Install app**, if offered.
3. Confirm the app name. The icon should open the hosted site.
4. Open each reader you expect to need before going offline; the service worker caches pages after a successful visit. The user has confirmed that offline use works well on their device.
