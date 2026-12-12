# Android access

## Recommended route

Use the hosted HTTPS site, then save it from Chrome to the Android home screen. The repository is a plain HTML site with relative links and no build step. It includes a web app manifest, a book icon, and a service worker intended to cache the home page and pages after they are opened.

The service worker needs HTTPS (or localhost), so opening `index.html` directly from a downloaded folder does not provide install or offline behavior.

## Current deployment status

The repository is public, and the live site is available at https://arrjarr-cmd.github.io/personal-interlinear-siddur/. The repository contains a site-only GitHub Actions workflow, but its latest recorded run failed at the Pages configuration step before preparing or deploying an artifact. The workflow log reported that no Pages site was available through the Actions deployment API. The live site serves the repository's `archive/maariv-v1.0/README.md`, which is not included in the Actions artifact. This confirms that the active output is currently built from the repository branch rather than the site-only artifact. The Pages settings screen itself was not directly accessible. The site-only workflow is manual-only until GitHub Actions is selected in Settings → Pages.

The live landing page, opening reader and an archived repository file were opened in a desktop browser during the audit. The user has since confirmed that installation on their Android device works well while online and that the layout looks good on a narrow screen. Offline behavior has not yet been checked.

## Install when using Android

1. Open the live HTTPS URL in Chrome on Android.
2. Open Chrome's three-dot menu and tap **Add to Home screen** or **Install app**, if offered.
3. Confirm the app name. The icon should open the hosted site.
4. Open each reader you expect to need before going offline; the service worker is best-effort and should not be treated as a complete offline download. Offline behavior has not yet been verified on the user's device.
