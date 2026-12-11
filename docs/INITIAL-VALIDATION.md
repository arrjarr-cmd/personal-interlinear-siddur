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

## Not yet tested

- Actual browser rendering on the user's desktop and Android handset.
- GitHub Pages or other public deployment. The repository remains private.
- Final comparison against the exact local Siddur Tehillat Hashem printing.

## Result

The static repository structure and content references passed these checks. This is an initial usable content build, not a formal public release. Physical-device review and any local custom confirmation remain outstanding.
