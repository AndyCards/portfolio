/* 6. Footer laptop stickers: each one floats on its own organic path and bumps into the others and the lid's
   edges like loose magnets. Positions are offsets from each sticker's laid-out spot (so the layout, sizes and
   the scroll-in "slap" are untouched); collisions use the stickers' real sizes, with a soft rebound,
   a squash-and-stretch along the impact axis and a rotational wobble. Skipped under reduced motion.
   Key constants: BASE_W (the 387px design width everything scales from), INSET (collision box pulled in 8% so
   transparent margins do not count), TRAITS (per-sticker speed/wander/turn/spin/softness).
   Test hooks (keep): laptop.__physStep(dt) advances the simulation, laptop.__phys holds the state, laptop.__hits counts
   sticker-sticker collisions. Randomness (heading, phase, wobble sign) is intentional. Runs only while visible. */
export default function laptopStickers() {
  var laptop = document.querySelector(".laptop");
  if (!laptop) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var els = Array.prototype.slice.call(laptop.querySelectorAll(".sticker"));
  if (els.length < 2) return;

  /* per-sticker character: speed, how much it wanders, how often it changes heading, spin, softness */
  var TRAITS = [
    { speed: 1.00, wander: 1.0, turn: [7, 13],  spin: 3.0, soft: 1.15 },  // deck-chair cat: lazy, rolls about
    { speed: 0.80, wander: 0.7, turn: [11, 19], spin: 1.6, soft: 0.85 },  // cat on log: slow drifter
    { speed: 1.25, wander: 1.4, turn: [5, 9],   spin: 4.2, soft: 1.0 },   // astronaut: floats, changes course
    { speed: 0.95, wander: 0.9, turn: [8, 15],  spin: 2.2, soft: 0.7 }    // tag: steady, stiff
  ];
  var BASE_W = 387, INSET = 0.08;
  var W = 0, H = 0, S = 1, running = false, last = 0, t = 0;
  var P = els.map(function (el, i) {
    var tr = TRAITS[i % TRAITS.length];
    return { el: el, tr: tr, bx: 0, by: 0, w: 0, h: 0, dx: 0, dy: 0, vx: 0, vy: 0, m: 1,
             th: 0, om: 0, ph: Math.random() * 6.28, f1: 0.17 + Math.random() * 0.12, f2: 0.13 + Math.random() * 0.12,
             rf: 0.1 + Math.random() * 0.08, q: 0, qd: 0, qa: 0, next: 0 };
  });

  function rnd(a, b) { return a + Math.random() * (b - a); }

  function measure(first) {
    var nW = laptop.offsetWidth, nH = laptop.offsetHeight;
    if (!nW || !nH) return false;
    var k = W ? nW / W : 1;
    W = nW; H = nH; S = W / BASE_W;
    P.forEach(function (p) {
      p.bx = p.el.offsetLeft; p.by = p.el.offsetTop; p.w = p.el.offsetWidth; p.h = p.el.offsetHeight;
      p.m = p.w * p.h / 4000;
      if (first) {
        var a = rnd(0, 6.28), v = 13 * S * p.tr.speed;
        p.vx = Math.cos(a) * v; p.vy = Math.sin(a) * v;
        p.next = rnd(p.tr.turn[0], p.tr.turn[1]);
      } else { p.dx *= k; p.dy *= k; p.vx *= k; p.vy *= k; }
    });
    return true;
  }

  function hit(p) { // collision box: the sticker's box, pulled in a little so the transparent margin doesn't count
    var ix = p.w * INSET, iy = p.h * INSET;
    return { l: p.bx + p.dx + ix, t: p.by + p.dy + iy, r: p.bx + p.dx + p.w - ix, b: p.by + p.dy + p.h - iy };
  }

  /* Keep the whole sticker on the lid. Half extents of the box as drawn (tilted by p.th, stretched by the squash p.q);
     returns how far it sticks out on each axis (negative = past the left / top edge, positive = past the right / bottom). */
  function outside(p) {
    var a = Math.abs(p.th) * 0.0174533, c = Math.cos(a), s = Math.sin(a), grow = 1 + Math.max(0.16 * p.q, -0.26 * p.q, 0);
    var ex = (p.w * c + p.h * s) / 2 * grow, ey = (p.w * s + p.h * c) / 2 * grow;
    var cx = p.bx + p.dx + p.w / 2, cy = p.by + p.dy + p.h / 2;
    return { x: cx - ex < 0 ? cx - ex : (cx + ex > W ? cx + ex - W : 0),
             y: cy - ey < 0 ? cy - ey : (cy + ey > H ? cy + ey - H : 0) };
  }

  function kick(p, nx, ny, imp, wob) { // squash along the impact axis (+ stretch across it), then a wobble
    p.qa = Math.atan2(ny, nx);
    p.qd += 2.2 * imp * p.tr.soft;
    p.om += (Math.random() < 0.5 ? -1 : 1) * (10 + Math.random() * 14) * imp * wob / Math.sqrt(p.m + 0.4);
  }

  function step(dt) {
    t += dt;
    var vref = 15 * S, i, j, p, q;
    for (i = 0; i < P.length; i++) {
      p = P[i];
      if (p.held) { // in the visitor's hand: it goes where the pointer puts it, kept on the lid
        p.vx *= 0.9; p.vy *= 0.9;
        var oh = outside(p); p.dx -= oh.x; p.dy -= oh.y;
        continue;
      }
      // organic steering: two slow sine "winds", an occasional change of heading, speed eased toward its target
      var wa = p.tr.wander * 3.4 * S;
      p.vx += Math.cos(t * p.f1 * 6.28 + p.ph) * wa * dt;
      p.vy += Math.sin(t * p.f2 * 6.28 + p.ph * 1.7) * wa * dt;
      if (t > p.next) {
        var sp0 = Math.hypot(p.vx, p.vy) || 1, ang = Math.atan2(p.vy, p.vx) + rnd(-0.9, 0.9);
        p.vx = Math.cos(ang) * sp0; p.vy = Math.sin(ang) * sp0;
        p.next = t + rnd(p.tr.turn[0], p.tr.turn[1]);
      }
      var sp = Math.hypot(p.vx, p.vy) || 0.001, target = 13 * S * p.tr.speed, k = 1 + (target / sp - 1) * Math.min(1, dt * 0.6);
      p.vx *= k; p.vy *= k;
      p.dx += p.vx * dt; p.dy += p.vy * dt;
      // lid edges
      var o = outside(p), e = 0.55;
      if (o.x) { p.dx -= o.x; if (p.vx * o.x > 0) { kick(p, 1, 0, Math.min(1, Math.abs(p.vx) / vref + 0.3) * 0.6, 0.6); p.vx = -p.vx * e; } }
      if (o.y) { p.dy -= o.y; if (p.vy * o.y > 0) { kick(p, 0, 1, Math.min(1, Math.abs(p.vy) / vref + 0.3) * 0.6, 0.6); p.vy = -p.vy * e; } }
    }
    // sticker vs sticker
    for (i = 0; i < P.length; i++) for (j = i + 1; j < P.length; j++) {
      p = P[i]; q = P[j];
      var a = hit(p), b = hit(q);
      var ox = Math.min(a.r, b.r) - Math.max(a.l, b.l), oy = Math.min(a.b, b.b) - Math.max(a.t, b.t);
      if (ox <= 0 || oy <= 0) continue;
      var nx, ny, pen;
      if (ox < oy) { pen = ox; nx = ((a.l + a.r) < (b.l + b.r)) ? 1 : -1; ny = 0; }
      else { pen = oy; ny = ((a.t + a.b) < (b.t + b.b)) ? 1 : -1; nx = 0; }
      var tw = rnd(-0.3, 0.3), c = Math.cos(tw), s = Math.sin(tw), mx = nx * c - ny * s, my = nx * s + ny * c; // slightly off-axis bounce
      var im = p.held ? 0 : 1 / p.m, jm = q.held ? 0 : 1 / q.m, sum = im + jm, sep = pen + 0.6; // a held sticker shoves, it is not shoved
      if (!sum) continue;
      p.dx -= mx * sep * im / sum; p.dy -= my * sep * im / sum;      // push apart, the lighter one moves more
      q.dx += mx * sep * jm / sum; q.dy += my * sep * jm / sum;
      var vn = (q.vx - p.vx) * mx + (q.vy - p.vy) * my;            // closing speed along the normal (<0 = approaching)
      var closing = Math.max(0, -vn);
      var J = (1 + 0.35) * closing / sum, minOut = 4 * S;           // elastic rebound, and always at least a gentle push apart
      if (closing < minOut) J += (minOut - closing) / sum * 0.6;
      p.vx -= J * im * mx; p.vy -= J * im * my;
      q.vx += J * jm * mx; q.vy += J * jm * my;
      var imp = Math.min(1, closing / vref + 0.35);
      kick(p, mx, my, imp, 1); kick(q, -mx, -my, imp * 0.9, 1);
      laptop.__hits = (laptop.__hits || 0) + 1;
    }
    // render: spring-back for squash and wobble, slow baseline roll
    for (i = 0; i < P.length; i++) {
      p = P[i];
      p.qd += (-170 * p.q - 16 * p.qd) * dt; p.q += p.qd * dt;
      var base = Math.sin(t * p.rf * 6.28 + p.ph) * p.tr.spin;
      p.om += (-30 * (p.th - base) - 8 * p.om) * dt; p.th += p.om * dt;
      var o2 = outside(p); p.dx -= o2.x; p.dy -= o2.y;
      var qa = p.qa * 57.2958;
      var sa = 1 - 0.26 * p.q, sb = 1 + 0.16 * p.q;
      p.el.style.transform = "translate(" + p.dx.toFixed(2) + "px," + p.dy.toFixed(2) + "px) rotate(" + p.th.toFixed(2) + "deg) " +
        "rotate(" + qa.toFixed(1) + "deg) scale(" + sa.toFixed(3) + "," + sb.toFixed(3) + ") rotate(" + (-qa).toFixed(1) + "deg)";
    }
  }

  /* grab a sticker and throw it: it keeps the throw's speed, then eases back to its own drifting pace */
  P.forEach(function (p) {
    var el = p.el, ox = 0, oy = 0, lx = 0, ly = 0, lt = 0;
    el.style.cursor = "grab"; el.style.touchAction = "none"; el.draggable = false;
    el.addEventListener("pointerdown", function (e) {
      if (e.button) return;
      e.preventDefault();
      p.held = true; ox = e.clientX - p.dx; oy = e.clientY - p.dy; lx = e.clientX; ly = e.clientY; lt = e.timeStamp;
      p.vx = p.vy = 0;
      el.style.cursor = "grabbing"; el.style.zIndex = 4;
      try { el.setPointerCapture(e.pointerId); } catch (err) {}
      start();
    });
    el.addEventListener("pointermove", function (e) {
      if (!p.held) return;
      var dt = Math.max(8, e.timeStamp - lt) / 1000;
      p.vx = (e.clientX - lx) / dt; p.vy = (e.clientY - ly) / dt; lx = e.clientX; ly = e.clientY; lt = e.timeStamp;
      p.dx = e.clientX - ox; p.dy = e.clientY - oy;
    });
    function drop(e) {
      if (!p.held) return;
      p.held = false; el.style.cursor = "grab"; el.style.zIndex = "";
      var sp = Math.hypot(p.vx, p.vy), max = 420 * S;
      if (e.timeStamp - lt > 120) { p.vx = p.vy = 0; }              // held still before letting go: no throw
      else if (sp > max) { p.vx *= max / sp; p.vy *= max / sp; }
    }
    el.addEventListener("pointerup", drop);
    el.addEventListener("pointercancel", drop);
  });

  function frame(now) {
    if (!running) return;
    var dt = Math.min(0.033, (now - last) / 1000 || 0.016);
    last = now;
    step(dt * 0.5); step(dt * 0.5); // two sub-steps keep the collision response stable
    requestAnimationFrame(frame);
  }
  function start() { if (running || document.hidden) return; running = true; last = performance.now(); requestAnimationFrame(frame); }
  function stop() { running = false; }

  if (!measure(true)) return;
  els.forEach(function (el) { if (!el.complete) el.addEventListener("load", function () { measure(false); }); });
  laptop.classList.add("phys"); // marker class: tells the page the physics script is in charge (no CSS rule depends on it)
  laptop.__physStep = step;     // test hook
  laptop.__phys = P;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en) { en[0].isIntersecting ? start() : stop(); }).observe(laptop);
  } else start();
  document.addEventListener("visibilitychange", function () { document.hidden ? stop() : start(); });
  if ("ResizeObserver" in window) new ResizeObserver(function () { measure(false); }).observe(laptop);
}
