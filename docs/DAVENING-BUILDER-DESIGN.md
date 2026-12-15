# Incremental Davening Builder — Design and First Implementation

**Date:** 15 December 2026  
**Status:** Working learning companion; five complementary views  
**Entry point:** content/shacharit/davening-builder.html  
**Canonical reference:** content/shacharit/learning-sunday-shacharit.html

## Purpose

The builder turns the complete solo Shacharit reader into a gradual learning experience. Its aim is not to make the user complete a course or memorise a fixed amount each day. It is to help the user become increasingly comfortable following and saying more of the actual service.

The guiding distinction is practical familiarity versus perfect recall. A passage may be comfortable even while the user still benefits from transliteration, translation or word glosses.

## Chosen structure

The experience combines service navigation with passage-level learning. Its five complementary views are:

1. **Service sections** preserve the 28 landmarks already presented by the integrated solo reader. These provide context and make it possible to locate any passage in the actual service.
2. **Learning passages** inherit the existing .segment and .unit blocks from the assembled reader. Their lengths therefore follow the source's prayer structure rather than an arbitrary word count. Where an existing section has no segment/unit card, it is kept as one fallback passage instead of being silently omitted.
3. **Practising view** gathers only passages currently marked Practising, in liturgical order and under their service-section headings. Each passage can be opened directly in the learner to change its status.
4. **Cumulative review** gathers every passage marked comfortable, in liturgical order and under its service-section heading. As familiarity grows, this becomes a longer practical sequence the user can daven.
5. **Practising + Learned** gathers every passage marked Practising or Comfortable for davening, excluding Not started. It keeps the same liturgical order and service-section grouping, displays the existing full passage content, and opens each passage in the learner so its status can be changed.

The builder suggests the current focus or next non-comfortable passage, but it does not lock later material. The Practising-only view remains a strict filter; the combined view is a wider working sequence; and cumulative review remains the comfortable-only sequence. All three are projections of the same passage objects and saved status map, not separate text or progress stores. The user can browse the whole service, start with already-familiar passages, skip, reset or revisit at any time.

## Familiarity states

| State | Meaning |
|---|---|
| Not started | No familiarity judgement has been recorded. |
| Practising | The passage is being worked on and may still need regular support. |
| Comfortable for davening | The user can comfortably follow and say the passage, with any supports still useful. |

The comfortable state is not a memorisation badge. It is an honest practical judgement that can be changed later.

## Learning supports

The same six layers as the integrated reader are retained and independently controlled:

- Phrase-level: pointed Hebrew, practical transliteration and natural English.
- Word-level: Hebrew, transliteration and concise contextual English glosses.

All layers begin visible. The controls can be changed at any time and the preferences are saved locally. This permits a natural progression from full support to less support without requiring the user to hide a layer before marking a passage comfortable.

**Tap for Help** is an optional display preference. When enabled, the existing transliteration, phrase-level English and associated word-gloss material for each Hebrew phrase are placed inside a collapsed disclosure. The Hebrew remains in view; opening one disclosure reveals only that phrase's existing support. The six global layer controls remain the master switches: a globally hidden layer stays hidden even after a phrase is opened. The preference is stored as an additional boolean in the existing v1 localStorage object; the key and existing statuses are unchanged.

The builder does not invent a rigid practice routine. A useful optional session can be as simple as reading a new passage with all supports, repeating it with one support hidden, then reviewing the comfortable passages that precede it.

## Source reuse and order

The integrated solo reader remains the single source of truth. It already:

- loads the Opening, Shema and blessings, Amidah, Tachanun, Ashrei/Uva Letzion, Song of the Day and Kaveh/Aleinu sources in order;
- removes minyan-dependent material for the solo reading sequence;
- rebuilds the Shema and Amidah from their embedded source data; and
- invokes the shared word-gloss renderer.

The builder loads that reader in a same-origin, off-screen iframe. Once the reader signals that all source sections and word glosses are ready, the builder clones its rendered section and passage elements. This avoids a duplicated catalogue of prayer text and means content corrections in the established reader flow through to the builder.

The current 28 section landmarks are:

1. Opening: morning preparation.
2. Opening: preparatory prayer and Korbanot.
3. Opening: Hodu and Pesukei Dezimra.
4. Opening: closing Pesukei Dezimra and handover.
5. Yotzer Or.
6. Ahavat Olam.
7. Shema.
8. Emet Veyatziv.
9. Silent weekday Amidah.
10. Personal prayers after the Amidah.
11. Vidui.
12. El Erech Apayim.
13. Nefilat Apayim / Psalm 25.
14. Concluding supplications.
15. Ashrei.
16. Lamnatzeach.
17. Uva Letzion.
18. Tefillah LeDavid.
19. Beit Yaakov and accompanying verses.
20. Sunday Song of the Day / Psalm 24.
21. Hoshieinu.
22. Kaveh.
23. Ein Kelokeinu.
24. Pitum HaKetoret.
25. Tana Devei Eliyahu.
26. Amar Rabbi Elazar.
27. Aleinu.
28. Al Tira and Ach Tzadikim.

The exact headings are taken from the live source readers; this numbered list is a navigational summary, not a second prayer sequence.

## Progress storage and privacy

The builder stores passage statuses, current focus and display-layer preferences in localStorage under the key personal-interlinear-siddur:davening-builder:v1.

This means progress generally survives refreshes and later visits in the same browser profile on the same device. It does not synchronise to another device, browser or account. Clearing site data, browser storage or using a different browser profile may remove or hide progress. If local storage is unavailable, the page remains usable for the current session and displays that limitation.

No account, server, telemetry, streak, calendar schedule, points or deadline is introduced.

## Offline behaviour

The service-worker app-shell cache is currently personal-siddur-v13 and includes the builder HTML, CSS and JavaScript. Its source reader and all underlying Shacharit readers, including word-glosses.js, were already part of the app shell. The iframe therefore loads local same-origin pages and can use the same cached sources offline after the app shell has been installed/visited.

## Current limitations and sensible future refinement

- The initial passage boundaries inherit existing source segment and unit divisions. Some may prove too long or too small in actual use; adjust only from observed learning needs, while preserving meaningful liturgical phrases.
- The Amidah's line-level source units are intentionally retained as small pieces. A later iteration may group some adjacent lines into a blessing-sized practice unit if that feels more natural.
- Progress is a subjective self-assessment, not an automated test or claim of memorisation.
- The underlying Shacharit content retains the already documented status and local-edition uncertainties. The builder does not resolve or conceal them.
- Local storage is per browser/device profile and has no backup or sync.

## Practical acceptance checks

- Open the builder from the Siddur home page and from its direct page URL.
- Confirm all 28 section landmarks and a non-zero passage count appear after loading.
- Open a passage and verify pointed Hebrew, transliteration, English and word glosses display.
- Enable **Tap for Help**; confirm Hebrew remains visible and each phrase's existing transliteration, meaning and word glosses are revealed only when its help disclosure is opened. Confirm the setting survives refresh and the six global layer controls still override individual disclosures.
- Open **Meaning & Purpose** in the learner and in the expanded service-section groups; confirm each card describes purpose, place in Shacharit and central idea without replacing the source's contextual note or prayer text.
- Confirm each of the 28 service sections receives the matching orientation card; unmatched/renamed section titles should safely show no mismatched card.
- Toggle each of the six layers and confirm the controls operate independently.
- Mark a passage practising, refresh, and confirm the status remains.
- Mark one passage Practising and another Comfortable; confirm **Practising + Learned** includes both, excludes Not started, preserves section and passage order, and shows the existing Hebrew, transliteration, English and word-gloss content.
- Change a passage in the combined view by opening it in the learner; confirm the combined list refreshes immediately when its status changes, including when it is reset to Not started.
- Toggle all six display layers while the combined view is visible and confirm each layer updates independently.
- Mark a passage practising, open the Practising-only view, and confirm only practising passages appear in the right service section and order; open one to change its status.
- Change a practising passage to comfortable or not started and confirm it disappears from the Practising-only view.
- Mark a passage comfortable, open cumulative review, and confirm it appears in the right service section and order.
- Browse to a later passage and confirm the suggested flow is optional.
- Open the complete solo reader and confirm it continues to load and operate independently.
- Visit the builder and integrated reader once online, then test both offline after the service worker has installed and cached the app shell.


## Practising-only view — 15 December 2026

A fourth learning view, **Practising only**, complements the existing passage learner, full service browser and comfortable-material review. It filters strictly to units whose saved state is Practising; Not started and Comfortable units are excluded. Results are grouped by existing service section and remain in the source reader's liturgical order. Each title opens the passage in the learner, where the user can change its state. The list is regenerated whenever statuses change, and the empty state explains how to populate it. It reuses the same rendered text and six layer preferences as the other views.

## Practising + Learned view — 15 December 2026

The fifth view is a combined working sequence. “Learned” is an explanatory label for the existing **Comfortable for davening** state; it is not a fourth state and does not alter the localStorage schema or the `personal-interlinear-siddur:davening-builder:v1` key. The filter explicitly includes `practising` and `comfortable` and excludes `not-started`.

The view is built from the same `sections` and `units` extracted from the integrated solo reader. It uses `passageClone()` for the complete existing presentation, preserves source order and service-section headings, shows the current status, and opens each passage in the normal learner. Status changes pass through the existing save-and-render path, which regenerates the combined list. The same six saved display preferences are applied to it. No prayer text, passage content, or new progress state is stored separately.

## Tap for Help and Meaning & Purpose cards — 15 December 2026

Two complementary learning supports are now part of the builder.

### Tap for Help

The Reading supports panel includes an optional **Tap for Help** setting. When enabled, the passage renderer gathers the existing phrase transliteration, phrase-level English and associated word-gloss material into a collapsed disclosure immediately after its Hebrew phrase. The user reveals support one phrase at a time rather than switching the whole passage to transliteration or English. Each disclosure is created from the same cloned source nodes; no transliteration, translation or gloss is copied into a second data store.

The six global layer controls remain authoritative. If a layer is globally hidden, opening a phrase disclosure does not override that choice. The boolean preference is persisted alongside the existing progress/layer data under `personal-interlinear-siddur:davening-builder:v1`. Older saved objects without the new property safely default to off; no migration is needed.

### Meaning & Purpose

Each of the 28 current Shacharit service sections has a concise expandable card with three prompts: **Purpose**, **Place in Shacharit**, and **The heart of it**. The notes are orientation aids, not translations, source-text corrections or halachic rulings. They are matched against a distinctive part of the live section title; if a future title no longer matches, the card is omitted rather than attached to the wrong section.

Cards are available in the individual passage learner and within expanded service-section groups in Browse, Practising, Practising + Learned and comfortable-material review. Existing contextual and minyan notes remain separate.

The explanations are project-authored summaries informed by the Chabad siddur sequence, the approved Sunday service map, the reader's actual prayer text and the sources listed in `docs/SOURCES.md`. The broad structure of Shacharit and the role of Pesukei Dezimra are cross-checked against Chabad.org's prayer overview and Shulchan Aruch, chapter 51. The explanations deliberately remain short enough to be useful during learning rather than becoming a second commentary book.
