/* 5. Mobile navigation: under 760px the three links and the Copy Email button live in a
   dropdown opened by a hamburger. The same button element is moved (not duplicated), so its
   copy behaviour and animation carry over; it goes back to the bar on wider screens.
   Closing: tap the hamburger again, tap a link, tap outside, or press Escape (focus returns to the toggle).
   The 760px threshold must match the CSS mobile breakpoint. */
export default function mobileNav() {
  var nav = document.querySelector(".home-nav");
  var toggle = document.getElementById("navToggle");
  var panel = document.getElementById("navLinks");
  var copy = document.getElementById("copyEmail");
  if (!nav || !toggle || !panel || !copy) return;
  var mq = window.matchMedia("(max-width: 760px)");

  function setOpen(open) {
    nav.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  function place() {
    if (mq.matches) {
      if (copy.parentNode !== panel) panel.appendChild(copy);
    } else {
      if (copy.parentNode === panel) nav.insertBefore(copy, toggle);
      setOpen(false);
    }
  }
  toggle.addEventListener("click", function (e) {
    e.stopPropagation();
    setOpen(!nav.classList.contains("menu-open"));
  });
  panel.addEventListener("click", function (e) {
    if (e.target.closest("a")) setOpen(false);
  });
  document.addEventListener("click", function (e) {
    if (nav.classList.contains("menu-open") && !nav.contains(e.target)) setOpen(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("menu-open")) { setOpen(false); toggle.focus(); }
  });
  if (mq.addEventListener) mq.addEventListener("change", place); else mq.addListener(place);
  window.addEventListener("resize", place); // idempotent; also covers engines that skip the media-query event
  place();
}
