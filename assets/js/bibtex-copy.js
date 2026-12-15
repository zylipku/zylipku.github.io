/* Copy button for the BibTeX block on publication pages. */
(function () {
  "use strict";

  var buttons = document.querySelectorAll(".pub-bibtex__copy");

  Array.prototype.forEach.call(buttons, function (button) {
    var label = button.textContent;
    var copiedLabel = button.getAttribute("data-copied-label") || "Copied";

    button.addEventListener("click", function () {
      var code = document.getElementById(button.getAttribute("data-copy-target"));
      if (!code) {
        return;
      }

      var done = function () {
        button.textContent = copiedLabel;
        window.setTimeout(function () {
          button.textContent = label;
        }, 2000);
      };

      /* Older browsers and non-secure pages: select the text and use execCommand. */
      var fallback = function () {
        var range = document.createRange();
        var selection = window.getSelection();
        range.selectNodeContents(code);
        selection.removeAllRanges();
        selection.addRange(range);
        try {
          if (document.execCommand("copy")) {
            done();
          }
        } catch (error) {
          /* Leave the text selected so it can be copied by hand. */
        }
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code.textContent).then(done, fallback);
      } else {
        fallback();
      }
    });
  });
})();
