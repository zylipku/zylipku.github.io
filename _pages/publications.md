---
layout: archive
title: "Publications"
permalink: /publications/
author_profile: true
---

{% if author.googlescholar %}
  You can also find my articles on <u><a href="{{author.googlescholar}}">my Google Scholar profile</a>.</u>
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

{% include pdfjs-render.html %}
