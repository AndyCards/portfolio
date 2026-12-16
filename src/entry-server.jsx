import { renderToString } from 'react-dom/server';
import Home from './pages/Home.jsx';
import Civio from './pages/Civio.jsx';
import Fetchr from './pages/Fetchr.jsx';
import Nestle from './pages/Nestle.jsx';
import Travello from './pages/Travello.jsx';
import NotFound from './pages/NotFound.jsx';
import App from './App.jsx';

const PAGES = { index: Home, civio: Civio, fetchr: Fetchr, nestle: Nestle, travello: Travello, '404': NotFound };

/** Renders one page to HTML (used by scripts/prerender.mjs at build time). */
export function render(name) {
  const Page = PAGES[name];
  return renderToString(<App><Page /></App>);
}
