import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/cormorant-garamond/wght.css';
import '@fontsource-variable/cormorant-garamond/wght-italic.css';
import '@fontsource-variable/jost/wght.css';
import App from './App.jsx';
import './styles.css';

const lang = window.location.pathname.startsWith('/en') ? 'en' : 'pt';
const root = document.getElementById('root');
const app = (
  <StrictMode>
    <App lang={lang} />
  </StrictMode>
);

// Built pages arrive already rendered; the dev server sends an empty page.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
