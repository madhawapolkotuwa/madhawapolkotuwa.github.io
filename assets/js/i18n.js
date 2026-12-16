/* ===== Language switcher (EN / 日本語) =====
   - English is the page's own markup. Japanese comes from window.MP_TRANSLATIONS.ja (translations.js).
   - [data-i18n="key"]            swaps the element's content (innerHTML).
   - [data-i18n-attr="attr:key;…"] swaps attributes, e.g. aria-label or a meta tag's content.
   - Start language: ?lang=ja|en  ->  saved choice  ->  browser language  ->  English.
   - Exposes window.I18N { lang, on(fn), t(en, ja) } so other scripts (signal-chain.js, reel.js)
     can re-label themselves when the language changes. */
(function () {
  "use strict";

  var KEY = "mp-lang";
  var JA = (window.MP_TRANSLATIONS && window.MP_TRANSLATIONS.ja) || {};

  var I18N = (window.I18N = {
    lang: "en",
    cbs: [],
    on: function (fn) {
      this.cbs.push(fn);
    },
    t: function (en, ja) {
      return this.lang === "ja" ? ja : en;
    },
  });

  function warn(key) {
    if (window.console) console.warn("i18n: no Japanese text for key", key);
  }

  /* Snapshot the English from the markup once, so switching back is exact. */
  var texts = [].map.call(document.querySelectorAll("[data-i18n]"), function (el) {
    var key = el.getAttribute("data-i18n");
    if (!(key in JA)) warn(key);
    return { el: el, key: key, en: el.innerHTML };
  });

  var attrs = [];
  [].forEach.call(document.querySelectorAll("[data-i18n-attr]"), function (el) {
    el.getAttribute("data-i18n-attr")
      .split(";")
      .forEach(function (pair) {
        var p = pair.split(":");
        if (p.length !== 2) return;
        var name = p[0].trim(),
          key = p[1].trim();
        if (!(key in JA)) warn(key);
        attrs.push({ el: el, name: name, key: key, en: el.getAttribute(name) });
      });
  });

  var buttons = [].slice.call(document.querySelectorAll(".lang button[data-lang]"));

  function apply(lang, persist) {
    var ja = lang === "ja";
    I18N.lang = lang;
    document.documentElement.lang = lang;

    texts.forEach(function (it) {
      var v = ja && it.key in JA ? JA[it.key] : it.en;
      if (it.el.tagName === "TITLE") document.title = v;
      else it.el.innerHTML = v;
    });
    attrs.forEach(function (it) {
      var v = ja && it.key in JA ? JA[it.key] : it.en;
      if (v != null) it.el.setAttribute(it.name, v);
    });
    buttons.forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });

    if (persist) {
      try {
        localStorage.setItem(KEY, lang);
      } catch (e) {}
    }
    I18N.cbs.forEach(function (fn) {
      fn(lang);
    });
  }

  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      var l = b.getAttribute("data-lang");
      if (l !== I18N.lang) apply(l, true);
    });
  });

  var start = "en",
    q = /[?&]lang=(ja|en)\b/.exec(location.search),
    saved = null;
  try {
    saved = localStorage.getItem(KEY);
  } catch (e) {}
  if (q) start = q[1];
  else if (saved === "ja" || saved === "en") start = saved;
  else if (/^ja\b/i.test(navigator.language || "")) start = "ja";

  if (start === "ja") apply("ja", false);
})();
