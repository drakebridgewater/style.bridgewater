/* bridgewater.digital theme.js: the light/dark switch for pages that use the plain classes
   without bundle.js. Load it in <head> so the theme is set before the page paints:
     <script src="/brand/theme.js"></script>
   It sets data-theme on <html> from the saved choice, else prefers-color-scheme, and wires every
   button.theme-toggle on the page. It shares the saved choice ("bw-theme") and the
   "bw-themechange" event with bundle.js, so a page may load both. */
(function () {
  "use strict";
  var KEY = "bw-theme";
  var html = document.documentElement;
  var ICON = {
    moon: '<path d="M20 14.5 A8 8 0 1 1 9.5 4 A6.5 6.5 0 0 0 20 14.5 Z"/>',
    sun: '<circle cx="12" cy="12" r="3.8"/><path d="M12 2.5 V5 M12 19 V21.5 M2.5 12 H5 M19 12 H21.5 M5.3 5.3 L7 7 M17 17 L18.7 18.7 M5.3 18.7 L7 17 M17 7 L18.7 5.3"/>'
  };

  function stored() { try { var t = localStorage.getItem(KEY); return t === "light" || t === "dark" ? t : null; } catch (e) { return null; } }
  function system() { return window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"; }
  function get() { return html.getAttribute("data-theme") || stored() || system(); }

  function paint() {
    var dark = get() === "dark";
    var buttons = document.querySelectorAll("button.theme-toggle");
    for (var i = 0; i < buttons.length; i++) {
      var b = buttons[i];
      b.setAttribute("aria-pressed", String(dark));
      b.setAttribute("aria-label", "Switch to " + (dark ? "light" : "dark") + " theme");
      b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + (dark ? ICON.sun : ICON.moon) + "</svg>";
    }
  }

  function set(t, save) {
    html.setAttribute("data-theme", t);
    if (save !== false) { try { localStorage.setItem(KEY, t); } catch (e) { /* storage off */ } }
    try { document.dispatchEvent(new CustomEvent("bw-themechange", { detail: { theme: t } })); } catch (e) { /* no CustomEvent */ }
    paint();
  }

  if (!html.hasAttribute("data-theme")) html.setAttribute("data-theme", stored() || system());

  // Follow the system until the person picks.
  if (window.matchMedia) {
    var mq = matchMedia("(prefers-color-scheme: dark)");
    var follow = function (e) { if (!stored()) set(e.matches ? "dark" : "light", false); };
    if (mq.addEventListener) mq.addEventListener("change", follow); else if (mq.addListener) mq.addListener(follow);
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("button.theme-toggle");
    if (b) set(get() === "dark" ? "light" : "dark");
  });
  document.addEventListener("bw-themechange", function () { paint(); });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", paint); else paint();

  window.BridgewaterTheme = { get: get, set: set, toggle: function () { set(get() === "dark" ? "light" : "dark"); } };
})();
