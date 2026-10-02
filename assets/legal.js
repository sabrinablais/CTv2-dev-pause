/* Legal pages helper (terms.html / privacy.html)
   ------------------------------------------------------------------
   1) EDIT THE CONFIG BELOW (only place you need to change).
   2) Keep VERSION identical to TERMS_VERSION in assets/app.js.
      Change both whenever you change the legal text in a way that
      users must accept again. */
(function () {
  'use strict';

  var CONFIG = {
    VERSION: '2026-10-01',                 // must match TERMS_VERSION in app.js
    EFFECTIVE_DATE: '2026-10-01',          // date these documents take effect (YYYY-MM-DD)
    OPERATOR_NAME: '[Ton nom ou le nom de ton organisation]',
    CONTACT_EMAIL: '[ton-courriel@exemple.com]'
  };

  var LANG_KEY = 'ct_lang'; // same key as the app, so the choice follows the user
  var root = document.documentElement;

  function isPlaceholder(value) { return /^\[.*\]$/.test(value); }

  function pickLanguage() {
    var fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (fromUrl === 'fr' || fromUrl === 'en') return fromUrl;
    try {
      var saved = localStorage.getItem(LANG_KEY);
      if (saved === 'fr' || saved === 'en') return saved;
    } catch (e) { /* storage unavailable */ }
    return 'fr'; // Québec: French is the default when nothing was chosen
  }

  function formatDate(iso, lang) {
    var d = new Date(iso + 'T00:00:00');
    if (isNaN(d.getTime())) return iso;
    return d.toLocaleDateString(lang === 'fr' ? 'fr-CA' : 'en-CA', { year: 'numeric', month: 'long', day: 'numeric' });
  }

  function apply(lang) {
    root.lang = lang;

    // Title
    var titleAttr = document.body.getAttribute('data-title-' + lang);
    if (titleAttr) document.title = titleAttr;

    // Placeholders
    document.querySelectorAll('[data-fill]').forEach(function (el) {
      var key = el.getAttribute('data-fill');
      if (key === 'name') el.textContent = CONFIG.OPERATOR_NAME;
      if (key === 'version') el.textContent = CONFIG.VERSION;
      if (key === 'date') el.textContent = formatDate(CONFIG.EFFECTIVE_DATE, lang);
      if (key === 'email') {
        el.textContent = CONFIG.CONTACT_EMAIL;
        if (el.tagName === 'A' && !isPlaceholder(CONFIG.CONTACT_EMAIL)) el.href = 'mailto:' + CONFIG.CONTACT_EMAIL;
      }
    });

    // "Fill me in" reminder, visible only while placeholders remain
    var missing = isPlaceholder(CONFIG.OPERATOR_NAME) || isPlaceholder(CONFIG.CONTACT_EMAIL);
    document.querySelectorAll('.todo-note').forEach(function (el) { el.hidden = !missing; });

    // Keep the language when moving between pages / back to the app
    document.querySelectorAll('a[data-keep-lang]').forEach(function (a) {
      var base = a.getAttribute('data-keep-lang');
      a.href = base + (base.indexOf('?') === -1 ? '?' : '&') + 'lang=' + lang;
    });

    // Toggle button label = the OTHER language
    var toggle = document.getElementById('langToggle');
    if (toggle) {
      toggle.textContent = lang === 'fr' ? 'EN' : 'FR';
      toggle.setAttribute('aria-label', lang === 'fr' ? 'Switch to English' : 'Passer au français');
    }

    // Reflect the language in the address bar so a shared link opens in it
    try {
      var url = new URL(window.location.href);
      url.searchParams.set('lang', lang);
      window.history.replaceState(null, '', url.toString());
    } catch (e) { /* ignore */ }
  }

  var current = pickLanguage();
  apply(current);

  var toggleBtn = document.getElementById('langToggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      current = current === 'fr' ? 'en' : 'fr';
      try { localStorage.setItem(LANG_KEY, current); } catch (e) { /* ignore */ }
      apply(current);
    });
  }
})();
