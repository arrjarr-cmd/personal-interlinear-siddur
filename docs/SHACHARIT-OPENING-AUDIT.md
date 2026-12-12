# Opening of Weekday Shacharit — Sequence Audit

_Date: 12 December 2026 · Status: working first-pass route integrated; full opening text remains incomplete._

## Baseline and exact gap

The working baseline is ordinary Sunday morning at a Chabad minyan. The current interlinear reader begins at Yotzer Or, the first blessing before Shema. The service map describes but does not provide the intervening prayers. Missing run:

1. Upon arising and Morning Blessings: Modeh Ani; Asher Yatzar; Elohai Neshamah; morning blessings; Torah blessings and short study passages. Some are said at home, and personal circumstances affect a few blessings.
2. Tzitzit, tallit and Tefillin handover. The Rashi Tefillin guide already exists; cross-link it rather than duplicate it.
3. The Chabad siddur's preparatory Morning Prayer passages.
4. Korbanot and introductory study: daily-offering passages and associated Torah/Mishnah study. Preserve the siddur's order and distinguish personal study from congregational responses.
5. Kaddish DeRabbanan, a minyan-dependent transition at the local prayer leader's placement.
6. Hodu and weekday Pesukei Dezimra: Hodu; Baruch She'amar; weekday praise passages; Ashrei (Psalm 145); concluding psalms and verses; Yishtabach. This leads directly to Half-Kaddish, Barchu and the existing Yotzer Or reader.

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
- [Chabad.org — What You Need to Know About the Times for Each Prayer](https://www.chabad.org/library/article_cdo/aid/7092405/jewish/What-You-Need-to-Know-About-the-Times-for-Each-Prayer.htm), timing context for the morning blessings, Korbanot, Pesukei Dezimra and Shema blessings.

Kvius identifies its Hebrew witness as Wikisource (licence not stated) and its English layer as Sefaria Community Translation (CC0). Use the Chabad siddur as Hebrew reference; write fresh English and transliteration.

## Integration and remaining work

A first-pass route is now integrated at `content/shacharit/opening.html`, linked from the home page and service map. It includes full line text and token glosses for Modeh Ani and the opening Hodu verse, plus the order and communal handovers into the existing Shema reader.

This does not yet complete the requested opening: the remaining Morning Blessings, preparatory passages, Korbanot, Kaddish DeRabbanan, Hodu and weekday Pesukei Dezimra need their complete line-level Hebrew, transliteration, English and word glosses. Until those are added, the new page directs the reader to the communal Siddur Tehillat Hashem for those readings. The exact local printing and placement of customary Kaddishim remain unconfirmed, but do not prevent a working first reader.
