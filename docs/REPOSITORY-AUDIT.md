# Repository audit — 12 December 2026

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
- The public Pages site serves the current branch-root site. The prior successful Pages build is documented in run #5; the current link-check run #94 passed at the pre-audit main commit. The Pages settings endpoint was not readable through the connected GitHub access, so the current publishing source cannot be independently confirmed here. The last user-confirmed setting is Build/branch, and the Pages Actions workflow is manual-only; no change to publishing configuration is indicated.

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
