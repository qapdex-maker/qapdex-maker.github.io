/* EXiL 126 — Sprache
 *
 * Default ist Deutsch. Die Wahl liegt in localStorage unter "exil-lang".
 * Ohne Skript bleibt die Seite auf Deutsch lesbar.
 */
(function () {
  "use strict";

  var KEY = "exil-lang";
  var COPY = {
    de: {
      title: "EXiL 126 — Party",
      description: "EXiL 126 — eine neue Party. Datum folgt."
    },
    en: {
      title: "EXiL 126 — The Party",
      description: "EXiL 126 — a new party. Date to follow."
    }
  };

  function normalize(lang) {
    return lang === "en" ? "en" : "de";
  }

  function readStored() {
    try {
      return localStorage.getItem(KEY);
    } catch (e) {
      return null;
    }
  }

  function writeStored(lang) {
    try {
      localStorage.setItem(KEY, lang);
    } catch (e) {}
  }

  function apply(lang, persist) {
    lang = normalize(lang);
    var root = document.documentElement;
    root.lang = lang;

    document.title = COPY[lang].title;
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", COPY[lang].description);

    document.querySelectorAll("[data-de][data-en]").forEach(function (el) {
      el.textContent = el.getAttribute("data-" + lang);
    });

    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.setAttribute(
        "aria-pressed",
        btn.getAttribute("data-lang") === lang ? "true" : "false"
      );
    });

    root.classList.remove("i18n-pending");
    if (persist) writeStored(lang);
  }

  apply(readStored() || "de", false);

  document.querySelectorAll("[data-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      apply(btn.getAttribute("data-lang"), true);
    });
  });
})();
