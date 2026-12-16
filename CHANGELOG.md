## 2026-12-16 — Repository-wide tidy and offline reliability

- Updated the six Shacharit pages that still referenced the previous `word-glosses.js` URL so they load the current shared renderer version.
- Rebuilt the service-worker app shell with one current word-gloss asset entry, added the linked Tefillin guide, service map and post-prayer supplements, and advanced the cache to personal-siddur-v14. Existing reader-helper URL variants remain cached because current pages still request both.
- Corrected the optional Pages artifact: it now includes the shared reader helper, the builder's CSS and JavaScript, and the pronunciation guide linked by the site.
- Refined keyboard focus visibility on the home-page cards and brought the builder and integrated reader's small navigation/display controls to consistent 44-pixel minimum touch targets.
- Refreshed the README and project records. Prayer wording, translations, transliteration, ordering, the canonical reader source, the three progress states and the existing local-storage key/preferences were left unchanged.
## 2026-12-15 — Tap for Help and Meaning & Purpose

- Added optional **Tap for Help** mode to the incremental builder. Hebrew stays visible; each phrase can reveal its existing transliteration, English meaning and word-by-word glosses on demand.
- Preserved the six global reading-layer controls as master switches and saved the new display preference without changing the existing storage key or progress states.
- Added 28 expandable **Meaning & Purpose** cards covering each current service section, explaining its purpose, place in Shacharit and central idea.
- Made the cards available in the learner and the section-grouped Browse, Practising, Practising + Learned and comfortable-material views.
- Kept explanatory notes separate from the canonical prayer text, transliteration, word glosses and existing practical/context notes.
- Advanced builder asset references and the offline service-worker cache to personal-siddur-v13. No prayer wording or liturgical sequence was changed.

## 2026-12-15 — Practising + Learned view

- Added a fifth **Practising + Learned** view to Build Your Shacharit. It includes every passage marked Practising or Comfortable for davening (Learned) and excludes Not started.
- Preserved the existing three progress values and localStorage key. Learned is a view label for Comfortable, not a new state or data migration.
- Reused the integrated reader's passage objects and normal passage renderer, preserving Shacharit order, service-section grouping, Hebrew, transliteration, English and word glosses.
- Added visible status labels and direct links to the normal learner; changing a passage's status refreshes the combined view through the existing progress-render path.
- Extended all six independent display-layer controls to the combined collection and added an explanatory empty state.
- Advanced builder asset references and the service-worker cache to personal-siddur-v12. No prayer text or source-reader content was changed.

## 2026-12-15 — Practising-only view

- Added a dedicated Practising only view to Build Your Shacharit, showing only passages currently marked Practising, grouped in Shacharit order.
- Made each passage directly openable in the learner so its status can be adjusted; the filtered list refreshes as progress changes.
- Reused the existing prayer content, passage renderer and six text-layer controls. No prayer text was changed.
- Versioned the builder assets and advanced the service-worker cache to v11 for updated offline use.

## 2026-12-14 — Incremental Davening Builder

- Added a separate mobile-first **Build Your Shacharit** learning page. It reuses the complete solo reader's rendered content and existing passage boundaries rather than duplicating prayer text.
- Added a gentle three-state familiarity tracker, suggested next passage, full service browser and cumulative review of passages marked comfortable.
- Added independent phrase-level and word-level display controls for Hebrew, transliteration and English/glosses. Progress and display preferences persist locally in the browser.
- Kept the complete solo reader as the full reference and fallback. Added a reader-ready signal for the builder without changing the reader's visible behaviour or prayer content.
- Added the builder assets to the offline app shell and advanced the cache to personal-siddur-v10.
- Documented the pedagogy, source-reuse architecture, progress semantics and browser-local storage limitation.

## 2026-12-12 — Focused gloss review and repository audit

- Corrected a targeted set of clear English word-gloss errors, including unrelated senses and wrong parts of speech. This was not an exhaustive lexical review.
- Added a practical pronunciation key and linked it from the landing page and shared reader controls.
- Added a repository audit separating confirmed findings from unresolved local-edition, custom, transliteration and device questions.
- Rechecked the deployed opening reader at desktop width and a 360 CSS-pixel viewport; layer controls, keyboard size adjustment, progress/navigation and status features worked without horizontal overflow or console errors.
- The link workflow passed on the audit branch in [run #101](https://github.com/arrjarr-cmd/personal-interlinear-siddur/actions/runs/49037439129) and on merged main commit in [run #103](https://github.com/arrjarr-cmd/personal-interlinear-siddur/actions/runs/49038085836), with the final live-status documentation also passing in [run #116](https://github.com/arrjarr-cmd/personal-interlinear-siddur/actions/runs/49038981285). The first post-merge live check briefly showed an older gloss; a later cache-busted live check displayed the correction, confirming deployment. The user confirms Android online/offline use; this work did not test Android.
- No Hebrew, transliteration, prayer sequence or natural line translation was changed by this glossary/documentation pass, and no working prayer material was newly approved.

## 2026-12-12 — Reader controls and cache refresh

- Added independent Hebrew, transliteration and English visibility controls to the opening Shacharit reader, with an adjustable Hebrew size slider.
- Added saved reading settings, adjustable transliteration size, a higher-contrast option, keyboard guidance, section progress, bottom navigation and online/offline status to the shared reader helper.
- Preserved all prayer text, transliteration, glosses and sequence during the UI work.
- A desktop live-page check found a runtime failure in the helper after the main controls loaded. Renamed the status-message variable, versioned the helper URLs in the seven Shacharit readers and advanced the service-worker cache to v3 to prompt refreshed assets.
- The repository link-validation workflow passed in [run #79](https://github.com/arrjarr-cmd/personal-interlinear-siddur/actions/runs/49035701960). Live recheck of progress, bottom navigation, connectivity status and narrow-screen layout is pending.

## 2026-12-12 — Post-deployment browser check

- Checked the deployed opening reader in a desktop browser and found a script initialization error that prevented section progress and offline/reconnect status from appearing.
- Fixed the initialization order and queued a new Pages deployment; the refreshed browser check is still pending.

## 2026-12-12 — Merge and deployment verification

- Merged the opening reader controls and shared usability updates to `main` as `92c87da`.
- GitHub Pages deployment run #5 and local-link validation run #68 both succeeded for that merge commit.
- The Pages settings screen remains independently unreadable; the last user-confirmed source is Build/branch publishing.

## 2026-12-12 — Reader safety and usability improvements

- Withheld transliteration and generated word rows for the later Hodu passage, Vayevarech David and Az Yashir pending source review; pointed Hebrew and natural English remain available.
- Added shared saved preferences for display layers and text sizes, an adjustable transliteration size, higher-contrast option, reading progress, end navigation, and offline/reconnect status with a reload action.
- Added clear approved/working labels to the home-page reader cards, a keyboard-use hint and a reader-tools update date.
- Changed reading progress to follow prayer headings, including the opening reader's long single-section layout.
- Updated the practical review checklist, opening audit, Android access guidance, README, project register and Shacharit reader guide to describe the new behavior and its untested device rendering.

## 2026-12-12 — Repository audit status refresh

- Reviewed the current `main` commit, tracked tree, application readers, documentation, service worker, public site and latest workflow results.
- Confirmed successful Pages build/deployment and link-check workflow for main commit `8d25ab4`; refreshed the README and project register to record current deployment evidence and the still-unverified Pages source setting.
- Static scan resolved 56 relative HTML references across all 15 tracked HTML pages and all local Markdown links. No prayer text was changed by the interface work.

## 2026-12-12 — Opening reader display controls

- Added independent Hebrew, transliteration and English visibility controls and an adjustable 24–48 px Hebrew text-size slider to the opening Shacharit reader.
- Matched the established reader control style, with wrapping labels, 44 px minimum touch targets, visible keyboard focus and a live size value; no prayer text or sequence was changed.
- Checked the control wiring and layer attributes across all 44 prayer segments and confirmed the existing home, service-map and Shema navigation targets resolve in the repository tree. Desktop/mobile browser interaction was not checked on this unmerged branch.

## 2026-12-12 — Refresh online assets without losing offline access

- Changed service-worker handling for cached same-origin assets to refresh from the network while online and fall back to the cache offline, preventing old glossary JavaScript from persisting indefinitely.
- The home-screen entry now explicitly checks for a service-worker update when launched online.
- Kept previously cached assets available for offline use; cache cleanup remains limited to this app's namespace.

## 2026-12-12 — Opening word glosses and offline confirmation

- Replaced the generic “name / liturgical term” fallback with the explicit “gloss not yet added” label so unreviewed words are not misidentified.
- Added contextual English glosses for common morning blessings and prayer vocabulary, including the user's examples קִדְּשָׁנוּ and בְּמִצְוֹתָיו.
- Scanned 1,675 aligned word cells across 43 Hebrew segments in the opening reader; the updated glossary leaves zero generic fallback labels in that page.
- Added Chabad.org morning prayer references to the source record and clarified that natural line translations carry the full sense.
- Recorded the user's confirmation that Android offline use works well and that Pages remains on Build/branch publishing.

## 2026-12-12 — User device review

- The user confirmed that the installed app works well online on their Android device and that the narrow-screen appearance is satisfactory.
- Offline behavior has not yet been checked; comparison with the exact local Siddur Tehillat Hashem printing also remains open.

## 2026-12-12 — Repository audit and usability fixes

- Audited the public repository, current working branch, recent history, application files, project records, published site output and available deployment logs before implementation.
- Confirmed the live Pages output is repository-root content from the branch because an archived README is served live but excluded from the site-only Actions artifact; the Pages settings screen could not be read directly. The site-only workflow is manual-only until the Pages source is changed in repository settings.
- Removed the corrupted Hodu transliteration block from the opening reader and marked it for follow-along in the printed siddur pending source recheck; the shared word renderer now withholds rows when its Hebrew/pronunciation alignment is uncertain.
- Added contextual gloss overrides for common forms and retained the natural line translation as the reading anchor; word-level English remains a learner aid and requires continued lexical review.
- Added skip links, visible keyboard focus, main-content landmarks, and practical previous/next or related-reading links across active readers.
- Added an explicit offline fallback page and strengthened service-worker cache behavior; offline use still requires a prior successful visit to each reader.
- Added an automated local HTML link and asset checker and a GitHub Actions workflow; the first branch run passed.
- Updated the README, Android guide, project register, initial validation and opening audit to match the observed public/live deployment and distinguish verified desktop checks from untested Android and narrow-screen behavior.
- No prayer text was marked newly approved and no deployment to the live site was triggered.

## 2026-12-12 — Complete the ordinary Sunday Shacharit opening

- Added the full Vayevarech David and Az Yashir readings to the opening reader, in the Chabad order after the weekday Hallel psalms and before Yishtabach. Included niqqud, practical transliteration, natural English and shared word-level glosses.
- Confirmed the ordinary Sunday route follows weekday liturgy; Hallel and Torah reading are calendar-dependent, while Sunday Psalm 24 is covered in the Song of the Day reader. Long personal Korbanot/study readings remain clearly marked for follow-along in the printed Siddur Tehillat Hashem.
- Cross-checked text and sequence against Kvius’s Chabad siddur and Chabad.org Shacharis guidance.

## 2026-12-12 — Post-prayer practices supplements and Shacharit integration

- Added `content/post-prayer/six-remembrances.html`, a separate interlinear reader for the six Chabad siddur remembrances, with full niqqud, practical Sephardic-style transliteration, natural English and phrase-level glosses.
- Cross-checked the six-part Hebrew text against Sefaria's Weekday Siddur Chabad and Kvius's Nusach Ari witness; checked the year-round custom against Chabad.org's Sefer HaMinhagim excerpt and explanatory article.
- Explicitly separated the Six Remembrances from Rabbeinu Tam Tefillin; Chabad sources record the remembrances throughout the year, including Shabbat and festivals. Exact local placement relative to Tehillim is left open rather than inferred from page layout.
- Added `content/post-prayer/daily-tehillim.html`, a concise practical guide to the 30-part monthly cycle, the 29-day-month rule, Psalm 119's division, the personal-age Psalm and the wider Chitas regimen.
- Cross-checked after-prayer placement and cycle rules against Sefer HaMinhagim/Chabad.org, and the monthly portion table against a Chabad daily Tehillim resource.
- Updated the home page, Shacharit service map, Kaveh/Aleinu handover, README, project register, source log and Shacharit content guide. The formal Shacharit sequence remains separate from optional post-prayer practice.
- Working material; exact local Tehillat Hashem printing and local practice concerning communal Tehillim, Six Remembrances and their precise order remain unconfirmed. Static source validation confirmed all 10 home-page reader links and 25 relative HTML links resolve, with balanced list/container tags in the updated map and new supplements. Browser rendering and mobile interaction have not been live-tested.

# Changelog

## 2026-12-12 — Weekday Shacharit opening route (working first pass)

- Added `content/shacharit/opening.html`, linked from the home page and Sunday service map, with the route from waking through the existing Yotzer Or reader.
- Added full pointed Hebrew, practical Sephardic transliteration, natural English and shared token glosses for Modeh Ani, handwashing, Asher Yatzar, Elohai Neshamah, the short Morning Blessings, Torah blessings, the opening intention, Ma Tovu, Hodu, Baruch She'amar, Psalm 100, Yehi Kevod, Psalms 146–150, closing verses and Yishtabach. Added the congregational Kaddish and Barchu response cues.
- Linked the existing Rashi Tefillin, Psalm 145 and Shema readers. Checked source order against Sefaria/Kvius Chabad siddur witnesses and Chabad.org service guidance.
- Kept long individual Korbanot/study readings and Vayevarech David/Az Yashir as printed-siddur follow-along material to keep the Sunday MVP focused; exact local placement of customary Kaddish remains unconfirmed. Source link coverage was statically checked; live browser rendering remains untested.


## 2026-12-11 — Kaveh, Ein Kelokeinu and Aleinu working reader

- Added `content/shacharit/kaveh-aleinu.html`, a standalone responsive interlinear reader for the concluding weekday Chabad prayers.
- Included Kaveh, Ein Kelokeinu, Pitum HaKetoret, Tana Devei Eliyahu, Amar Rabbi Elazar, Aleinu and the closing verses Al Tira/Ach Tzadikim.
- Marked the Kaddish DeRabbanan and Kaddish Yatom stages, explaining that Kaddish requires a minyan and is recited aloud by the designated person with congregational responses. The full Kaddish text is not duplicated; the reader directs the user to the communal siddur.
- Added Hebrew, practical Sephardic-style transliteration, natural English, independent display controls, adjustable Hebrew size and communal cues.
- Cross-checked sequence and pointed Hebrew against Kvius’s Chabad siddur transcription and Chabad.org’s concluding-service and Kaddish guidance.
- Linked the reader from the home page and updated the Shacharit README, project register and sources log.
- Committed as working material, not formally approved; exact local Tehillat Hashem printing and local Kaddish pacing remain unverified. Browser rendering was not available for live testing.


## 2026-12-11 — Sunday Song of the Day and Hoshieinu working reader

- Added `content/shacharit/song-of-day-sunday.html`, a standalone responsive interlinear reader for the ordinary Sunday Chabad sequence after Uva Letzion.
- Included Tefillah LeDavid (Psalm 86), Beit Yaakov and its accompanying verses, Shir HaMa’alot (Psalm 124), the Sunday Song of the Day (Psalm 24), and Hoshieinu.
- Explained that Tefillah LeDavid is omitted when Tachanun is omitted; Hoshieinu follows the daily psalm throughout the year.
- Added independent Hebrew, transliteration and English controls, adjustable Hebrew size, communal cues and the Kaddish/Kaveh handover.
- Cross-checked the pointed Hebrew and order against Kvius’s Chabad siddur transcription and Chabad.org’s conclusion-of-Shacharis guidance. Kaddish placement is identified as a local-sequence check rather than overstated as uniform.
- Linked the reader from the home page and updated the Shacharit content guide, project register and sources log.
- Committed as working material, not formally approved; exact local Siddur Tehillat Hashem printing and local Kaddish pacing remain unverified. Browser rendering was not available for live testing.


Meaningful project, content and application changes are recorded here.

## 2026-12-11 — Ashrei and Uva Letzion working reader

- Added `content/shacharit/ashrei-uva-letzion.html`, a standalone responsive interlinear reader.
- Included the full Ashrei frame and Psalm 145, Lamnatzeach (Psalm 20) for a Tachanun day, Uva Letzion, the Hebrew biblical verses and Aramaic renderings of Kedushah de-Sidra, the following verses and supplications, and the Kaddish Shalem handover.
- Added independent Hebrew, transliteration and English display controls, responsive layout, Hebrew size control, communal cues and compact special-day notes.
- Distinguished Kedushah de-Sidra from the responsive Kedushah of the Amidah repetition; explained individual recitation and the quiet Aramaic translation.
- Recorded an important source limitation: Orach Chaim 132 is not present in the surviving Alter Rebbe Shulchan Aruch. The individual-recitation rule is therefore attributed to Shulchan Aruch 132 and its glosses, not to the Alter Rebbe.
- Linked the reader from the home page and updated the Shacharit content guide, project register and sources log.
- Cross-checked the order and pointed Hebrew against Sefaria's Weekday Siddur Chabad, Kvius's Chabad siddur transcription, and Chabad.org's weekday Shacharit siddur contents; checked Kedushah de-Sidra practice against Shulchan Aruch 132 and explanatory sources.
- Committed as working material, not formally approved. Exact local Siddur Tehillat Hashem printing, local posture and pacing remain unverified. Browser rendering was not available for live testing.

## 2026-12-11 — Sunday Chabad Tachanun working reader

- Added `content/shacharit/tachanun-sunday.html`, a standalone responsive reader for ordinary Sunday Chabad Tachanun.
- Included Vidui and Ashamnu, the El Erech Apayim preamble, minyan-dependent Thirteen Attributes, Rachum VeChanun, Psalm 25 for Nefilat Apayim, the short daily Avinu Malkeinu, Ve'anachnu Lo Neda and the transition to Half-Kaddish.
- Added Hebrew, practical Sephardic-style transliteration and English display controls, phrase-level meanings, posture instructions and communal cues.
- Clarified the Chabad Shacharit right-arm posture, the distinction from Minchah, the use of Psalm 25 rather than the alternative Psalm 6/II Samuel passage, and the longer Monday/Thursday extension.
- Linked the new reader from the home page and updated the Shacharit content guide, project register and sources log.
- Cross-checked the structure and text against the Chabad siddur witness on Kvius, the Weekday Siddur Chabad index on Sefaria, Chabad.org's Tachanun guidance, Chabad minyan guidance and the Alter Rebbe's Shulchan Aruch HaRav, Orach Chaim 131.
- The reader is committed as working material, not formally approved. The exact local Siddur Tehillat Hashem printing and local pacing/face-covering custom remain unverified. Browser rendering was not available for live testing.

## 2026-12-11 — Weekday Amidah working reader

- Added `content/shacharit/amidah.html`, a standalone reader for the weekday nineteen-blessing Chabad Amidah.
- Included the opening verse, all nineteen blessings, the closing personal prayers, congregational Kedushah with prayer-leader cues, and Modim DeRabbanan.
- Added winter Gevurot wording, the diaspora winter rain request, and orientation notes for common calendar insertions.
- Added independent Hebrew, transliteration and English display controls, responsive layout and a Hebrew size control.
- Linked the Amidah from the home page and updated the Shacharit content guide and project register.
- The first working pass uses phrase-level glosses and natural translations; full word-by-word alignment and local edition comparison remain explicit refinements.
- Cross-checked the weekday text against Sefaria's Chabad siddur witness and practical repetition guidance against Chabad.org.
- Final source sweep: added the missing concluding signature to blessing 15, corrected transliterations in blessings 4, 7 and 19, and clarified Chabad-specific Ten Days of Repentance insertions and endings.

## Earlier project history

- Created the private GitHub repository foundation.
- Added project README, register, source and decision records.
- Added the initial responsive application shell.
- Transferred the approved Chabad Rashi Tefillin guide source and prepared its v1.0 application copy.
- Transferred the approved 27 November Shema-and-blessings source text in full.
- Added structured prayer data and a toggleable interlinear reader containing 70 phrase units.
- Added the ordinary Sunday Chabad Shacharit service map and its mobile HTML view.
- Replaced the initial placeholder landing page with navigation to the three usable sections.
- Preserved the original Maariv MVP v1.0 HTML and Markdown files in the archive unchanged.
- Added validated word-by-word display for 55 of the 70 phrase units; 15 source phrases retain ordered gloss lists where source token counts do not support a safe one-to-one pairing.

## 2026-12-12 — Word-by-word glosses throughout Shacharit

- Added the shared `content/shacharit/word-glosses.js` renderer and contextual glossary.
- Integrated individual Hebrew / transliteration / English cells into Shema and blessings, weekday Amidah, Sunday Tachanun, Ashrei / Uva Letzion, Sunday Song of the Day, and Kaveh / Ein Kelokeinu / Pitum HaKetoret / Aleinu.
- Rebuilt the visible word layer in Shema from the shared alignment logic, checking earlier gloss arrays and phrase-level fallbacks rather than assuming each old list was token-complete.
- Preserved the original line-level text and natural translations. Individual word layers follow the existing independent visibility controls.
- Static validation: 212 lines, 3,587 aligned word cells, no alignment failures. Browser rendering/mobile interaction not yet tested.


## 2026-12-12 — Android access preparation

- Added a web app manifest, a simple siddur icon and a service worker for best-effort offline access to the home page and pages opened previously.
- Improved the mobile home page touch targets and added Android Chrome home-screen instructions.
- Documented that no host was configured. GitHub Pages deployment was blocked by automatic review because it would publicly expose content from this private repository without explicit approval; no deployment workflow was added.
- Browser/device rendering has not been live-tested. See `docs/ANDROID-ACCESS.md` for the remaining hosting decision and install steps.
