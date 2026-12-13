import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './styles/index.css';
import './styles/base.css';
import './styles/closeButtons.css';
import App from './App.jsx';
import { ROUTER_BASENAME } from './config/site';

const root = document.getElementById('root');
const app = (
  <StrictMode>
    <BrowserRouter basename={ROUTER_BASENAME}>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Built pages arrive already drawn (scripts/prerender.mjs); the dev server's do not.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
