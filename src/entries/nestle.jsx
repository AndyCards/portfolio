import { createRoot, hydrateRoot } from 'react-dom/client';
import '../styles/main.css';
import Nestle from '../pages/Nestle.jsx';
import App from '../App.jsx';

const root = document.getElementById('root');
const page = <App><Nestle /></App>;
// In the built site the page is already rendered into #root, so React attaches to it (hydrate). In development the
// root is empty, so it renders from scratch.
if (root.childElementCount) hydrateRoot(root, page);
else createRoot(root).render(page);
