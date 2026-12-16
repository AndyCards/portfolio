/* ===========================================================================================
   app.js: all behaviour for the portfolio (no dependencies). Each block is an independent IIFE
   that bails out early when its markup is not on the page, so the one file serves index.html and
   the four case pages. Blocks: 1 copy-email + image lightbox, 2 dot field, 3 Spotify lazy load,
   4 hero cursor label, 5 mobile nav, 6 laptop sticker physics, 7 polaroid flip.
   =========================================================================================== */

/* 1. Copy-email button and case-study image lightbox.
   Copy: #copyEmail writes EMAIL to the clipboard and shows "Copied!" for 2s (the .done class drives the
   icon swap in CSS); if the clipboard is blocked it shows the address itself instead.
   Lightbox: click a figure.zoom image to open a full-screen .lb overlay; click it or press Escape to close. */
export default function copyAndLightbox() {
  "use strict";

  /* Replace with your real address. */
  var EMAIL = "andy.design9635@gmail.com";

  function wireCopy(btn) {
    if (!btn) return;
    var lbl = btn.querySelector(".lbl");
    var label = lbl ? lbl.textContent : btn.innerHTML;
    btn.addEventListener("click", function () {
      function done(ok) {
        if (lbl) {
          lbl.textContent = ok ? "Copied!" : EMAIL;
        } else {
          btn.textContent = ok ? "Copied ✓" : EMAIL;
        }
        btn.classList.toggle("done", ok);
        setTimeout(function () {
          if (lbl) {
            lbl.textContent = label;
          } else {
            btn.innerHTML = label;
          }
          btn.classList.remove("done");
        }, 2000);
      }
      try {
        navigator.clipboard.writeText(EMAIL).then(
          function () { done(true); },
          function () { done(false); }
        );
      } catch (e) { done(false); }
    });
  }
  wireCopy(document.getElementById("copyEmail"));

  /* click any case-study figure to enlarge it */
  document.addEventListener("click", function (e) {
    var img = e.target.closest("figure.zoom img, .case-hero img");
    if (!img) return;
    var lb = document.createElement("div");
    lb.className = "lb";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-label", img.alt || "Enlarged image");
    var big = document.createElement("img");
    // wide pictures (storyboards, boards) open at the full width of the screen; the CSS (phones) uses this class
    function markWide() { if (big.naturalWidth > big.naturalHeight * 1.2) lb.classList.add("lb-wide"); }
    big.addEventListener("load", markWide);
    big.src = img.currentSrc || img.src;
    if (big.complete) markWide();
    if (img.closest("figure.zoom")) lb.classList.add("lb-wide"); // every enlargeable figure (boards, wireframes, storyboard) opens at full screen width on phones
    big.alt = img.alt;
    lb.appendChild(big);
    function close() {
      lb.remove();
      document.removeEventListener("keydown", onKey);
    }
    function onKey(ev) { if (ev.key === "Escape") close(); }
    lb.addEventListener("click", close);
    document.addEventListener("keydown", onKey);
    document.body.appendChild(lb);
  });
}
