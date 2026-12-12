# Initial Application Validation

_Date: 11 December 2026_

## Static checks performed

- [x] Main application page links to the Tefillin guide, Sunday service map and interlinear reader.
- [x] Tefillin application copy is marked as approved guide v1.0; original source HTML is preserved separately.
- [x] Service map source and HTML presentation are present.
- [x] Interlinear source file is present and marked with the 27 November 2026 approval record.
- [x] Structured interlinear data parses as JSON.
- [x] The reader embeds the same structured dataset as the JSON source.
- [x] All four prayer groups are present: Yotzer Or, Ahavat Olam, the three paragraphs of Shema, and Emet Veyatziv.
- [x] All 70 phrase units have Hebrew, transliteration, ordered glosses and natural translation.
- [x] Hebrew, transliteration and English visibility controls are present.
- [x] Section introductions and communal-practice notes are rendered.
- [x] Each content page includes navigation back to the app home.
- [x] The original Maariv MVP v1.0 HTML and Markdown files are present in the archive.

## Word alignment

55 of 70 phrase units have a validated one-to-one Hebrew-token / gloss pairing and are rendered in aligned word cells. The remaining 15 retain the approved source's ordered gloss list rather than forcing a potentially inaccurate token mapping. Transliteration remains available at phrase level.

## Current audit update — 12 December 2026

- The live landing page and `content/shacharit/opening.html` were opened successfully in a desktop browser.
- The live opening reader's Hodu transliteration contains thousands of characters copied from unrelated preceding prayers, and its generated word rows consequently do not match the Hebrew. The working branch replaces the corrupted line with a printed-siddur follow-along note and disables generated word glosses for that segment.
- The shared word renderer now withholds word rows when the Hebrew and pronunciation layers cannot be aligned confidently; it explains why the rows are absent.
- The repository is public and the Pages site is live. The latest site-only Actions workflow run failed at Pages configuration before upload/deployment. The live site serves an archived repository file that the workflow artifact excludes, confirming branch-based publishing; the user confirms the Build source remains selected, so branch publishing continues; the separate Actions workflow remains manual-only.
- The user has since confirmed that the app is installed and working well online and offline on their Android device and that the narrow-screen appearance is satisfactory.
- The exact local Siddur Tehillat Hashem printing remains unconfirmed.

Earlier checks above describe the initial build and do not certify current text accuracy or deployment behavior.

## Result

The static repository structure and content references passed these checks. This remains working content, not a formal public release. The user has completed initial Android, offline and narrow-screen review; exact local edition and custom confirmation remain outstanding.
