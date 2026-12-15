---
layout: archive
title: "Publications"
permalink: /publications/
description: "Journal articles, conference papers and preprints by Zhuoyuan Li on machine learning for scientific computing, data assimilation and multiscale modeling."
author_profile: true
---

{% if site.author.googlescholar %}
  You can also find my articles on <a href="{{ site.author.googlescholar }}">my Google Scholar profile</a>.
{% endif %}

{% include base_path %}

{% assign publication_items = site.publications | sort: "date" | reverse %}

<div class="pub-toolbar">
  <p class="pub-toolbar__count">{{ publication_items.size }} papers</p>
  <div class="pub-sort" hidden>
    <label for="publication-sort">Sort by</label>
    <select id="publication-sort" aria-controls="publication-list">
      <option value="date-desc" selected>Date (newest first)</option>
      <option value="published-first">Published first</option>
    </select>
  </div>
</div>
<p id="publication-sort-status" class="visually-hidden" role="status"></p>

<div class="pub-list" id="publication-list">
  {% for post in publication_items %}
    {% include publication-card.html %}
  {% endfor %}
</div>

<script src="{{ base_path }}/assets/js/publications-sort.js" defer></script>

{% comment %}Load pdf.js only when some figure is a PDF (PNG/JPG thumbnails are much lighter).{% endcomment %}
{% assign needs_pdfjs = false %}
{% for post in publication_items %}{% for fig in post.figures limit: 1 %}{% assign fig_lower = fig | downcase %}{% if fig_lower contains ".pdf" %}{% assign needs_pdfjs = true %}{% endif %}{% endfor %}{% endfor %}
{% if needs_pdfjs %}{% include pdfjs-render.html %}{% endif %}
