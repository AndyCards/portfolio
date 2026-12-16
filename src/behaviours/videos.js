/* Screen recordings on the case pages (.cv-vid): muted, looping, played only while on screen (the Framer page does the same) and
   left on their first frame for visitors who prefer reduced motion. */
export default function videos() {
  var vids = document.querySelectorAll("video.cv-vid");
  if (!vids.length) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!("IntersectionObserver" in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      var v = en.target;
      if (en.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      else v.pause();
    });
  }, { threshold: 0.25 });
  Array.prototype.forEach.call(vids, function (v) { io.observe(v); });
}
