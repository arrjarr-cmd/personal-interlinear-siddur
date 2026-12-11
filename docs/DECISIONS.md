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
