/* 7. Fridge polaroids: on touch screens (no hover) a tap flips the photo to show where it was taken, and a second
   tap flips it back (the .flipped class is styled in CSS; on hover devices the CSS :hover flip is used instead).
   They are also focusable (role=button, aria-pressed), so Enter/Space does the same from a keyboard. */
export default function polaroids() {
  var cards = document.querySelectorAll(".polaroid");
  if (!cards.length) return;
  var touch = window.matchMedia && window.matchMedia("(hover: none)");
  Array.prototype.forEach.call(cards, function (c) {
    c.setAttribute("tabindex", "0");
    c.setAttribute("role", "button");
    c.setAttribute("aria-pressed", "false");
    var cap = c.querySelector("figcaption");
    c.setAttribute("aria-label", (cap ? cap.textContent + ". " : "") + "Show where this was taken");
    function toggle() { c.setAttribute("aria-pressed", c.classList.toggle("flipped") ? "true" : "false"); }
    c.addEventListener("click", function () { if (touch && touch.matches) toggle(); });
    c.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
    });
  });
}
