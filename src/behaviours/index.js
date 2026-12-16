// All the page behaviour (everything that is not plain markup). Each module is the original, unchanged script block
// wrapped in an init function; it looks for its own markup and quietly does nothing when that markup is not on the page.
// The site is built as separate pages (no client-side routing), so each page runs this once and never unmounts.
import copyAndLightbox from './copyAndLightbox.js';
import dotField from './dotField.js';
import spotifyEmbed from './spotifyEmbed.js';
import heroCursor from './heroCursor.js';
import mobileNav from './mobileNav.js';
import laptopStickers from './laptopStickers.js';
import polaroids from './polaroids.js';
import videos from './videos.js';
import civioZoom from './civioZoom.js';
import civioScrollSync from './civioScrollSync.js';
import civioBoardZoom from './civioBoardZoom.js';
import surprises from './surprises.js';

let started = false;

export function initBehaviours() {
  if (started) return; // React may run effects twice in development; the scripts must run once
  started = true;
  copyAndLightbox();
  dotField();
  spotifyEmbed();
  heroCursor();
  mobileNav();
  laptopStickers();
  polaroids();
  videos();
  civioZoom();
  civioScrollSync();
  civioBoardZoom();
  surprises();
  // the live Spotify card is optional: it only loads when <meta name="spotify-client-id"> has a value
  const id = document.querySelector('meta[name="spotify-client-id"]')?.content;
  if (id) import('./spotifyLive.js').then(m => m.default());
}
