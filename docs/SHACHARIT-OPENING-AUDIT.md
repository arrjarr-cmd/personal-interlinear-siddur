# Opening of Weekday Shacharit — Sequence Audit

_Date: 12 December 2026 · Status: ordinary Sunday route integrated, with individual Korbanot readings retained as printed-siddur follow-along._

## Current transliteration and word-gloss audit — 13 December 2026

This follow-up supersedes the interim transliteration and gloss defects recorded in the dated notes below. Those earlier notes are retained as a change history, not as a description of the current reader.

- All **44 prayer segments** now contain a readable phrase-level transliteration alongside the pointed Hebrew and natural English. The previous machine-like spellings and “follow the printed siddur” placeholders have been replaced.
- All **44 of 44 segments** pass the current static Hebrew/transliteration alignment check. The shared renderer now rejects a line if its overall mismatch is too high or if any individual word is badly displaced; this is deliberately safer than showing plausible-looking but incorrect word pairs.
- The page generates **1,956 word-level cells** across those 44 segments. The audit covered 1,003 distinct unpointed Hebrew forms and found **zero missing glosses**, **zero disabled word-gloss segments**, and **zero placeholder transliterations**.
- Gloss corrections include contextual meanings for the vocabulary of Psalms 148–149 and fixes to misleading fallbacks such as *berit* (“covenant”), *Torah* (“Torah / teaching”), *tefilati* (“my prayer”), *mishtachavim* (“bow down / prostrate themselves”), and *berakh* (“He blessed”).
- The phrase and word transliteration now use **kh** consistently for ח and fricative כ. The shared helper also recognises the Divine Name when Hebrew prefixes are attached, so forms such as לַייָ can align to “la-Adonai”. It distinguishes shuruk from consonantal vav with dagesh, avoiding false alignment failures in forms such as יְעַוֵּת.
- Vayevarech David and Az Yashir are no longer excluded from word-gloss generation. The Chabad siddur witness includes these passages in the sequence leading to Yishtabach; see [Kvius — Nusach Ari (Chabad), Pesukei Dezimra](https://kvius.com/siddur/chabad/4/). The earlier concern that their presence might be an unverified insertion is therefore resolved.
- The updated transliterations and glosses remain **working material**, not formally approved text. They have been checked for consistency and generated alignment, but this pass did not compare every transliteration choice with the exact local Siddur Tehillat Hashem printing, which remains unidentified. No Hebrew prayer text was changed in this pass.

These are static source and alignment checks. They do not replace a rendered browser check or review against the physical siddur; the natural English translations remain a separate layer and were not comprehensively re-edited here.

## Baseline and exact gap

The working baseline is ordinary Sunday morning at a Chabad minyan. The current interlinear reader begins at Yotzer Or, the first blessing before Shema. The service map describes but does not provide the intervening prayers. Missing run:

1. Upon arising and Morning Blessings: Modeh Ani; Asher Yatzar; Elohai Neshamah; morning blessings; Torah blessings and short study passages. Some are said at home, and personal circumstances affect a few blessings.
2. Tzitzit, tallit and Tefillin handover. The Rashi Tefillin guide already exists; cross-link it rather than duplicate it.
3. The Chabad siddur's preparatory Morning Prayer passages.
4. Korbanot and introductory study: daily-offering passages and associated Torah/Mishnah study. Preserve the siddur's order and distinguish personal study from congregational responses.
5. Kaddish DeRabbanan, a minyan-dependent transition at the local prayer leader's placement.
6. Hodu and weekday Pesukei Dezimra: Hodu and its concluding verses; Psalm 67; Baruch She'amar; weekday praise passages; Ashrei (Psalm 145); concluding psalms and verses; Vayevarech David; Az Yashir; Yishtabach. This leads directly to Half-Kaddish, Barchu and the existing Yotzer Or reader.

## Practical scope

Prioritize the full ordinary weekday text from Hodu through Yishtabach, plus a compact Morning Blessings reader and an intelligible route through the preparatory/Korbanot material. Keep the communal Siddur Tehillat Hashem as the reference for long study readings until transcribed. Do not make optional study paragraphs a prerequisite for keeping one's place in the service.

Keep Tefillin in its existing guide. Add minyan cues for Kaddish DeRabbanan, Half-Kaddish and Barchu; signpost the latter two as the handover to the existing Shema reader. Keep day- and calendar-specific changes in short notes. Shabbat, Rosh Chodesh, festivals, fast days and Monday/Thursday Torah reading stay outside the ordinary Sunday text.

## Implementation requirements

Each prayer unit needs line-level Hebrew with niqqud, practical Sephardic transliteration and natural English, followed by genuinely token-aligned Hebrew/transliteration/English glosses. Use the shared `content/shacharit/word-glosses.js` only after checking token alignment and gloss quality; curate uncertain lines rather than show guessed pairings.

## Sources checked

- [Sefaria — Weekday Siddur Chabad](https://www.sefaria.org/Weekday_Siddur_Chabad), contents for Upon Arising, Morning Blessings, Tzitzit and Tallit, Tefillin, Morning Prayer, Kaddish DeRabbanan, Hodu and Pesukei Dezimra.
- [Kvius — Nusach Ari (Chabad)](https://kvius.com/siddur/chabad/), Alter Rebbe siddur sequence.
- [Kvius — Upon Arising / Morning Blessings](https://kvius.com/siddur/chabad/1/), Chabad text witness.
- [Kvius — Morning Prayer](https://kvius.com/siddur/chabad/3/), Chabad text witness for introductory passages.
- [Chabad.org — Order of Prayers](https://www.chabad.org/library/article_cdo/aid/114925/jewish/Order-of-Prayers.htm), high-level purpose and order.
- [Chabad.org — The Morning Service: Shacharis](https://www.chabad.org/library/article_cdo/aid/4153510/jewish/The-Morning-Service-Shacharis.htm), Chabad guidance on Ahavat Yisrael before prayer, Rabbi Yishmael, Kaddish DeRabbanan, and the service’s order.
- [Chabad.org — What You Need to Know About the Times for Each Prayer](https://www.chabad.org/library/article_cdo/aid/7092405/jewish/What-You-Need-to-Know-About-the-Times-for-Each-Prayer.htm), timing context for the morning blessings, Korbanot, Pesukei Dezimra and Shema blessings.

Kvius identifies its Hebrew witness as Wikisource (licence not stated) and its English layer as Sefaria Community Translation (CC0). Use the Chabad siddur as Hebrew reference; write fresh English and transliteration.

## Integration and remaining work

The working reader is integrated at `content/shacharit/opening.html` and linked from the home page and service map. It now covers Modeh Ani, handwashing, Asher Yatzar, Elohai Neshamah, standard short Morning Blessings, Torah blessings, opening intention/Ma Tovu, Hodu, Baruch She'amar, Psalm 100, Yehi Kevod, Psalms 146–150, closing verses, Yishtabach and communal Kaddish/Barchu cues. Hebrew is pointed and each displayed prayer segment receives practical transliteration and shared token glosses alongside natural English.

Vayevarech David (1 Chronicles 29:10–13; Nehemiah 9:6–11) and Az Yashir (Exodus 14:30–31; 15:1–19, with the Chabad closing verses) are now included in full with pointed Hebrew, transliteration, natural English and generated token glosses. Psalm 145 links to the existing full reader. The long personal Korbanot readings (including the Tamid passages, Eizehu Mekoman and Rabbi Yishmael) remain a follow-along in the communal Siddur Tehillat Hashem because they are individual preparatory study rather than the minyan’s shared prayer sequence. On an ordinary Sunday, the route uses the weekday text and Sunday Psalm 24 later in the service; Hallel and Torah reading are added only when the calendar calls for them. Local placement of customary Kaddishim remains unconfirmed.

## Live content audit update — 12 December 2026

The published landing page and opening reader loaded in a desktop browser. The opening reader's Hodu transliteration block is 4,736 characters and begins with the washing blessing, then continues through unrelated morning prayers before reaching Hodu. Its generated word cells therefore cannot be trusted as aligned with the Hodu Hebrew. The block has been replaced on the working branch with an explicit instruction to follow the pointed Hebrew in the printed Siddur Tehillat Hashem while the passage is rechecked; generated word glosses are disabled for that segment.

The shared word renderer now refuses high-cost Hebrew/transliteration alignments and explains when it withholds word rows. This guard improves presentation safety but does not certify the correctness of every line-level transliteration or gloss. The rest of the opening text and the other readers still need a separate lexical and transliteration audit.

This is a confirmed content defect, not a local-custom uncertainty. Do not treat the opening transliteration or generated glosses as verified merely because the Hebrew is pointed. The service order and natural translations remain separate review questions.


## Word-gloss review — 12 December 2026

The user reported that many word cells showed “name / liturgical term,” including common words in the morning blessings. The shared renderer's generic fallback was therefore changed to “gloss not yet added,” and a contextual glossary was added for the opening prayers and Psalms. A repeatable scan of the current opening reader aligned 1,675 word cells across 43 Hebrew segments and found zero generic fallback labels. This checks coverage and alignment, not every gloss's grammatical nuance; natural line translations remain available as the full-sense guide. Chabad.org's morning prayer text and translations were added to the source record.


## Reading controls and live text check — 12 December 2026

The opening reader now has independently labelled Hebrew, transliteration and English checkboxes and a keyboard-operable Hebrew-size slider (24–48 px). Source checks confirmed layer attributes on the prayer text and all three controls; the prayer content and sequence were left unchanged. The existing first Hodu segment correctly withholds its unchecked transliteration and generated word grid. A separate later segment, “Hodu — the nations praise the Creator,” still exposes visibly mismatched transliteration and generated word pairings; Vayevarech David and Az Yashir also contain conspicuously unreliable transliteration/alignment. These are confirmed reader-quality defects and remain outside this UI change. Recheck them against a Chabad siddur witness before treating the transliteration or word glosses as usable. The exact local Tehillat Hashem printing remains unconfirmed.


## Follow-up safety and reader usability — 12 December 2026

The later Hodu passage, Vayevarech David and Az Yashir were found to expose unreliable line transliteration and generated pairings. Their transliteration display now explains that it is withheld pending a Chabad siddur review, and generated word rows are disabled for those units. The pointed Hebrew and natural English remain available. This is a temporary accuracy safeguard, not a text correction or approval.

Shared reader enhancements now remember display-layer, Hebrew-size, transliteration-size and contrast choices on the device; add a higher-contrast switch, section progress, end-of-reader navigation, and an offline/reconnect message with a reload action. Browser/device rendering and Android behavior of these new additions have not been tested.


## Live reader and glossary recheck — 12 December 2026

The deployed opening reader was rechecked after the shared helper fix and asset-version update. In a desktop browser at a 360 CSS-pixel viewport, Hebrew, transliteration and English could each be hidden and restored independently across the page; keyboard input adjusted Hebrew size and exposed the current value accessibly. Progress, reader navigation, pronunciation-key link and online/offline status loaded without a console error or horizontal overflow.

A targeted glossary pass corrected clear English mismatches in common and biblical forms. It does not certify every contextual gloss. The current app tree, source decisions, publication evidence and remaining uncertainties are summarized in [the repository audit](REPOSITORY-AUDIT.md). Android behavior is user-confirmed but was not retested here.

The following physical-world checks remain open: identify and compare with the exact local Siddur Tehillat Hashem printing, observe local pacing/posture/Kaddish placement, and seek local review where needed. The known transliteration/alignment gaps remain intentionally withheld pending source-based text review.
