import { useEffect, useRef } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import MobileBottomNav from './components/MobileBottomNav';
import WhatsAppButton from './components/WhatsAppButton';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductPage from './pages/ProductPage';
import CategoryPage from './pages/CategoryPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import LegalPage from './pages/LegalPage';
import NotFoundPage from './pages/NotFoundPage';
import { ANNOUNCEMENTS } from './data/content';
import { usePointerEffects } from './hooks/usePointerEffects';
import './styles/App.css';
import './styles/effects.css';
import './styles/ShopTheme.css';
import './styles/catalogue.css';

export default function App() {
  const { pathname, hash } = useLocation();
  const mainRef = useRef(null);
  usePointerEffects(true);

  // A new page starts at the top (a link to a section on it goes there).
  const lastPath = useRef(pathname);
  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    if (!hash) window.scrollTo(0, 0);
    if (mainRef.current?.animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      mainRef.current.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], {
        duration: 380,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      });
    }
  }, [pathname, hash]);

  // Photos that finished loading before the page came alive show at once.
  useEffect(() => {
    document.querySelectorAll('img.rdf-photo:not(.is-loaded)').forEach((img) => {
      if (img.complete && img.naturalWidth) img.classList.add('is-loaded');
    });
  }, [pathname]);

  return (
    <div className="app app--has-bottom-nav">
      <div className="scroll-progress" aria-hidden="true" />
      <div className="announcement-bar">
        <div className="announcement-bar-track">
          {[0, 1].map((copy) => (
            <span className="announcement-bar-text" key={copy} aria-hidden={copy === 1 ? 'true' : undefined}>
              {ANNOUNCEMENTS.map((text) => (
                <span className="announcement-bar-item" key={text}>
                  {text}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
      <Header />
      <main ref={mainRef} id="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products/" element={<ProductsPage />} />
          <Route path="/products/:slug/" element={<ProductPage />} />
          <Route path="/categories/:slug/" element={<CategoryPage />} />
          <Route path="/about/" element={<AboutPage />} />
          <Route path="/contact/" element={<ContactPage />} />
          <Route path="/privacy-policy/" element={<LegalPage kind="privacy" />} />
          <Route path="/terms-and-conditions/" element={<LegalPage kind="terms" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
      <MobileBottomNav />
    </div>
  );
}
