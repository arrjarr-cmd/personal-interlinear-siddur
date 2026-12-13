# Shacharit Content

The active baseline is ordinary Sunday Chabad weekday Shacharit.

## Opening route

- **Opening of weekday Shacharit** — `content/shacharit/opening.html`, working practical reader added 12 December 2026. Includes line text and token glosses for Modeh Ani, handwashing, Asher Yatzar, Elohai Neshamah, the standard short Morning Blessings, Torah blessings, the opening intention and Ma Tovu, Hodu, its concluding verses, Psalm 67, Baruch She'amar, Psalm 100, Yehi Kevod, Psalms 146–150, closing verses, Vayevarech David, Az Yashir, Yishtabach, and the congregational Kaddish/Barchu cues. It maps the individual Korbanot/study section and links the complete Psalm 145 reader. The long individual Korbanot readings remain a printed-siddur follow-along; communal Pesukei Dezimra through Yishtabach is now fully represented. The opening reader includes independent show/hide controls for Hebrew, transliteration and English, adjustable Hebrew and transliteration sizes, saved display preferences, a higher-contrast option, reading progress, and offline refresh guidance. Transliteration and generated word rows are withheld in the later Hodu, Vayevarech David and Az Yashir passages pending source review.

## Interlinear sections

1. **Shema and its blessings** — approved 27 November 2026. Includes Yotzer Or, Ahavat Olam, all three paragraphs of Shema, and Emet Veyatziv. The reader contains 70 phrase units; 55 use validated one-to-one Hebrew/gloss alignment and 15 retain ordered gloss lists where automatic pairing would be unsafe.
2. **Weekday Amidah** — complete ordinary-weekday prayer-text reader, committed as working material. Includes the opening verse, all nineteen blessings and signatures, concluding personal prayers, Kedushah and Modim DeRabbanan for the prayer-leader repetition, and seasonal/calendar orientation. Glosses are phrase-level, not token-by-token.
3. **Sunday Tachanun** — working reader added 11 December 2026. Includes the ordinary Sunday Chabad sequence: Vidui and Ashamnu; El Erech Apayim; the minyan-dependent Thirteen Attributes; Rachum VeChanun; Psalm 25 for Nefilat Apayim; the short daily Avinu Malkeinu and Ve'anachnu Lo Neda; and the transition to Half-Kaddish. The Monday/Thursday extension is excluded and explained separately. Hebrew, practical Sephardic-style transliteration and English are provided, with phrase-level glosses and posture cues.
4. **Ashrei and Uva Letzion** — working reader added 11 December 2026. Follows the Half-Kaddish handover with the complete Ashrei sequence (two introductory verses, Psalm 145 and concluding verses), Lamnatzeach (Psalm 20) for a day on which Tachanun is said, Uva Letzion including Kedushah de-Sidra's Hebrew verses and Aramaic renderings, the following verses and supplications, and the Kaddish Shalem handover. Includes transliteration, natural English, posture and communal cues, and a compact special-day note.

5. **Sunday Song of the Day and Hoshieinu** — working reader added 11 December 2026. Covers Tefillah LeDavid (Psalm 86), Beit Yaakov and its accompanying verses, Shir HaMa’alot (Psalm 124), the Sunday Song of the Day (Psalm 24), and Hoshieinu. The ordinary Sunday sequence is distinguished from days when Tachanun is omitted, when Tefillah LeDavid is omitted. Includes Hebrew, practical Sephardic-style transliteration, natural English and the Kaddish/Kaveh handover.

6. **Kaveh, Ein Kelokeinu and Aleinu** — working reader added 11 December 2026. Includes Kaveh, Ein Kelokeinu, Pitum HaKetoret, Tana Devei Eliyahu, Amar Rabbi Elazar, the Kaddish DeRabbanan stage, Aleinu, Kaddish Yatom and the closing verses Al Tira/Ach Tzadikim. Kaddish text is signposted for use from the communal siddur; communal cues and minyan requirements are explained.

## Editorial conventions

Transfer Chabad source text faithfully, including full niqqud and Chabad word order. Use practical Sephardic transliteration without changing the Hebrew nusach. Provide English glosses and natural translations. Distinguish individual recitation, congregational responses, prayer-leader material and minyan-dependent passages.

The ordinary weekday Amidah text pass is complete as a usable prayer companion. Its English layer uses phrase-level glosses and natural translations rather than one-to-one lexical alignment for every Hebrew token. Word-level glossing is a possible later enrichment, not a prerequisite for using the complete prayer text. Compare with the local Siddur Tehillat Hashem printing when practical.

The Sunday Tachanun reader and Ashrei/Uva Letzion reader are working drafts, not yet formally approved against the exact local Siddur Tehillat Hashem printing. Their textual baselines were cross-checked against Chabad-oriented siddur witnesses and Chabad.org explanations where available. Transliteration and phrase-level English are editorial learning aids and should be refined if a genuine textual discrepancy is found.

## Liturgical distinctions

Kedushah de-Sidra in Uva Letzion is not the responsive Kedushah of the Amidah repetition. Its Hebrew biblical verses and Aramaic renderings form a distinct unit. The Aramaic renderings are said quietly. Individual recitation is permitted under the ordinary halachic treatment; follow the local congregation's practice for posture and communal timing.

Special-day material is kept separate from the ordinary Sunday baseline. Do not treat this README as a substitute for the actual prayer text.

## Separate post-prayer supplements (12 December 2026)

These do not extend the formal Shacharit sequence and are linked from the home page and service map.

1. **Six Remembrances:** `content/post-prayer/six-remembrances.html` — the six-part Chabad siddur text with full niqqud, practical Sephardic-style transliteration, natural English and phrase-level glosses. The Chabad practice is year-round, including Shabbat and festivals. The reader explicitly states that this is not dependent on Rabbeinu Tam Tefillin. Exact local placement relative to Tehillim remains unconfirmed.
2. **Daily Tehillim:** `content/post-prayer/daily-tehillim.html` — practical navigation for the 30-part monthly cycle, including Psalm 119's split, the 29-day-month rule, the Shabbat Mevarchim full-Tehillim custom, the personal-age Psalm and the wider Chitas regimen. The complete Book of Tehillim is not reproduced.

The Chabad monthly Tehillim portion is recited after morning prayers. The personal-age Psalm is an additional custom placed before the monthly portion in Chabad guidance. Chumash with Rashi and Tanya are daily study obligations within Chitas but need not be completed in a fixed order or immediately at the minyan. Mourner/yahrzeit Mishnah study is conditional, not a universal post-prayer requirement.


## Word-by-word gloss layer

All seven current Shacharit readers include a shared word-by-word layer. Each Hebrew word is paired with its corresponding pronunciation from the existing line transliteration and a concise English gloss. The Hebrew, transliteration and English word rows follow the reader's existing independent visibility controls. Line-level Hebrew, transliteration and natural English translation remain in place. The shared implementation and curated contextual glossary live in `word-glosses.js`.

Coverage: opening of weekday Shacharit; Shema and its blessings; weekday Amidah (including its opening, congregational responses and conclusion); Sunday Tachanun; Ashrei and Uva Letzion; Sunday Song of the Day; and Kaveh, Ein Kelokeinu, Pitum HaKetoret and Aleinu.


### Opening reader glossary follow-up — 12 December 2026

The opening reader now has contextual glosses for common morning blessing and prayer vocabulary, including forms such as *kiddeshanu* and *be-mitzvotav*. A scan of all 1,675 aligned word cells across its 43 Hebrew segments found no generic fallback labels. Rare or less transparent forms retain concise contextual glosses; use the natural line translation for the complete sense. Unrecognized words elsewhere are labelled “gloss not yet added” rather than being presented as names.


## Integrated solo daily reader — 13 December 2026

- **Learning Sunday Shacharit:** `content/shacharit/learning-sunday-shacharit.html` — a single mobile-first page with 28 independently collapsible sections, all initially collapsed. It assembles the prayer material from the existing Opening, four Shema/blessing groups, Amidah, Tachanun, Ashrei/Uva Letzion, Song of the Day and Kaveh/Aleinu readers. The original readers remain unchanged.
- Six independent presentation layers are provided: phrase Hebrew, phrase transliteration, phrase English, word Hebrew, word transliteration and word English. Every layer has a global control and a separate per-section control. The global state displays “Mixed” when local section settings differ.
- The solo sequence omits Kaddish (including Kaddish DeRabbanan and Kaddish Shalem/Yatom), Barchu and its response, the public repetition of the Amidah and its responsive additions, and the Thirteen Attributes of Mercy. Personal passages remain, including Vidui, the El Erech Apayim preamble, Psalm 25, the short daily Avinu Malkeinu, Ve'anachnu Lo Neda, the full personal Amidah and its concluding prayers, Uva Letzion/Kedushah de-Sidra, Kaveh, Ein Kelokeinu, Pitum HaKetoret, the study passages and Aleinu.
- The preamble El Erech Apayim is retained; the subsequent Thirteen Attributes and their response are omitted in accordance with Chabad practice when praying alone. The Psalm 25 supplication is retained. In a place without a Torah ark, the face-covering posture is not assumed by default; see the page's note on Chabad guidance.
- The displayed Song of the Day is Sunday Psalm 24. Replace it with the appropriate weekday psalm on other days. Tefillah LeDavid (Psalm 86) and Lamnatzeach (Psalm 20) are for days when Tachanun is said. Monday/Thursday Tachanun additions and special-day changes are not fully included.
- **Known omission:** the existing Opening reader does not reproduce the longer individual Korbanot/study sequence (including the Tamid, Eizehu Mekoman and Rabbi Yishmael readings). The integrated reader states this plainly and directs the user to the printed Chabad siddur; no substitute text has been fabricated.
- Status: useful working composite, not formally approved against the exact local Siddur Tehillat Hashem printing. The page loads and clones the existing same-origin prayer readers into one visible reading surface, so their text and generated word glosses are reused rather than retyped. The service worker precaches the composite and its source readers for offline use.


### Reliability fix — integrated solo reader (13 December 2026)

The integrated reader now retrieves each same-origin source page with `fetch()` and parses it with `DOMParser`; it no longer harvests content through hidden iframes. Shema and Amidah are explicitly rebuilt from the source readers' embedded prayer data, then the shared word-gloss renderer is loaded to populate individual word rows. This also allows the service worker's precached source pages to be used offline. Per-source fetch or parse errors are now reported individually while other successfully loaded sections remain available.
