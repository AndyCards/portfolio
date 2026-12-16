import { useEffect } from 'react';
import { initBehaviours } from './behaviours/index.js';

/** Wraps every page: starts the interactive behaviours once the page is on screen. */
export default function App({ children }) {
  useEffect(() => { initBehaviours(); }, []);
  return children;
}
