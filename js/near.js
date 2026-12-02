/* near cosmetic: Produktbilder umschalten und Reel in gross zeigen.
   Das Kampagnenbild oeffnet js/imageviewer.js (data-viewer-src). */
(function () {
  "use strict";

  var main = document.getElementById("nearProductImg");
  var thumbs = Array.prototype.slice.call(document.querySelectorAll("[data-near-src]"));
  thumbs.forEach(function (btn) {
    btn.addEventListener("click", function () {
      main.src = btn.getAttribute("data-near-src");
      main.alt = btn.getAttribute("data-near-alt");
      thumbs.forEach(function (other) {
        other.setAttribute("aria-pressed", other === btn ? "true" : "false");
      });
    });
  });

  var dialog = document.getElementById("nearReel");
  var opener = document.getElementById("nearReelOpen");
  if (!dialog || !opener || !dialog.showModal) return;
  var video = dialog.querySelector("video");

  opener.addEventListener("click", function () {
    dialog.showModal();
    document.documentElement.classList.add("is-locked");
    video.currentTime = 0;
    var p = video.play();
    if (p && p.catch) p.catch(function () {});
  });

  /* Klick auf den dunklen Hintergrund trifft den Dialog selbst. */
  dialog.addEventListener("click", function (e) {
    if (e.target === dialog || e.target.closest(".near-reel__close")) dialog.close();
  });

  dialog.addEventListener("close", function () {
    video.pause();
    document.documentElement.classList.remove("is-locked");
  });

  /* Solange das Reel offen ist, duerfen Rad und Tasten die Seite dahinter
     nicht bewegen (js/track.js blaettert sonst weiter). */
  window.addEventListener("wheel", function (e) {
    if (!dialog.open) return;
    e.preventDefault();
    e.stopImmediatePropagation();
  }, { capture: true, passive: false });

  window.addEventListener("keydown", function (e) {
    if (dialog.open && /^(Arrow|Page|Home|End)/.test(e.key)) {
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  }, true);
})();
