/* HEVIX - TECH · Besucherzähler (GoatCounter, ohne Cookies)
   Meldet nur: aufgerufene Seite, woher der Besuch kam, Bildschirmbreite. Kein fremdes Skript wird geladen.
   Zählt nur auf hevix-tech.de (nicht bei der Vorschau auf dem Mac). */
(function () {
  "use strict";
  if (!/(^|\.)hevix-tech\.de$/.test(location.hostname)) return;
  if (navigator.webdriver) return;   // automatische Browser nicht mitzählen
  var q = "p=" + encodeURIComponent(location.pathname) +
          "&t=" + encodeURIComponent(document.title) +
          "&r=" + encodeURIComponent(document.referrer) +
          "&s=" + encodeURIComponent(screen.width + "," + screen.height + "," + (window.devicePixelRatio || 1)) +
          "&rnd=" + Math.random().toString(36).slice(2);
  var img = new Image();
  img.referrerPolicy = "no-referrer-when-downgrade";
  img.src = "https://hevixtech.goatcounter.com/count?" + q;
})();
