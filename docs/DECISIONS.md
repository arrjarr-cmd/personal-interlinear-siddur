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
