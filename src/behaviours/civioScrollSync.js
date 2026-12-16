/* Civio, phones: a row of screens and the row of notes right under it scroll together (each note stays under its screen).
   Whichever strip the finger is on is the driver; the other one just follows it, so the two can never fight each other (or the scroll snapping). */
export default function civioScrollSync() {
  var rows = document.querySelectorAll(".cv-gnotes");
  Array.prototype.forEach.call(rows, function (notes) {
    var shots = notes.previousElementSibling;
    if (!shots || !shots.classList.contains("shots")) return;
    var driver = null, timer = 0;
    function link(a, b) {
      a.addEventListener("scroll", function () {
        if (driver && driver !== a) return;          // this scroll was caused by following the other strip
        driver = a;
        if (b.scrollLeft !== a.scrollLeft) b.scrollLeft = a.scrollLeft;
        clearTimeout(timer);
        timer = setTimeout(function () { driver = null; }, 160); // scrolling (and its momentum / snap) has settled
      }, { passive: true });
    }
    link(shots, notes); link(notes, shots);
  });
}
