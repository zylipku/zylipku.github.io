A Github Pages template for academic websites. This was forked (then detached) by [Stuart Geiger](https://github.com/staeiou) from the [Minimal Mistakes Jekyll Theme](https://mmistakes.github.io/minimal-mistakes/), which is © 2016 Michael Rose and released under the MIT License. See LICENSE.md.

I think I've got things running smoothly and fixed some major bugs, but feel free to file issues or make pull requests if you want to improve the generic template / theme.

### Note: if you are using this repo and now get a notification about a security vulnerability, delete the Gemfile.lock file. 

# Instructions

1. Register a GitHub account if you don't have one and confirm your e-mail (required!)
1. Fork [this repository](https://github.com/academicpages/academicpages.github.io) by clicking the "fork" button in the top right. 
1. Go to the repository's settings (rightmost item in the tabs that start with "Code", should be below "Unwatch"). Rename the repository "[your GitHub username].github.io", which will also be your website's URL.
1. Set site-wide configuration and create content & metadata (see below -- also see [this set of diffs](http://archive.is/3TPas) showing what files were changed to set up [an example site](https://getorg-testacct.github.io) for a user with the username "getorg-testacct")
1. Upload any files (like PDFs, .zip files, etc.) to the files/ directory. They will appear at https://[your GitHub username].github.io/files/example.pdf.  
1. Check status by going to the repository settings, in the "GitHub pages" section
1. (Optional) Use the Jupyter notebooks or python scripts in the `markdown_generator` folder to generate markdown files for publications and talks from a TSV file.

See more info at https://academicpages.github.io/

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

## To run locally (not on GitHub Pages, to serve on your own computer)

1. Clone the repository and made updates as detailed above
1. Make sure you have ruby-dev, bundler, and nodejs installed: `sudo apt install ruby-dev ruby-bundler nodejs`
1. Run `bundle clean` to clean up the directory (no need to run `--force`)
1. Run `bundle install` to install ruby dependencies. If you get errors, delete Gemfile.lock and try again.
1. Run `bundle exec jekyll liveserve` to generate the HTML and serve it from `localhost:4000` the local server will automatically rebuild and refresh the pages on change.

# Changelog -- bugfixes and enhancements

There is one logistical issue with a ready-to-fork template theme like academic pages that makes it a little tricky to get bug fixes and updates to the core theme. If you fork this repository, customize it, then pull again, you'll probably get merge conflicts. If you want to save your various .yml configuration files and markdown files, you can delete the repository and fork it again. Or you can manually patch. 

To support this, all changes to the underlying code appear as a closed issue with the tag 'code change' -- get the list [here](https://github.com/academicpages/academicpages.github.io/issues?q=is%3Aclosed%20is%3Aissue%20label%3A%22code%20change%22%20). Each issue thread includes a comment linking to the single commit or a diff across multiple commits, so those with forked repositories can easily identify what they need to patch.
