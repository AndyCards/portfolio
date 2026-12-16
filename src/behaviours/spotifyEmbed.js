/* 3. Spotify embed on the vinyl: the iframe's src is set on first hover (or keyboard focus) only, so nothing from
   Spotify is requested until it is wanted. Below 1280px wide CSS hides the card entirely. */
export default function spotifyEmbed() {
  var vinyl = document.querySelector(".dec.d2");
  var frame = vinyl && vinyl.querySelector("iframe[data-src]");
  if (!frame) return;
  function load() {
    if (frame.getAttribute("src")) return;
    frame.setAttribute("src", frame.getAttribute("data-src"));
  }
  vinyl.addEventListener("pointerenter", load, { once: true });
  vinyl.addEventListener("focusin", load, { once: true });
}
