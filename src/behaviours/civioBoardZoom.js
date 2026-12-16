/* Civio, phones: the incident-detail board (screenshot + callout cards + arrows) is laid out at 505px wide and zoomed to fit: --cvm = (width - 40) / 505, at most 1. */
export default function civioBoardZoom() {
  if (!document.querySelector(".cv-pair")) return;
  function set() {
    var z = Math.min(1, (window.innerWidth - 40) / 505);
    document.documentElement.style.setProperty("--cvm", z.toFixed(4));
  }
  set();
  window.addEventListener("resize", set);
}
