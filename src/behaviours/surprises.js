/* 8. Small surprises. A burst of emoji from the hero props and from Copy Email, and (with a mouse) the photos and
   magnets on the fridge can be dragged around. Bursts and bounces are skipped under reduced motion. */
export default function surprises() {
  var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function burst(x, y, set) {
    if (calm || !Element.prototype.animate) return;
    for (var i = 0; i < 12; i++) (function (i) {
      var b = document.createElement("span");
      b.className = "burst"; b.setAttribute("aria-hidden", "true");
      b.textContent = set[i % set.length];
      b.style.left = x + "px"; b.style.top = y + "px";
      document.body.appendChild(b);
      var a = -Math.PI / 2 + (Math.random() - 0.5) * 2.6, v = 50 + Math.random() * 80;
      var dx = Math.cos(a) * v, dy = Math.sin(a) * v, spin = (Math.random() - 0.5) * 120;
      var run = b.animate([
        { transform: "translate(-50%,-50%) scale(.4)", opacity: 1 },
        { transform: "translate(calc(-50% + " + dx + "px),calc(-50% + " + dy + "px)) rotate(" + spin / 2 + "deg) scale(1.1)", opacity: 1, offset: 0.55 },
        { transform: "translate(calc(-50% + " + dx * 1.35 + "px),calc(-50% + " + (dy + 90) + "px)) rotate(" + spin + "deg) scale(.9)", opacity: 0 }
      ], { duration: 800 + Math.random() * 400, easing: "cubic-bezier(.2,.7,.4,1)", fill: "forwards" });
      run.onfinish = function () { b.remove(); };
      setTimeout(function () { b.remove(); }, 1500); // in case the tab was hidden and the animation never finished
    })(i);
  }

  var sets = { d1: ["\u2708\ufe0f", "\ud83e\uddf3", "\ud83d\udccd"], d2: ["\ud83c\udfb5", "\ud83c\udfb6", "\u2728"],
               d3: ["\u2615\ufe0f", "\u2728"], d4: ["\ud83c\udfd3", "\u26a1"], d5: ["\ud83d\udcda", "\ud83d\udca1"], d6: ["\ud83c\udf5c", "\ud83e\udd62", "\u2728"] };
  Array.prototype.forEach.call(document.querySelectorAll(".hero-stage .dec"), function (el) {
    var key = (el.className.match(/\bd[1-6]\b/) || [])[0];
    if (!key) return;
    el.style.cursor = "pointer";
    el.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest(".spotify")) return;
      var r = el.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 3, sets[key]);
      if (!calm && el.animate) el.animate(
        [{ scale: "1", rotate: "0deg" }, { scale: "1.22", rotate: "-9deg" }, { scale: ".94", rotate: "7deg" }, { scale: "1.06", rotate: "-3deg" }, { scale: "1", rotate: "0deg" }],
        { duration: 650, easing: "ease-out", composite: "add" });
    });
  });

  var copy = document.getElementById("copyEmail");
  if (copy) copy.addEventListener("click", function () {
    var r = copy.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, ["\u2709\ufe0f", "\u2615\ufe0f", "\u2728"]);
  });

  var stage = document.querySelector(".fridge-stage");
  if (!stage || !window.matchMedia || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return; // touch keeps scrolling and tap-to-flip
  var items = Array.prototype.slice.call(stage.querySelectorAll(".polaroid, img.sticker")), top = 5;
  items.forEach(function (el) {
    var x = 0, y = 0, sx, sy, box, limit, moved;
    el.classList.add("movable");
    el.draggable = false;
    el.addEventListener("dragstart", function (e) { e.preventDefault(); });
    el.addEventListener("pointerdown", function (e) {
      if (e.button) return;
      e.preventDefault();
      sx = e.clientX - x; sy = e.clientY - y; moved = false;
      var s = stage.getBoundingClientRect(), r = el.getBoundingClientRect();
      // how far it may go: its middle stays on the fridge scene
      limit = { l: x + s.left - (r.left + r.width / 2), r: x + s.right - (r.left + r.width / 2), t: y + s.top - (r.top + r.height / 2), b: y + s.bottom - (r.top + r.height / 2) };
      box = true;
      try { el.setPointerCapture(e.pointerId); } catch (err) {}
    });
    el.addEventListener("pointermove", function (e) {
      if (!box) return;
      var nx = Math.min(limit.r, Math.max(limit.l, e.clientX - sx)), ny = Math.min(limit.b, Math.max(limit.t, e.clientY - sy));
      if (!moved && Math.abs(nx - x) + Math.abs(ny - y) < 4) return;
      if (!moved) { moved = true; el.classList.add("dragging"); el.style.zIndex = ++top; }
      x = nx; y = ny; el.style.translate = x + "px " + y + "px";
    });
    function drop() { box = false; el.classList.remove("dragging"); }
    el.addEventListener("pointerup", drop);
    el.addEventListener("pointercancel", drop);
    window.addEventListener("resize", function () { x = y = 0; el.style.translate = ""; });
  });
}
