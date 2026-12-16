# Editorial and Technical Decisions

## Liturgical decisions

- Active liturgical scope is ordinary Sunday Chabad weekday Shacharit and Rashi Tefillin.
- The earlier weekday Maariv MVP v1.0 remains a separate archived milestone; its Ashkenazi nusach is not reused as Chabad Shacharit.
- Hebrew text remains Chabad; pronunciation/transliteration follows the user's Sephardic conventions.
- The app is not page-number-dependent because the exact communal siddur printing is not yet known.
- The ordinary weekday Amidah baseline is the Chabad nineteen-blessing form. Shabbat and festival Amidah forms are separate and are not folded into it.
- Seasonal insertions and special-day additions are to be presented as explicit variants, not silently combined with the ordinary text.
- Congregational Kedushah and Modim DeRabbanan belong to the prayer-leader repetition and must be distinguished from the individual's silent Amidah.

## Interface decisions

- Deliver a single self-contained HTML application initially (plain HTML, CSS and JavaScript; no build system or backend).
- Mobile-first, legible and usable during prayer.
- Hebrew, transliteration and English gloss layers must be independently toggleable.
- Hebrew is visually primary and uses RTL layout with full niqqud.
- Prayer sections have independent show/hide controls.
- Include a practical Hebrew text-size control.
- Keep natural translation and communal guidance accessible without cluttering the primary interlinear view.
- Do not expand every prayer by default.

## Workflow decisions

- Commit coherent, checked working material without waiting for every local custom to be confirmed.
- Label uncertain local details as provisional and refine them when observations become available.
- Only reviewed and approved prayer content is labelled approved or treated as a finished release.
- Maintain a concise register of status, open questions, sources and meaningful decisions.
- Avoid unnecessary features and perfection loops; prioritise practical participation.
- Where the project owner has expressly authorised independent implementation, routine and reversible improvements may be committed directly to `main`; do not interrupt progress with repeated permission checks for ordinary editorial or technical decisions.
- Work in coherent, reviewable increments with descriptive commit messages. Run the relevant source, alignment, link and build checks after each meaningful change, and record the result in the project audit.
- Ask for a decision only when a material choice depends on an unconfirmed personal or local minhag, the intended printed siddur cannot be established from evidence, or competing source witnesses create a consequential ambiguity. Otherwise make the best evidence-based choice, label any remaining uncertainty, and continue.
- Keep three layers distinct: the Hebrew source text, phrase-level pronunciation aid, and word-level gloss. Generated word rows must be derived from phrase transliteration only after alignment checks; uncertain alignment is withheld rather than guessed.
- A direct commit is a working implementation milestone, not automatic approval. Preserve the distinction between usable working material and content formally reviewed against the user's local siddur.


## Solo Shacharit integrated reader — 13 December 2026

- Add a separate “Learning Sunday Shacharit” reading page; do not replace or rewrite the individual source readers.
- Use the ordinary Sunday Chabad weekday sequence as the baseline. A solo reader omits minyan-dependent Kaddish stages, Barchu and its response, the public Amidah repetition and its responsive Kedushah/Modim DeRabbanan additions.
- Retain personal Tachanun passages. Keep the El Erech Apayim preamble, but omit the Thirteen Attributes of Mercy and their response when praying alone, following the recorded Chabad custom even where other authorities permit reciting them with Torah cantillation. Retain Vidui, Psalm 25 and the short daily concluding supplications.
- Retain Uva Letzion/Kedushah de-Sidra; do not confuse it with the responsive Kedushah of the Amidah repetition.
- When discussing Nefilat Apayim at home, do not assume face-covering over the arm in the absence of a Torah ark. State the Chabad guidance and its same-time-as-the-congregation nuance rather than imposing a posture.
- The integrated page reuses the actual text and generated word glosses from the existing same-origin readers. Its six display layers are phrase Hebrew/transliteration/English and word Hebrew/transliteration/English; each has global and independent section-level control. Accordion headings are always visible and all sections start collapsed.
- Preserve the distinction between Sunday and all-weekday use: Sunday Psalm 24 is explicitly a Sunday example; other weekdays substitute their Song of the Day. Tefillah LeDavid and Lamnatzeach are retained for Tachanun days and omitted on Tachanun-omission days.
- Do not imply full Korbanot coverage: until the Tamid, Eizehu Mekoman and Rabbi Yishmael passages have been separately sourced and transcribed, the page must identify these as an outstanding printed-siddur follow-along.


## Chabad Shacharit Opening / Korbanot completion — 14 December 2026

- Use Kvius's Chabad/Nusach Ari siddur transcription for the Morning Prayer page as the principal online textual and sequence witness for the Opening/Korbanot additions. The exact communal Siddur Tehillat Hashem printing used locally remains unidentified and has not been collated.
- Keep the three kinds of Tachanun-day omission distinct: the two Akeidah-associated prayers; the separate Yehi Ratzon before the Tamid; and the final Ribbon HaOlamim before Eizehu Mekoman. These omissions do not remove the Genesis 22 narrative or Numbers 28 Tamid passage.
- Preserve the Chabad closing order: the three verses (each said three times), Ve’arvah, Abaye’s order of the daily Temple service, Ana BeKoach, Baruch Shem, the final Ribbon HaOlamim, then Eizehu Mekoman. Do not duplicate the final Ribbon as the earlier Akeidah prayer.
- Include the full Pitum HaKetoret formula and its traditional preparation discussion. Botanical identifications for several aromatics remain conventional/uncertain labels; do not claim modern species identification.
- The standalone Opening HTML remains the single source for these passages. The integrated solo Shacharit reader imports it at runtime and continues to filter minyan-only Kaddish/Barchu content; do not maintain a second copy.
- New long-passage transliteration is generated by the existing pointed-Hebrew transliterator, which applies the kh convention and renders the Divine Name as Adonai; it is not labelled human-reviewed. English lines are project-authored sense translations and have not been formally approved against the local edition. Glosses are contextual learner aids, not a substitute for the natural line translation.


## Long-passage transliteration improvement — 14 December 2026

- The newly added Shacharit Opening / Korbanot paragraphs use the shared rule-based transliteration routine in `content/shacharit/word-glosses.js`. This replaces the earlier one-letter/one-vowel mapping, which produced poor readings for sheva, vowel-carrier vav, joined prefixes and qamatz-qatan forms.
- The implementation is adapted from [SheppCrafd/hebrew-transliterate](https://github.com/SheppCrafd/hebrew-transliterate), under its MIT licence; the required notice is in `docs/THIRD-PARTY-NOTICES.md`. It is a software reference, not a liturgical authority.
- Local conventions: practical Sephardic-style reading; `kh` for ח and fricative כ; `k` for דגש כ; `tz` for צ; `sh` for שׁ and `s` for שׂ; the Divine Name is rendered `Adonai`.
- Local rules and a curated exception dictionary address prefixes וְ / וּ, the definite article, the distinction between Alef and Ayin, selected qamatz-qatan forms, Divine Name spellings, biblical names, Abaye, and the Hebrew-letter labels in Rabbi Yishmael's list. Phrase transliteration and word-gloss alignment use the same routine.
- The rule engine is improved but is not a complete human transliteration. Internal sheva and qamatz readings remain context-sensitive, and not every generated word has been individually checked against the exact local Siddur Tehillat Hashem printing. The pointed Hebrew remains the controlling text; mark remaining doubtful forms for review rather than asserting certainty.


## Second context-sensitive transliteration pass — 14 December 2026

- Added a rule for furtive patach (patach genuva): where a final ח / ע (and mappiq ה) bears patach after a preceding vowel other than /a/, the transliteration places the /a/ before the final guttural. This corrects families such as koakh, reiakh, rokeakh and mizbeakh. The rule is checked against the grammar references recorded in `docs/SOURCES.md`.
- Refined holam-bearing ו: when the preceding consonant already carries a pronounced vowel, the ו is treated as consonantal rather than automatically as an /o/ vowel-carrier. This prevents עֲוֹנוֹת from becoming an inaccurate "aonot" and gives avonot / avonoteinu.
- Added explicit readings for selected mobile-sheva and conventional lexical forms, including vayevaka, sheterakhem, sheyekhaper, sheyehe, shav'ateinu, kor'einu, ne'ekhal, ha-kosht, nerd, khofnav, kodshei, and selected names / place names.
- The same shared transliteration routine continues to drive phrase-level text and word-level pairing. No Hebrew prayer text, English translation, prayer order or reader layout was changed.
- Static alignment check: all 33 automatically transliterated long-passage blocks still align to their Hebrew word sequences. This verifies the alignment mechanism, not the correctness of every word's pronunciation; human review of every token and comparison with the exact local Tehillat Hashem printing remain open.


## Incremental davening pedagogy and architecture — 14 December 2026

- Build a separate learning experience alongside the complete solo Shacharit reader. The complete reader remains the reference and fallback; the builder must not replace it or duplicate its prayer text.
- Use the integrated solo reader as the source of truth. It already assembles the seven underlying Shacharit readers in liturgical order, removes minyan-dependent material, and runs the shared word-gloss renderer. The builder waits for that reader to finish and extracts its rendered sections and existing .segment / .unit blocks.
- Preserve the reader's 28 higher-level service sections as navigation landmarks. Treat existing segment/unit boundaries as the initial passage sizes rather than imposing a fixed word count or splitting text arbitrarily. A source section without explicit segment blocks remains one fallback passage.
- Use three editable states: Not started, Practising, and Comfortable for davening. Comfortable means the user can follow and say the passage with whatever supports remain helpful; it is not a claim of perfect memorisation.
- Suggest a next passage while allowing browsing and skipping freely. Familiar material may be marked comfortable immediately; no schedule, streak, points, compulsory sequence or completion deadline is introduced.
- The cumulative review contains all passages marked comfortable in their liturgical order, grouped under the existing service sections. This is a practical growing davening sequence, not a test.
- Persist statuses, current focus and the six phrase/word display preferences in localStorage. State is browser-local, not account-synchronised; clearing site data may remove it. If storage is unavailable, keep the session usable and disclose that changes may not persist.
- The builder's hidden same-origin iframe is a reuse mechanism, not a second text store. The integrated reader signals readiness only after its source assembly and word-gloss script have completed. The iframe loads the same cached local reader and source pages for offline use.

## Combined progress view — 15 December 2026

- “Learned” is an explanatory label for the existing **Comfortable for davening** status, not a new stored state. Keep `not-started`, `practising` and `comfortable` as the only progress values, and preserve the existing localStorage key/schema unless a separately justified migration is approved.
- Filtered learning views are projections of the integrated reader's extracted passage objects and shared status map. Do not duplicate prayer text or maintain separate lists that can drift out of sync.
- The **Practising only** view remains strict. **Practising + Learned** includes Practising and Comfortable and excludes Not started; **Review comfortable material** remains comfortable-only. These views are complementary, not replacements for one another.
- All passage-collection views preserve the integrated reader's liturgical order, service-section grouping, complete existing text/gloss presentation, and the six independent display-layer preferences. Passage titles return to the normal learner for progress changes.

## Learning supports: phrase-level reveal and section orientation — 15 December 2026

- Add features around the canonical reader output, not a duplicate prayer-data model. The existing rendered Hebrew, transliteration, translation and word-gloss nodes remain the only source for passage content.
- **Tap for Help** is an optional display mode. Wrap the phrase's existing transliteration, English and related word-gloss content in a collapsed, accessible disclosure. Keep the Hebrew visible. The six global phrase/word controls remain authoritative, including when an individual disclosure is open.
- Persist the Tap for Help preference as an additional boolean in the existing localStorage object. Preserve the key and all existing status values. Do not introduce another progress state.
- **Meaning & Purpose** explanations are section-level metadata, separate from prayer content and from the source reader's practical/context notes. Use concise purpose, service-position and central-idea fields. Keep them optional/collapsible, and do not present them as translation or halachic ruling.
- Match explanations to identifiable live section titles; omit a card on an unmatched title rather than attaching the wrong explanation after a source-order change.
- Make the explanations accessible from the learner and expanded service-section views. Avoid permanently expanding long explanatory text in the reading surface.


## Static-site packaging and offline cache discipline — 16 December 2026

- Keep the application as plain HTML, CSS and JavaScript; a repository-wide polish is not a reason to introduce a framework, bundler or backend.
- Keep shared script URLs and service-worker cache entries aligned. Where existing readers still request different reader-helper URL variants, retain those cache entries until the consuming pages are deliberately standardised.
- Include the main linked prayer and learning pages in the service-worker app shell; continue caching other same-origin pages when users open them online.
- Any optional Pages artifact must include every local runtime asset required by its HTML, including the shared reader helper, learning-builder styles/scripts and linked pronunciation key.
- Treat cache version changes as part of an asset/shell change. Browser-local learning data must remain independent of service-worker cache updates.
