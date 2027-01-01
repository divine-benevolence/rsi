# CLAUDE.md: Recursive Self-Improvement

Instructions for any assistant (or person) editing this repository. The standing rules are those of the other guides: the sources page is last; the
appearance selector is a palette icon only; every chapter has a figure, a live lab, "In short", "Check yourself", a summary for a ten-year-old with
something to try, links to the other guides, and its sources; new terms go in `_data/glossary.yml`; numbers are honest and dated; plain words; no hype,
no emoji. One rule is added here: **every chapter ends its text with "Where this is headed"**, a `<section class="ahead">` with three entries.

## Build and check

```bash
LC_ALL=C.UTF-8 bundle exec jekyll build                   # base path /rsi
node tools/test_labs.js                                   # the labs say what the chapters say
python3 tools/build_labs.py                               # labs.md lists every lab
python3 tools/make_data.py                                # assets/js/data.js from lab/results
python3 tools/check_site.py                               # structure, ids, links, sources last
node tools/shoot.js http://localhost:4000/rsi             # every page at two widths (Playwright)
```

## Layout

- The thread: a tool that makes a better tool, and the question who decides what "better" means. Each chapter comes back to the judge.
- `assets/js/well.js` is the signature: twelve rings on a canvas, each K times smaller than the last, the first inside the last. Used on the home page,
  in the Big Picture (scrolling is falling) and as the emblem of every chapter, with one segment per chapter round it that is coloured once it is read.
- Set in Recursive. Its dials are the CSS variables `--casl` (by machine, by hand) and `--mono` (book, typewriter). kit.css uses the `font` shorthand,
  which resets variation settings, so `site.css` sets them with one `!important` rule. Code sets `--mono:1`.
- `assets/js/tune.js` is the page that improves itself. It measures real layout. "Use it on this site" and the dials in the appearance pane both write
  `localStorage['rsi-tune']`; the layout applies it before first paint, and accepts only the variables named there.
- Colours mean parts: c1 the idea, c2 what can be rewritten, c5 what holds it back, c4 where it goes, c6 you, c3 reference.
- Data: `atlas.js` (44 systems, by what is rewritten and who judges; chapter 16 finds its gaps in it), `_data/labs.yml` (cards of chapter 10),
  `_data/ideas.yml`, `_data/skills.yml`, `_data/sources.yml`.
- `parts.js` and `net.js` hold the arithmetic, `labs.js` the labs, `figs.js` the figures. Never type a result that a lab computes.
- `assets/js/{viz,more,kit,warmth,footbar}.js` and `assets/css/{kit,more}.css` are shared with the other guides: change them everywhere at once.
- `footbar.js` attaches to the first link that contains `/issues/new`. Link to `/issues` in the text.

## Facts

- The edition is January 2027. Say on the sources page how much of a source was read. Claims of labs about themselves are marked as such.
- Opinions are the guide's ("the bet of this guide"), never written as "I".
