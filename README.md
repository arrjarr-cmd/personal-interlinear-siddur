# Personal Interlinear Siddur

A personal, mobile-friendly learning and prayer companion for **ordinary Sunday Chabad weekday Shacharit and Rashi Tefillin**.

## Guiding principle

Build the minimum viable siddur that helps me participate confidently in my actual Chabad service. Keep the text accurate, the interface calm and practical, and the project small enough to maintain.

## Liturgical and learning conventions

- Follow Chabad-Lubavitch weekday practice and the Nusach HaAri tradition as arranged by the Alter Rebbe.
- Preserve the Chabad Hebrew text, spelling, pointing and word order.
- Use practical Sephardic pronunciation and consistent Latin-letter transliteration.
- Display Hebrew with full niqqud.
- Provide word-by-word English glosses and natural translations.
- Distinguish individual recitation, congregational responses, prayer-leader material and minyan-dependent passages.
- Keep special-day variations separate from the ordinary Sunday baseline.
- Do not make the app depend on page numbers.

## Current scope

1. Practical Rashi Tefillin guide for the local Sunday gathering.
2. Ordinary Sunday Chabad Shacharit service map.
3. Interlinear prayer text with independently toggleable Hebrew, transliteration and English layers, including the approved Shema section and working weekday Shacharit readers through Aleinu.
4. A separate incremental davening builder that helps the user learn, track familiarity with, and cumulatively review meaningful passages from the complete solo reader.
5. A separate optional post-prayer supplement: Six Remembrances and a practical daily Tehillim/Chitas guide.
6. A simple responsive HTML application.

The local communal siddur is a large blue bilingual **Siddur Tehillat Hashem**. Exact edition/printing and some local customs remain to be confirmed. The local minyan uses Rashi Tefillin only; no Rabbeinu Tam sequence is part of the current practical scope.

## Repository structure

- `index.html` — application entry point.
- `docs/` — project register, sources, customs, editorial decisions, the [davening builder design](docs/DAVENING-BUILDER-DESIGN.md), [practical review checklist](docs/PRACTICAL-REVIEW-CHECKLIST.md), [pronunciation key](docs/PRONUNCIATION-GUIDE.md) and [repository audit](docs/REPOSITORY-AUDIT.md).
- `content/` — structured prayer and guide content as it is verified and approved.
- `archive/maariv-v1.0/` — preserved earlier Maariv milestone; not part of Chabad Shacharit.
- `CHANGELOG.md` — meaningful project and application changes.

## Editorial workflow

For each new prayer section: verify Chabad source and sequence; record relevant customs/variants; prepare pointed Hebrew, Sephardic transliteration, word glosses and natural translation; review communal instructions; then obtain approval before adding it to the cumulative master.

Do not treat a draft as approved or create a release merely because material has been discussed. Preserve approved material and earlier releases.

## Status

The Rashi Tefillin guide v1.0, ordinary Sunday service map and first interlinear section (Yotzer Or, Ahavat Olam, the three paragraphs of Shema, and Emet Veyatziv) have been approved. The HTML application links to the approved Tefillin guide v1.0, the ordinary Sunday service map, the interlinear prayer readers through Aleinu, and separate optional post-prayer guides for the Six Remembrances and daily Tehillim. The Amidah is a usable first pass with phrase-level glosses; word-by-word lexical alignment and local-edition comparison remain refinements. The first Hodu (Psalm 105) segment and the later Hodu, Vayevarech David and Az Yashir passages now withhold transliteration and generated word rows pending source review; their pointed Hebrew and natural English remain available. Open `index.html` to use the app locally; its pages use relative links and require no build step. The original Maariv v1.0 source files are preserved in the archive.


## Android access

The application includes an Android-installable web app manifest, an offline app shell for the main prayer and learning pages, and best-effort caching for other same-origin pages after they are opened online. On Android, open the hosted HTTPS site in Chrome, use the three-dot menu, and choose **Add to Home screen** or **Install app**. See [docs/ANDROID-ACCESS.md](docs/ANDROID-ACCESS.md) for setup and offline details.

The repository is public and the GitHub Pages site is live. The prior Pages build/deployment for merge commit `92c87da` succeeded in [run #5](https://github.com/arrjarr-cmd/personal-interlinear-siddur/actions/runs/49034521251); local-link validation passed on the audit merge in [run #103](https://github.com/arrjarr-cmd/personal-interlinear-siddur/actions/runs/49038085836) and and after the final live-status documentation update in [run #116](https://github.com/arrjarr-cmd/personal-interlinear-siddur/actions/runs/49038981285). The site-only Actions workflow (`.github/workflows/pages.yml`) is manual-only. The live site has previously served repository-root branch content, including archived files excluded from that workflow's artifact. The last user-confirmed Pages source is **Build**/branch; its current setting could not be independently read. The first post-merge live check briefly showed the prior Ashrei gloss; a later cache-busted live check displayed the corrected gloss, confirming that Pages caught up with `main`. The opening reader's controls were checked in a desktop browser at 360 CSS pixels; independent layer toggles, keyboard size adjustment, navigation and status worked without horizontal overflow or console errors. The user confirms Android installation works online and offline and the narrow-screen appearance is satisfactory; this audit did not test Android. Comparison with the exact local siddur printing remains open. The current tree has 50 tracked files, including 17 HTML pages and 22 Markdown documents. The link workflow checks local links and assets, not external URLs, rendered layout or prayer accuracy.


## Incremental davening

Open content/shacharit/davening-builder.html to learn Shacharit gradually. The builder reuses the complete solo reader's prayer text, offers five complementary learning views, optional phrase-by-phrase Tap for Help, and expandable Meaning & Purpose cards for the service sections. Progress and display preferences are saved locally in the current browser. See docs/DAVENING-BUILDER-DESIGN.md for its learning model and limitations.
