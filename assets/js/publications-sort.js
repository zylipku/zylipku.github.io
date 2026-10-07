(function () {
  "use strict";

  var list = document.getElementById("publication-list");
  var select = document.getElementById("publication-sort");
  var status = document.getElementById("publication-sort-status");
  if (!list || !select) return;

  // Jekyll renders the complete list in descending date order, even without JS.
  var cards = Array.prototype.map.call(list.children, function (card, index) {
    return {
      element: card,
      dateOrder: index,
      published: card.getAttribute("data-pub-type") === "publication"
    };
  });

  select.value = "date-desc";
  select.parentNode.hidden = false;

  select.addEventListener("change", function () {
    var publishedFirst = select.value === "published-first";
    var sorted = cards.slice().sort(function (a, b) {
      if (publishedFirst && a.published !== b.published) {
        return a.published ? -1 : 1;
      }
      return a.dateOrder - b.dateOrder;
    });

    // Move existing nodes so links and rendered PDF thumbnails stay intact.
    var fragment = document.createDocumentFragment();
    sorted.forEach(function (card) {
      fragment.appendChild(card.element);
    });
    list.appendChild(fragment);

    if (status) {
      status.textContent = publishedFirst
        ? "Published papers first, with newest first within each group."
        : "All papers sorted by date, newest first.";
    }
  });
})();
