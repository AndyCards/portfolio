/* 2. Dot field behind the fridge: a grid of dots (SPACING px apart, DOT_R radius) that scatters away from the
   cursor (PUSH_R reach, PUSH strength) and springs back (STIFF spring, DAMP friction), tinting white -> green
   while displaced. Canvas keeps it to one paint per frame; the loop idles once every dot is at rest and the
   pointer has left. Pointer events only (no keyboard role: purely decorative). Skipped under reduced motion,
   where CSS hides the canvas and the section keeps its plain background. */
export default function dotField() {
  var canvas = document.querySelector(".dot-field");
  if (!canvas || !canvas.getContext) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var section = canvas.parentElement;
  var ctx = canvas.getContext("2d");
  var SPACING = 55, DOT_R = 1.7; // desktop values (measured); phones get a tighter grid, see build()
  var BASE_RGB = [255, 255, 255], TINT_RGB = [74, 152, 120]; // white -> green when displaced (sampled from the reference)
  var PUSH_R = 135, // phones: 110 (see build())
       PUSH = 2.2, STIFF = 0.06, DAMP = 0.82;
  var dots = [], px = -9999, py = -9999, raf = null, w = 0, h = 0;

  function build() {
    var rect = section.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = rect.width; h = rect.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    dots = [];
    // phones: a tighter, finer grid (28px apart, slightly smaller dots, shorter reach) so the field reads as a dense dot texture
    var phone = w <= 760;
    SPACING = phone ? 28 : 55; DOT_R = phone ? 1.3 : 1.7; PUSH_R = phone ? 110 : 135;
    var ox = (w % SPACING) / 2, oy = (h % SPACING) / 2;
    for (var y = oy; y <= h; y += SPACING) {
      for (var x = ox; x <= w; x += SPACING) {
        dots.push({ hx: x, hy: y, x: x, y: y, vx: 0, vy: 0 });
      }
    }
    draw();
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (var i = 0; i < dots.length; i++) {
      var d = dots[i];
      var disp = Math.min(1, Math.hypot(d.x - d.hx, d.y - d.hy) / 14);
      var r = BASE_RGB[0] + (TINT_RGB[0] - BASE_RGB[0]) * disp;
      var g = BASE_RGB[1] + (TINT_RGB[1] - BASE_RGB[1]) * disp;
      var b = BASE_RGB[2] + (TINT_RGB[2] - BASE_RGB[2]) * disp;
      var a = 0.3 + disp * 0.6;
      ctx.fillStyle = "rgba(" + (r | 0) + "," + (g | 0) + "," + (b | 0) + "," + a.toFixed(2) + ")";
      ctx.beginPath();
      ctx.arc(d.x, d.y, DOT_R + disp * 0.9, 0, 6.283185);
      ctx.fill();
    }
  }

  function step() {
    var moving = false;
    for (var i = 0; i < dots.length; i++) {
      var d = dots[i];
      var dx = d.x - px, dy = d.y - py;
      var dist = Math.sqrt(dx * dx + dy * dy) || 0.0001;
      if (dist < PUSH_R) {
        var f = (1 - dist / PUSH_R) * PUSH;
        d.vx += (dx / dist) * f;
        d.vy += (dy / dist) * f;
      }
      d.vx = (d.vx + (d.hx - d.x) * STIFF) * DAMP;
      d.vy = (d.vy + (d.hy - d.y) * STIFF) * DAMP;
      d.x += d.vx;
      d.y += d.vy;
      if (!moving && (Math.abs(d.vx) > 0.02 || Math.abs(d.vy) > 0.02 ||
          Math.abs(d.x - d.hx) > 0.2 || Math.abs(d.y - d.hy) > 0.2)) moving = true;
    }
    draw();
    if (moving || px > -9000) raf = requestAnimationFrame(step);
    else raf = null;
  }

  function kick() { if (!raf) raf = requestAnimationFrame(step); }

  section.addEventListener("pointermove", function (e) {
    var rect = section.getBoundingClientRect();
    px = e.clientX - rect.left;
    py = e.clientY - rect.top;
    kick();
  });
  /* Touch: the browser cancels pointer events as soon as a finger starts scrolling the page, so touchstart / touchmove (which keep firing
     while the page scrolls) drive the dots instead. A tap or a drag across the field scatters them; lifting the finger lets them spring back.
     Listeners are passive, so scrolling is never blocked. */
  function touchAt(e) {
    var t = e.touches && e.touches[0];
    if (!t) return;
    var rect = section.getBoundingClientRect();
    px = t.clientX - rect.left;
    py = t.clientY - rect.top;
    kick();
  }
  function touchEnd() { px = -9999; py = -9999; kick(); }
  section.addEventListener("touchstart", touchAt, { passive: true });
  section.addEventListener("touchmove", touchAt, { passive: true });
  section.addEventListener("touchend", touchEnd, { passive: true });
  section.addEventListener("touchcancel", touchEnd, { passive: true });
  section.addEventListener("pointerleave", function () {
    px = -9999; py = -9999;
    kick();
  });

  if (window.ResizeObserver) new ResizeObserver(build).observe(section);
  else window.addEventListener("resize", build);
  build();
}
