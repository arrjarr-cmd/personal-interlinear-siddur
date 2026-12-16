# Project Register

_Last updated: 2026-12-16_

## Purpose

Create a practical personal interlinear resource for confident participation in the user's ordinary Sunday Chabad weekday Shacharit and Rashi Tefillin gathering.

## Approved milestones

| Item | Status | Notes |
|---|---|---|
| Weekday Maariv MVP v1.0 | Complete; preserved | Earlier separate project milestone. Do not merge its Ashkenazi text into Chabad Shacharit. |
| Chabad Rashi Tefillin Guide v1.0 | Approved | Standalone practical guide. Local minyan uses Rashi Tefillin only. |
| Ordinary Sunday Chabad Shacharit service map | Approved | Ordinary weekday baseline; special-day variations kept separate. |
| First interlinear Shacharit section | Approved | Yotzer Or, Ahavat Olam, all three paragraphs of Shema, and Emet Veyatziv. Approved 2026-11-27. |
| Weekday Shacharit Amidah | Working reader complete | Ordinary weekday prayer-text pass and phrase-level reader committed; not formally approved or locally edition-checked. |
| Sunday Chabad Tachanun | Working reader committed | Ordinary Sunday sequence, practical posture and communal cues; awaiting user review and local edition comparison. |
| Ashrei and Uva Letzion | Working reader committed | Ashrei, Lamnatzeach, Uva Letzion/Kedushah de-Sidra, special-day notes and Kaddish Shalem handover; awaiting user review and local edition comparison. |
| Sunday Song of the Day and Hoshieinu | Working reader committed | Tefillah LeDavid, Beit Yaakov, Psalm 124, Sunday Psalm 24, Hoshieinu and Kaddish/Kaveh handover; awaiting user review and local edition comparison. |
| Kaveh, Ein Kelokeinu and Aleinu | Working reader committed | Kaveh, Ein Kelokeinu, Pitum HaKetoret, study passages, Kaddish stages, Aleinu and closing verses; awaiting user review and local edition comparison. |
| Six Remembrances (Shesh Zechiros) | Working supplement committed | Six-part Chabad siddur text with niqqud, practical transliteration, natural translation and phrase glosses. Year-round practice; explicitly independent of Rabbeinu Tam Tefillin. |
| Daily Tehillim guide | Working supplement committed | Monthly 30-day division, 29-day-month rule, personal-age Psalm and Chitas orientation. Navigation guide only; does not reproduce Tehillim. |

## Local practice and edition

- Communal siddur: large blue bilingual Siddur Tehillat Hashem.
- Exact edition/printing: not yet confirmed.
- Page numbers: not yet recorded; app must not depend on them.
- Local Tefillin practice observed: Rashi only; no Rabbeinu Tam sequence.
- Sunday Tachanun: the approved service map records head resting on the right arm; Chabad.org independently confirms this as Shacharit practice.
- Further local service customs: continue observing over additional Sundays; record only when confirmed.

## Current audit status — 13 December 2026

- The active branch is `main`; the 13 December transliteration, glossary, alignment and documentation improvements were committed directly to it. The GitHub commit history is the authoritative record of the current head; no local working-tree cleanliness claim is made.
- The Opening to Shacharit reader now has 44 phrase-level transliteration blocks, 44/44 static word-alignment passes, 1,956 generated word cells across 44 segments, and gloss coverage for all 1,003 distinct unpointed Hebrew forms scanned. No segment disables word glosses, no placeholder transliterations remain, and no “gloss not yet added” fallback remains in the opening text.
- The transliteration convention is now consistently `kh` for ח and fricative כ; the shared alignment helper recognises prefixed forms of the Divine Name. Contextual glossary corrections and the missing vocabulary for Psalms 148–149 are recorded in the shared glossary.
- Vayevarech David and Az Yashir now receive phrase-level and word-level transliteration/glosses. The Chabad siddur witness confirms their inclusion before Yishtabach; exact local siddur printing and local minyan details remain unconfirmed.
- The Opening to Shacharit remains a **working reader**, not formally approved. The 13 December checks were static source/alignment checks; a rendered browser/device test and a full comparison against the exact communal Tehillat Hashem edition remain future verification tasks.

## Previous audit snapshot — 12 December 2026 (historical notes)

- The default branch is `main`; the audited pre-change head was `61d2295b6d1bd6fe6ce9e3a2e15b8a271c19cf13`. Current audit work is on `codex/audit-gloss-practical-improvements`. GitHub’s repository view does not expose an uncommitted local working tree, so no local cleanliness claim is made.
- The Pages site has previously served repository-root branch content. Prior deployment evidence is recorded in [run #5](https://github.com/arrjarr-cmd/personal-interlinear-siddur/actions/runs/49034521251); the audit branch link workflow passed in [run #101](https://github.com/arrjarr-cmd/personal-interlinear-siddur/actions/runs/49037439129), and the merged main commit passed in [run #103](https://github.com/arrjarr-cmd/personal-interlinear-siddur/actions/runs/49038085836), followed by a successful link check after the final live-status note in [run #116](https://github.com/arrjarr-cmd/personal-interlinear-siddur/actions/runs/49038981285). The first post-merge live Ashrei check showed a pre-audit gloss; a later cache-busted check displayed the correction, confirming Pages caught up with `main`. The last user-confirmed setting is **Build**/branch. Current Pages settings could not be independently read; the site-only Actions workflow remains manual-only.
- The main tree had 43 tracked files (15 HTML, 19 Markdown) before this audit. The audit adds one Markdown report. Automated link validation does not check prayer accuracy, all external URLs or device rendering.
- The opening reader’s three display layers, Hebrew size control, progress, navigation, pronunciation link and status features were checked in a desktop browser at 360 CSS pixels; no horizontal overflow or console error was observed. Android operation is user-confirmed; this audit did not repeat that device test.
- At this earlier snapshot, four opening prayer units still withheld transliteration and generated rows. This was superseded by the 13 December follow-up: all 44 segments now have phrase transliteration and generated word rows, with no withheld units or unresolved gloss lookups. Gloss nuance remains an ongoing learning-aid review task.
- No prayer text or sequence was changed and this audit does not newly approve working material.

## Active work

- **Opening of weekday Shacharit:** working practical reader added and linked from the home page/service map on 12 December. Covers Modeh Ani; handwashing, Asher Yatzar and Elohai Neshamah; the standard short Morning Blessings and Torah blessings; opening intention/Ma Tovu; Hodu and its concluding verses; Psalm 67; Baruch She'amar; Psalm 100; Yehi Kevod; Psalms 146–150; closing verses; Vayevarech David; Az Yashir; Yishtabach; and minyan response cues. Token glosses use the shared glossary. Independent Hebrew, transliteration and English controls, saved display preferences, adjustable Hebrew and transliteration sizes, a higher-contrast option, section progress, end navigation and offline/reconnect refresh guidance are now available; no prayer text or sequence was changed. Long individual Korbanot/study readings remain follow-along material in the communal siddur; exact local Kaddish placement remains unconfirmed.

- The GitHub repository contains the approved Rashi Tefillin guide, ordinary Sunday service map and first interlinear Shacharit section, linked from the HTML app.
- The original Maariv MVP v1.0 HTML and Markdown source files are preserved in the archive unchanged.
- **Post-prayer practices:** added `content/post-prayer/README.md`, `six-remembrances.html` and `daily-tehillim.html`, all linked from the home page and concluding service map. These remain separate from the formal Shacharit reader.
- **Integration/source checks (12 December):** verified all 10 home-page reader links, all 25 relative HTML links across the inspected pages, balanced HTML list/container tags in the changed service map and new supplements, six remembrance sections, and the 30-row monthly Tehillim table. These are static source checks only; no live browser rendering or mobile interaction test has been performed.
- **Weekday Shacharit Amidah:** the ordinary weekday prayer-text pass and first phrase-interlinear reader are complete and committed as working material. It includes the opening verse, all nineteen blessings and their signatures, concluding personal prayers, congregational Kedushah and Modim DeRabbanan, and seasonal/calendar guidance. The text is Chabad-based and the pronunciation layer uses practical Sephardic-style transliteration. A shared word-level layer has since been added; token alignment passed static checks, while lexical gloss accuracy still needs continued review. Do not reopen the ordinary text pass unnecessarily.
- **Sunday Tachanun:** added `content/shacharit/tachanun-sunday.html` and linked it from the home page. The reader covers Vidui/Ashamnu, El Erech Apayim, minyan-dependent Thirteen Attributes, Rachum VeChanun, Psalm 25, the short daily Avinu Malkeinu, Ve'anachnu Lo Neda and the Half-Kaddish handover. It explicitly excludes the longer Monday/Thursday supplications from the Sunday baseline. It is working material, not formally approved.
- **Ashrei and Uva Letzion:** added `content/shacharit/ashrei-uva-letzion.html` and linked it from the home page. The working sequence includes the full Ashrei frame and Psalm 145, Lamnatzeach for Tachanun days, Uva Letzion and Kedushah de-Sidra (Hebrew and Aramaic), the closing verses, and the Kaddish Shalem handover. The reader explains solo recitation, the quiet Aramaic rendering, and the distinction from the Amidah's responsive Kedushah. It is working material, not formally approved.

## Next implementation steps

1. Browser-test the new shared reader controls and status displays on desktop and mobile when a suitable browser is available; static source and link checks passed, but rendered interaction remains unverified.
2. Compare the Tachanun and Ashrei/Uva Letzion readers with the exact local Siddur Tehillat Hashem printing when convenient; page numbers and local pacing remain unknown.
3. Observe the actual local posture and pacing during another Sunday; follow the prayer leader where local practice is unconfirmed.
4. Compare the Song of the Day and Hoshieinu reader with the exact local Siddur Tehillat Hashem printing when convenient; confirm the Kaddish/Kaveh handover in the room.
5. Compare the Kaveh/Aleinu conclusion with the local Tehillat Hashem printing, especially Kaddish placement and any locally omitted study passages.
6. Preserve the approved Shema section, Tefillin guide, service map and Maariv archive unchanged.

- **Sunday Song of the Day and Hoshieinu:** added `content/shacharit/song-of-day-sunday.html` and linked it from the home page. Covers Tefillah LeDavid (Psalm 86), Beit Yaakov and associated verses, Psalm 124, Sunday Psalm 24, Hoshieinu and the Kaddish/Kaveh handover. The ordinary Sunday sequence is working material, not formally approved.

- **Kaveh, Ein Kelokeinu and Aleinu:** added `content/shacharit/kaveh-aleinu.html` and linked it from the home page. It follows the Chabad siddur witness through Kaveh, Ein Kelokeinu, Pitum HaKetoret, Tana Devei Eliyahu, Amar Rabbi Elazar, Kaddish DeRabbanan, Aleinu, Kaddish Yatom and closing verses. It is working material, not formally approved.

## Physical-world follow-ups — deferred

- Confirm the exact local Siddur Tehillat Hashem printing and compare working readers with it.
- Observe local posture, pacing, customary Kaddish placement and the Song of the Day handover during services.
- When convenient, ask a knowledgeable local reviewer to compare the working readers with the congregation's practice.

## Open questions

- Exact Siddur Tehillat Hashem edition/printing.
- Local Tachanun pacing, face-covering custom, and any local omissions.
- Whether the congregation sits or stands for Kedushah de-Sidra; local practice not yet observed.
- Exact placement of customary Kaddishim and the Sunday Song of the Day handover.

## Release and working-draft policy

A useful working draft may be committed as soon as it is coherent and checked. Clearly label provisional material and distinguish standard Chabad practice from local customs that have not been observed. Do not hold up useful work merely because a local detail remains unconfirmed.

Approval remains meaningful: do not label new prayer content approved or issue a polished release until the relevant review has occurred. Committing working material is not the same as claiming final approval.

### Word-by-word interlinear glosses — 12 December 2026

- Implemented a shared word-level renderer and contextual glossary across the seven current Shacharit readers: opening prayers, Shema and blessings, weekday Amidah, Sunday Tachanun, Ashrei / Uva Letzion, Sunday Song of the Day, and Kaveh / Ein Kelokeinu / Pitum HaKetoret / Aleinu.
- Each Hebrew word is aligned with its own transliteration taken from the existing line transliteration, plus an individual concise English gloss. Existing line translations and prayer text were preserved.
- Each of the three word-level layers follows its independent Hebrew, transliteration or English visibility control.
- Static source validation covers 212 lines and 3,587 word cells across the six readers after the opening; the opening reader separately has 1,675 aligned word cells across 43 Hebrew segments and no generic fallback labels. The user confirms mobile and offline use works on their device.
- Glosses are contextual learning aids, not full grammatical or lexicographical analysis. Mishnaic, Aramaic and technical incense terms have explicit contextual entries.
- **Follow-up (13 December):** the Opening to Shacharit expanded from 1,675 cells across 43 segments to 1,956 cells across 44 segments; all distinct word forms have a gloss, all alignments pass the stricter per-word guard, and no segment is excluded. See `docs/SHACHARIT-OPENING-AUDIT.md` for the detailed audit and remaining caveats.


## Android access

- **Mobile access preparation (12 December 2026):** added manifest, icon, service-worker caching, and Android Chrome home-screen instructions on the landing page. The cache covers the shell and pages after first successful visit.
- **Deployment status (12 December 2026):** the repository is public and the Pages site is live. A site-only Actions workflow exists, but its latest run failed during Pages configuration before upload/deploy. The live site serves `archive/maariv-v1.0/README.md`, which the Actions artifact excludes, confirming that the active output is from the repository branch. The Pages settings screen itself could not be read directly. The Actions workflow is manual-only until the Pages source is switched in Settings → Pages.
- The live landing page, opening reader and archived README loaded in a desktop browser. The user confirms Android installation works online and offline and the narrow-screen layout looks good. The deployed opening reader was checked in a desktop browser; the display controls loaded, but a script initialization error prevented later enhancements. The helper variable was renamed, the seven reader script URLs versioned, and the service-worker cache advanced to v3; the refreshed live check is pending.


## Learning Sunday Shacharit — solo integrated reader (13 December 2026)

- Added `content/shacharit/learning-sunday-shacharit.html` and a home-page card. It consolidates the existing opening, four Shema/blessing groups, silent Amidah, Tachanun, Ashrei/Uva Letzion, Song of the Day and Kaveh/Aleinu texts in their ordinary Chabad weekday order: 28 collapsible sections in total. The source readers are preserved unchanged; the page assembles their local content and generated word glosses into a single reading surface.
- Implemented six independent layer settings: phrase Hebrew/transliteration/English and word Hebrew/transliteration/English. Each layer has global and section-specific controls. A global state becomes visibly “Mixed” when local settings differ. Sections start collapsed; Expand All and Collapse All are available. Section headers remain outside all visibility layers.
- Minyan-dependent items have been removed: Kaddish stages, Barchu and response, the Amidah repetition and its Kedushah/Modim DeRabbanan responses, and the Thirteen Attributes (including their response-like framing). The silent nineteen-blessing Amidah and its personal concluding prayers remain. Vidui, El Erech Apayim, Psalm 25, the short daily Avinu Malkeinu and Ve'anachnu Lo Neda remain in Tachanun. Uva Letzion, including Kedushah de-Sidra and its Aramaic renderings, remains.
- The Tachanun face-covering/leaning note is qualified: a place without a Torah ark does not automatically use the face-covering posture; Chabad guidance notes practices for someone praying alone at home at the same time as the congregation. See `docs/SOURCES.md`.
- Daily variations are flagged: Psalm 24 is Sunday’s Song of the Day; Tefillah LeDavid and Lamnatzeach belong on days when Tachanun is said; Monday/Thursday additions and special-day omissions are not incorporated in full.
- **Important outstanding content:** the current Opening reader maps but does not transcribe the longer personal Korbanot/study passages (Tamid, Eizehu Mekoman and Rabbi Yishmael material). The new page makes this gap prominent rather than inventing text. This remains a substantive next content task.
- Validation: main-branch inputs and section structure inspected; group filters explicitly exclude minyan-dependent headings; word-layer selectors are separated from phrase-layer selectors; all 28 sections are generated closed by default; six global and six per-section controls are wired independently; hidden layers do not target headings. A local Chromium interaction smoke test using representative source-DOM fixtures passed: section count/default-collapsed state, phrase/word English independence, mixed global state, global restoration, persistent section headers, expand/collapse and 375px horizontal-overflow check. This was a fixture-based test of the composite interaction logic, not a rendered test of the deployed live page; direct live-page browser navigation was unavailable in the test environment. The GitHub local-link validation and Pages deployment workflows both passed on commit `d4bb200`. The PWA cache has been advanced and includes the composite and its source readers.
- Status: **working integrated reader**, not an approved text edition. Exact local Tehillat Hashem printing, local timing/posture and the full Korbanot material remain open.


### Integrated reader reliability correction — 13 December 2026

- Following the first user test, the integrated page's hidden-iframe harvesting method was replaced with direct same-origin `fetch()` plus `DOMParser`. This avoids relying on nested reader scripts running inside visually clipped iframes and supports the service worker's cached source pages when offline.
- Shema and Amidah content are now explicitly reconstructed from their existing embedded prayer data; static source readers are parsed directly. The shared `word-glosses.js` renderer is loaded only after the integrated prayer content is inserted, so all phrase units can receive the established word layer.
- Embedded data parse check: Shema 4 sections / 70 phrase units; Amidah 19 blessings / 40 phrase units. Static heading counts confirm 4 opening groups, 4 Sunday Tachanun groups after minyan-only exclusions, 3 Ashrei/Uva Letzion groups after Kaddish removal, 4 Song of the Day groups and 7 concluding groups. Expected integrated total: 28 sections.
- The loading state now reports individual source failures and preserves partial content if one optional source cannot be retrieved. A generic “No prayer sections could be assembled” result is reserved for the genuine all-source failure case.
- Rendered browser verification against the deployed live page remains unavailable in this environment; the next device-level confirmation is the user's reload of the updated page.


## Shacharit Opening / Korbanot completion — 14 December 2026

- Completed the Akeidah remembrance and closing prayers, Tamid Yehi Ratzon, incense introduction and scripture, full Pitum HaKetoret with its traditional preparation discussion, three repeated closing verses, and the remaining Chabad closing sequence through Eizehu Mekoman.
- Live main history: `4027f516` (Akeidah and Tamid prayers), `d5e5698` (complete incense service), `a313082` (repeated verses and closing order). Each content commit was independently verified by re-fetching the live main branch.
- The integrated solo reader continues to import opening.html as its source and filter minyan-dependent Kaddish/Barchu stages. The obsolete warning that Korbanot text was missing has been removed.
- Text and order were checked against the Chabad/Nusach Ari Kvius page 3 witness. New phrase-level transliteration is mechanically generated from niqqud, not human-pronunciation-reviewed; translations and the word-gloss layer are working learner aids. Exact local Tehillat Hashem printing remains unconfirmed.
- Static glossary audit: 669 Hebrew word occurrences across 12 Hebrew blocks (ten new prayer units), with dictionary entries supplied for all words; 12 of 12 blocks now have automatic transliteration and English. This is a coverage check, not human linguistic approval.


## Shacharit Opening transliteration improvement — 14 December 2026

- Replaced the crude letter-by-letter phrase transliteration with an improved rule-based pointed-Hebrew routine and a curated set of local exceptions in `word-glosses.js`.
- Improved handling of sheva, וְ / וּ prefixes, vowel-carrier vav, Alef versus Ayin, qamatz-qatan exceptions, Divine Name spellings, proper names and Rabbi Yishmael's Hebrew-letter markers.
- Updated the standalone and integrated reader helper references and service-worker cache (`personal-siddur-v8`).
- The implementation is based on an MIT-licensed software reference, with notice recorded. Representative lines were spot-checked, including all principal stages of the new Opening. The Pitum pronunciation was compared selectively with a separate Edot HaMizrach transliteration witness.
- This is a substantial quality improvement, not complete human review. Internal sheva and qamatz still require context-sensitive review; the exact local Tehillat Hashem edition remains unidentified. The current transliteration should be treated as a reading aid, not as a claim of fully verified pronunciation.


## Second Shacharit Opening transliteration pass — 14 December 2026

- Added context-sensitive final-guttural patach handling and refined the distinction between vowel-carrier and consonantal ו.
- Added targeted lexical exceptions for difficult forms in the Akeidah, Tamid, Ketoret, Ana BeKoach, Abaye and Eizehu / Rabbi Yishmael passages.
- Verified JavaScript syntax and word-pairing alignment for all 33 automatically transliterated long-passage blocks.
- Updated both reader references and the offline service-worker cache (`personal-siddur-v9`).
- This improves the reading aid substantially but does not claim a full human pronunciation proofread. Local Tehillat Hashem edition remains unidentified; context-sensitive sheva / qamatz cases remain possible.


## Incremental Davening Builder — 14 December 2026

- A separate **Build Your Shacharit** page has been added alongside the complete solo Shacharit reader.
- The builder reuses the integrated reader as its live source of truth, extracting the reader's 28 service sections and their existing segment/unit boundaries after phrase and word-level content has been assembled. Prayer text is not duplicated.
- Initial learning states are Not started, Practising, and Comfortable for davening. The latter is explicitly a practical familiarity judgement, not a memorisation requirement.
- The page includes a suggested next passage, full service browsing, cumulative review of comfortable passages, six independent text-layer controls and browser-local progress persistence.
- Progress is local to the browser/device profile and is not synchronised. Clearing browser site data can erase it.
- The full solo reader remains unchanged as the canonical reading experience and fallback. The builder is a working first version; passage sizing and day-to-day usability should be refined from actual use rather than speculative feature expansion.
- Offline shell cache advanced to personal-siddur-v10; new builder assets and all existing source reader dependencies are precached.


## Practising-only view — 15 December 2026

- Added a dedicated **Practising only** view to Build Your Shacharit.
- It displays only passages whose current status is Practising, grouped by their existing Shacharit service sections and shown in liturgical order. Passages marked Not started or Comfortable do not appear.
- Each passage title opens that passage in the learner, where its status can be changed. The view refreshes automatically when progress changes, and an empty-state message explains how passages enter the list.
- The view uses the existing passage renderer and the same six phrase/word display controls; no prayer text is duplicated.
- Advanced the builder asset query versions and service-worker cache to v11 so returning users receive the updated offline page.

## Practising + Learned view — 15 December 2026

- Added a fifth view to **Build Your Shacharit**, combining all passages marked Practising or Comfortable for davening (Learned) while excluding Not started.
- Preserved the three existing status values, the v1 localStorage key, existing browser-local progress and the canonical solo reader as the source of truth. No migration or prayer-text duplication was introduced.
- The view follows the source reader's passage and section order, shows the full existing phrase/word content, and opens each item in the normal learner to change its status. It refreshes through the existing progress-render path.
- Extended the six independent layer controls to the new collection and versioned the builder assets; service-worker cache advanced to personal-siddur-v12.
- Validation: JavaScript syntax and static filter/wiring checks passed. GitHub Actions local-link validation succeeded on commit `dff635eff4905447e6310cbcbbf35eb662b88827`; its output confirmed all local href/src targets exist across 17 HTML files. Pages publication was not independently verified: the site-only Pages workflow is manual-only, the repository Pages settings could not be read through the available GitHub interface, and the live page could not be fetched during this check. No Android/device interaction test is claimed.

## Tap for Help and Meaning & Purpose — 15 December 2026

- Added an optional **Tap for Help** presentation mode to the incremental builder. With it enabled, the existing transliteration, English meaning and available word glosses are hidden inside individual phrase disclosures, leaving the Hebrew as the immediate reading surface.
- The six existing phrase/word layer controls remain master visibility settings. Tap for Help does not override a globally hidden layer.
- Saved the new boolean preference alongside the existing browser-local builder state. Preserved the v1 storage key, existing statuses and saved progress; older saved objects default safely to Tap for Help off.
- Added 28 concise, expandable **Meaning & Purpose** cards, one for each current Shacharit service section. Each explains the section's purpose, position in Shacharit and central idea. Cards are authored orientation notes, not translations or halachic rulings.
- Cards are available in the individual learner and within service-section groups across Browse, Practising, Practising + Learned and comfortable-material review. Existing service notes remain separate.
- Reused the canonical reader's rendered phrase nodes and passage data. No prayer text, transliteration or gloss was duplicated or changed. Builder asset references were versioned and the service-worker cache advanced to personal-siddur-v13.
- Static checks cover JavaScript parsing, preference persistence wiring, all 28 explanatory entries, display-layer precedence, rendering locations, the unchanged storage key and synchronized offline asset references. GitHub Actions local-link validation passed on commit `e5c9756beb7db3458defe6d0fb6140b3c39f8b6d`; the checker confirmed all local href/src targets exist across 17 HTML files. The published Pages page could not be independently fetched during this check, and no rendered browser or Android interaction test is claimed.

## Repository-wide finishing pass — 16 December 2026

- Audited the live `main` branch at starting commit `a22c461840f6fac8a31032b38205cb7124030996`; it matched the supplied reference commit.
- Standardised the shared word-gloss URL across all Shacharit readers that use it and changed the service-worker app shell to cache the current renderer once. The shell now precaches the linked Rashi Tefillin guide, Sunday service map, Shacharit readers and post-prayer supplements; the cache is `personal-siddur-v14`.
- Corrected the optional Pages artifact so it contains the shared reader helper, builder CSS/JavaScript and the pronunciation guide referenced by the application.
- Made small accessibility refinements to focus indication and touch-target sizing. No new framework, dependency, prayer content or learning feature was introduced.
- Preserved the canonical solo reader as the builder's source, all six independent display layers, Tap for Help, Meaning & Purpose, the five learning views, the three familiarity values, and `personal-interlinear-siddur:davening-builder:v1` including its saved Tap for Help preference.
- No prayer text, transliteration, translation, gloss or liturgical order was edited. The Maariv archive and earlier Tefillin guide were retained.
