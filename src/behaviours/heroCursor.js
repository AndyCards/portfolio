/* 4. Hero cursor: over the illustration, the "Powered by Ginger Chai" label with its
   arrow follows the pointer (in the original it IS the cursor). The arrow tip
   (6.4, 5.2 inside its 25x24 box) sits on the pointer, and the pill hangs
   17.62 / 20.12px right/below the box's corner, i.e. +11.22 / +14.92 from the
   tip. Hidden over the props, which show their own labels, and on touch/pen. */
export default function heroCursor() {
  var wrap = document.querySelector(".desk-wrap");
  var tip = wrap && wrap.querySelector(".tip-light");
  if (!tip) return;
  tip.style.left = "0";
  tip.style.top = "0";
  tip.style.bottom = "auto";
  tip.style.translate = "none";
  tip.style.transition = "opacity .12s ease"; // no translate transition: nothing may lag the pointer
  tip.style.willChange = "transform";
  var OX = 11.22, OY = 14.92, visible = false;
  function setVisible(v) {
    if (v === visible) return;
    visible = v;
    tip.style.opacity = v ? "1" : "0";
    wrap.style.cursor = v ? "none" : "";
  }
  function onMove(e) {
    if (e.pointerType && e.pointerType !== "mouse") return;
    var t = e.target;
    var inDesk = t && t.closest && t.closest(".desk-wrap") && !t.closest(".dec");
    if (!inDesk) { setVisible(false); return; }
    var r = wrap.getBoundingClientRect();
    tip.style.transform = "translate3d(" + (e.clientX - r.left + OX) + "px," + (e.clientY - r.top + OY) + "px,0)";
    setVisible(true);
  }
  document.addEventListener("pointermove", onMove, true);
  document.addEventListener("mousemove", onMove, true);
  document.documentElement.addEventListener("mouseleave", function () { setVisible(false); });
  window.addEventListener("blur", function () { setVisible(false); });
}
