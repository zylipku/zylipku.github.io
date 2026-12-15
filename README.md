# zylipku.github.io

Source of [zylipku.github.io](https://zylipku.github.io), the homepage of Zhuoyuan Li.

The site is built with Jekyll on GitHub Pages. It started from the [Academic Pages](https://github.com/academicpages/academicpages.github.io) template, a fork of the [Minimal Mistakes Jekyll Theme](https://mmistakes.github.io/minimal-mistakes/), which is © 2016 Michael Rose and released under the MIT License. See LICENSE.

## Publication links

All papers appear in one list, sorted by date (newest first) by default. The **Sort by** selector also offers **Published first**, which places published papers before preprints while keeping descending date order within each group. Publication status follows `_includes/publication-type.html` and can be overridden with `pubtype: publication` or `pubtype: preprint`. Without JavaScript, the date-sorted list remains available.

Publication rows place the year and abbreviated venue side by side (year first), with links on the left, the title and authors in the middle, and the first available figure on the right. The left column is vertically centered, and thumbnails are limited to 88px high to keep illustrated rows compact. On narrow screens the columns wrap. The author line uses an optional `authors` field, or the author portion of the existing APA-style `citation`; the full citation and all figures remain on the detail page.

Declare the venue's full name and abbreviation in each paper's front matter. The badge displays `venue_short`, with the full `venue` shown on hover. If `venue_short` is omitted, the badge displays the full name. Detail pages keep the full name.

```yaml
venue: 'Journal of Computational Physics'
venue_short: 'JCP'
venue_type: journal
```

Other examples are `Science Advances` / `Sci. Adv.`, `Advances in Neural Information Processing Systems` / `NeurIPS`, and `arXiv` / `arXiv`.

arXiv badges use gray. Set `venue_type: journal` for red journal badges or `venue_type: conference` for blue conference badges. This distinguishes conference papers even when only their preprint link is available. If omitted, published papers with `conferenceurl` use the conference color; other published papers use the journal color. All links below the badges use the site's default link color.

Links display **Journal** for `journalurl` and **Conference** for `conferenceurl`, followed by the preprint link. Preprint links use **arXiv**, **bioRxiv**, or **medRxiv** for those services, and **Preprint** otherwise. Add the available URLs to a publication's YAML front matter:

```yaml
journalurl: 'https://doi.org/your-paper-doi'
preprinturl: 'https://arxiv.org/abs/your-preprint-id'
biorxivurl: 'https://www.biorxiv.org/content/your-preprint-doi'
```

For conference papers, use `conferenceurl` instead of `journalurl`. If both fields are provided, both links are shown. Links with no URL are hidden. The title and thumbnail link to the publication's detail page, which includes the abstract.

The optional `biorxivurl` adds a separate **bioRxiv** link, so arXiv and bioRxiv versions can appear together. A bioRxiv URL in `preprinturl` is still supported; if it exactly matches `biorxivurl`, the link is shown only once.

Existing `paperurl` values remain supported: preprint entries and arXiv, bioRxiv, medRxiv, or SSRN URLs supply the **Preprint** link; other URLs supply **Journal** when neither `journalurl` nor `conferenceurl` is set. Use `conferenceurl` explicitly for conference links. Explicit URL fields take precedence over these fallbacks.

## BibTeX on publication pages

A publication's detail page ends with the recommended citation. To show a BibTeX entry with a **Copy** button below it, add a `bibtex` block to the paper's front matter:

```yaml
bibtex: |
  @article{key2026word,
    title   = {Paper title},
    author  = {Last, First and Last, First},
    journal = {Journal name},
    year    = {2026}
  }
```

## Dark mode

The site follows the visitor's system setting, and the sun/moon button in the masthead switches between light and dark. A manual choice is remembered in the browser's `localStorage`; choosing the same theme as the system goes back to following the system. The script that picks the theme is in `_includes/head.html`, and the dark colors are in `_sass/_dark.scss`.

## To run locally (not on GitHub Pages, to serve on your own computer)

1. Clone the repository
1. Make sure you have ruby-dev, bundler, and nodejs installed: `sudo apt install ruby-dev ruby-bundler nodejs`
1. Run `bundle clean` to clean up the directory (no need to run `--force`)
1. Run `bundle install` to install ruby dependencies. If you get errors, delete Gemfile.lock and try again.
1. Run `bundle exec jekyll liveserve` to generate the HTML and serve it from `localhost:4000` the local server will automatically rebuild and refresh the pages on change.

## Rebuilding the script bundle

`assets/js/main.min.js` is built from `assets/js/_main.js`, jQuery and the plugins in `assets/js/plugins`. After editing `_main.js`, run `npm install` once and then `npm run build:js`.
