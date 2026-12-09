import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import './index.css';

// Register the service worker in one place for a minimal offline fallback.
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // Non-fatal: the site works without the offline fallback.
    });
  });
}

const root = document.getElementById('root')!;
const app = (
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

if (window.location.pathname === '/' && root.hasChildNodes() && import.meta.env.PROD) {
  hydrateRoot(root, app);
} else {
  root.replaceChildren();
  root.removeAttribute('data-prerendered');
  createRoot(root).render(app);
}
