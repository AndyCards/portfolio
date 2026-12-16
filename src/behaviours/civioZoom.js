/* Civio case page: the screen rows with callout notes are laid out at the Framer page's 1440px geometry and scaled with the window
   (CSS zoom via --cvz) so the arrows and notes stay attached to their screens on laptops and tablets. */
export default function civioZoom() {
  if (!document.querySelector(".cv-ann")) return;
  function set() {
    var z = Math.min(1, window.innerWidth / 1440);
    document.documentElement.style.setProperty("--cvz", z.toFixed(4));
  }
  set();
  window.addEventListener("resize", set);
}
