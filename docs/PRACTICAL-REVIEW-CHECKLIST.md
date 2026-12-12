# Practical review checklist

Use this checklist before treating a reader as ready for regular use or changing the live publishing source.

## Prayer content

- [ ] Confirm the ordinary weekday order against a Chabad siddur source and a second witness where useful.
- [ ] Check pointed Hebrew against the chosen source; preserve spelling, niqqud and word order.
- [ ] Compare transliteration line by line; leave uncertain passages as printed-siddur follow-along.
- [ ] Check natural English for accuracy and readability.
- [ ] Review word-level glosses for contextual sense and one-to-one alignment; withhold uncertain rows.
- [ ] Check individual, leader-led, congregational, minyan-dependent, optional and calendar-dependent directions.
- [ ] Record meaningful variants and unresolved local practice in the register or decision notes.
- [ ] Keep working content labelled as working until the user reviews it; do not create a release label by implication.

## Reader and navigation

- [ ] Check each home-page reader link and each in-reader next, previous and related link.
- [ ] Run `python3 scripts/check_links.py` and review any missing local targets.
- [ ] Check keyboard skip link, visible focus, headings, landmarks, control labels and language/direction metadata.
- [ ] Check Hebrew, transliteration and English toggles independently, confirm natural translations remain available, and verify saved preferences restore on a later visit.
- [ ] Check adjustable Hebrew and transliteration sizes, screen-reader value text, high-contrast colors and keyboard operation.
- [ ] Confirm uncertain transliteration and gloss rows are withheld with a clear follow-along instruction.
- [ ] Check section progress, end navigation and return-to-top links.
- [ ] Review a narrow screen for wrapping, text size, horizontal scrolling and practical touch targets.
- [ ] Confirm active readers do not depend on uncertain printed page numbers.

## Hosting and offline access

- [ ] Confirm the configured GitHub Pages source in repository settings and check the latest deployment run after any source change.
- [ ] Confirm the served files match the intended site contents and that relative links/assets resolve on the published URL.
- [ ] Verify the manifest, icon, service-worker registration and update path on a supported browser.
- [ ] Open the home page and each needed reader online before testing airplane-mode navigation.
- [ ] Check the explicit offline page when an uncached route is requested without a network.
- [ ] Confirm the reader reports offline/reconnected state and that its reload action refreshes the latest available copy.
- [ ] Test Android Chrome's actual Add to Home screen / Install app route on a device before describing installation as verified.

## Project records

- [ ] Update the README, project register, source/decision records, relevant audit note and changelog together.
- [ ] Separate completed checks from untested device behavior and unresolved local edition or custom questions.
- [ ] Keep the deployment workflow aligned with the source actually selected in Settings → Pages.
