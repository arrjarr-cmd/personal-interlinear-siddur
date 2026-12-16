# Repository audit — historical baseline (12 December 2026) and follow-up (16 December 2026)

> The first audit below is a dated snapshot. Its branch names, commit references, file counts and deployment run numbers describe the repository at that time, not the current branch. The current follow-up is recorded after it.

## Historical baseline — 12 December 2026

## Scope and method

Reviewed the public GitHub repository, current default branch and recent history; inspected the app structure, all current Shacharit and post-prayer reader files, shared reader code, glossary, manifest, service worker, source/decision/project records and workflows. The live landing page and opening reader were also checked in a desktop browser, including a 360 CSS-pixel viewport and the opening reader’s layer controls. GitHub Actions link validation is the repeatable automated check.

The current default branch is `main`, at `61d2295b6d1bd6fe6ce9e3a2e15b8a271c19cf13` before this audit branch. The repository is public. This work is being prepared on `codex/audit-gloss-practical-improvements`; GitHub’s API does not expose an uncommitted local working tree, so this audit makes no claim about one. Closed historical topic branches remain in the repository; their divergence from main reflects squash-merge history and is not by itself evidence of unmerged changes.

## Confirmed findings

- The app is a small static HTML/CSS/JavaScript site with no build step or backend. It contains the original Maariv archive, Chabad Rashi Tefillin guide, ordinary Sunday service map, seven active Shacharit readers, two optional post-prayer supplements, and central reader/gloss scripts.
- The working weekday route runs from the opening prayers and Pesukei Dezimra through the Shema and blessings, weekday Amidah, Sunday Tachanun, Ashrei/Uva Letzion, Sunday Song of the Day and the Kaveh/Aleinu conclusion. This broad order is consistent with the [Kvius Chabad siddur contents](https://kvius.com/siddur/chabad/) and [Chabad.org’s Shacharis conclusion guide](https://www.chabad.org/library/article_cdo/aid/4153543/jewish/The-Conclusion-of-Shacharis.htm). The app correctly keeps Sunday-specific, minyan-dependent, optional personal-study and calendar-dependent elements distinct in its maps and reader notes.
- The opening reader’s three content layers can be independently hidden and restored throughout its 48 section markers. On the tested 360 CSS-pixel viewport, all controls remained within the screen and the page fit without horizontal overflow. Keyboard operation changed the Hebrew size, and its live value was announced through the control’s accessible value text. The pronunciation-key link, progress, navigation and status areas loaded without a browser-console error.
- A live check found a shared helper initialization error in the previous version; the status-message variable was corrected and the reader script/cache versions were advanced. These fixes restored later helper features in the browser check.
- A focused pass corrected clear English glossary mismatches in common and biblical forms, including wrong part-of-speech or unrelated senses (for example “arrange” for a form of “speak,” “go” for a form of “come,” and “self” for “them”). This is a targeted correction pass, not a complete lexical audit. Hebrew, transliteration, line translations and prayer sequence were not changed by these corrections.
- The opening Hodu segment and later Hodu, Vayevarech David and Az Yashir still suppress transliteration and generated word rows where their alignment is not reliable. This is a deliberate reader-safety measure; the pointed Hebrew and natural English remain available.
- Chabad’s own guidance confirms that the Thirteen Attributes in Tachanun require a minyan and that Monday/Thursday Tachanun differs from the Sunday baseline; see [Chabad.org on Tachanun](https://www.chabad.org/library/article_cdo/aid/5776805/jewish/Tachanun.htm). The ordinary Sunday reader is explicitly scoped accordingly.
- The service worker uses a named cache, updates same-origin resources when online and uses cached resources when offline. The manifest and icon are present, and Android installation guidance is linked from the landing page. The user has confirmed successful Android online/offline use and narrow-screen appearance; this is user-reported device evidence, not a device test by this audit.
- The public Pages site has previously served repository-root branch content, including archived files omitted from the Pages Actions artifact. The prior successful Pages build is documented in run #5; the link check passed on the audit branch in run #101 and on the merged main commit in run #103. The first post-merge live check briefly showed the previous Ashrei gloss; a later cache-busted live check displayed the corrected gloss, confirming that Pages caught up with `main`. The Pages settings endpoint was not readable through the connected GitHub access, and GitHub's settings page was unavailable while signed out; the current publishing source cannot be independently confirmed. The last user-confirmed setting is Build/branch, and the Pages Actions workflow is manual-only. No publishing configuration was changed.

## Confirmed issues and remaining uncertainties

1. **Gloss quality:** the shared glossary has a large surface area and context-dependent forms. The clearly wrong entries identified in this pass are corrected, but unreviewed words can still have overly broad or imprecise glosses. Line translations should remain the guide to full meaning.
2. **Withheld transliteration:** the four identified opening units still need line-by-line comparison with an authoritative Chabad text before their transliteration and generated word rows can be restored.
3. **Exact local edition:** the local Siddur Tehillat Hashem printing is not identified, so page references and printing-specific variations cannot be checked.
4. **Local custom:** pacing, posture, Kaddish placement and other room-specific practice require observation or a local reviewer; no online source can establish what this congregation does.
5. **Device coverage:** this audit checked desktop browser behavior at a narrow viewport. It did not independently test Android installation, offline use, screen-reader output or a range of browsers.
6. **Pages setting:** the live branch-root output and past build evidence are confirmed, while the current Pages configuration itself remains unverified.
7. **Content status:** working readers remain working material; this audit does not newly approve prayer content or claim that every Hebrew line, transliteration, alignment or English gloss has received specialist review.

## Practical next work

Keep the exact-printing comparison and observation of local service customs deferred until they can be done in the physical setting. Online work that can proceed safely is targeted glossary review, source-based review of the withheld transliteration, and continued link/accessibility checks after changes. Preserve the established Chabad Hebrew and settled scope unless a source provides evidence for a correction.


## Current repository-wide follow-up — 16 December 2026

### Scope and starting state

Fetched the current public repository and recursively inspected the live `main` tree before editing. The starting branch head was `a22c461840f6fac8a31032b38205cb7124030996`, exactly matching the handover reference. The tree contained 50 files: 17 HTML pages and 22 Markdown documents, with the remainder comprising scripts, styles, workflows, the manifest and icon.

The app remains a deliberately small static site. The complete solo Shacharit reader is still the canonical prayer-text source; the builder still extracts its rendered passage nodes rather than maintaining a second prayer-text catalogue.

### Findings and changes

- Six Shacharit readers were still requesting the older word-gloss query version even though the shared renderer had since been updated. Their references now match the current `word-glosses.js?v=20261214d` used by the canonical reader.
- The service-worker shell previously omitted the home-linked Rashi Tefillin guide, service map and post-prayer supplements. These are now part of the initial offline shell, and the cache advances to `personal-siddur-v14`. The exact reader-helper URLs requested by existing pages remain in the shell; the stale duplicate word-gloss entry was removed.
- The optional Pages Actions artifact copied HTML and the word-gloss script, but omitted the builder's CSS/JavaScript, the shared reader helper and the pronunciation guide linked by the site. Its packaging commands now include those assets. The workflow remains manual-only; it was not manually dispatched during this cleanup.
- Improved home-card keyboard focus visibility and aligned small touch controls in the learning builder and integrated solo reader to a 44-pixel minimum.
- Removed no historical or editorial files. The older Tefillin working guide and the Maariv v1.0 archive remain intact.

### Invariants checked by source inspection

The following were left intact: the Chabad Hebrew and liturgical order; the practical Sephardic transliteration convention; the canonical solo-reader source; the six independent builder display layers; Tap for Help and its saved preference; all 28 Meaning & Purpose entries; the five learning views; the three progress values; and the existing `personal-interlinear-siddur:davening-builder:v1` local-storage key. No prayer text, translation, transliteration or gloss content was changed.

### Validation boundaries

The starting `main` commit had successful GitHub Actions runs for local link validation and Pages build/deployment. New pushes of the cleanup commits trigger those repository workflows again; their resulting statuses are the deployment evidence for this follow-up. JavaScript syntax is checked separately. The connected GitHub interface does not provide a local browser or Android interaction session, and no such interaction test is claimed here. Source inspection is not a substitute for testing actual disclosure, keyboard, touch, offline and storage behaviour in a browser.

The live Pages publishing source remains not independently readable through the connected GitHub settings interface. Successful Pages build/deployment run status confirms the build workflow result, not the setting selected in the repository's Pages configuration. The optional manual workflow was corrected but not run because that would publish its artifact to the configured production site.

### Remaining work deliberately deferred

No attempt was made to re-audit every lexical gloss, compare the text against the exact local Siddur Tehillat Hashem printing, resolve room-specific minhagim, or redesign the prayer text layouts wholesale. Those require separate textual evidence or practical observation. The cleanup favours reliability and consistency over a broad architectural rewrite.
