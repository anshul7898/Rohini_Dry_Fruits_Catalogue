import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import rohiniLogo from '../assets/site/rohini-logo.webp';
import { categories, categoryCounts } from '../data/catalog';
import { MAIN_PHONE_TEL, TAGLINE } from '../config/site';
import { categoryPath } from '../utils/paths';
import useJump from '../hooks/useJump';
import Icon from './Icon';
import '../styles/Header.css';

/**
 * The shop website's header, as a catalogue: Shop Categories, Products, About
 * and Contact, with Search and Call in place of the cart and login.
 */
export default function Header() {
  const [showCatalogMenu, setShowCatalogMenu] = useState(false);
  const [showDrawer, setShowDrawer] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);
  const { pathname } = useLocation();
  const jump = useJump();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // A menu left open never follows the visitor to the next page.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setShowCatalogMenu(false);
    setShowDrawer(false);
  }

  useEffect(() => {
    if (!showCatalogMenu && !showDrawer) return undefined;
    const closeAll = () => {
      setShowCatalogMenu(false);
      setShowDrawer(false);
    };
    const onPointerDown = (e) => {
      if (!headerRef.current?.contains(e.target)) closeAll();
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeAll();
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [showCatalogMenu, showDrawer]);

  const navClass = ({ isActive }) => `nav-link${isActive ? ' nav-link--active' : ''}`;

  return (
    <header className={`header${scrolled ? ' header--scrolled' : ''}`} ref={headerRef}>
      <div className="header-top">
        <button
          type="button"
          className="header-burger"
          onClick={() => {
            setShowDrawer((v) => !v);
            setShowCatalogMenu(false);
          }}
          aria-label={showDrawer ? 'Close menu' : 'Open menu'}
          aria-expanded={showDrawer}
        >
          <Icon name={showDrawer ? 'close' : 'menu'} size={22} />
        </button>

        <Link className="header-brand" to="/" aria-label={`Rohini Dry Fruits ${TAGLINE}, home`}>
          <img src={rohiniLogo} alt="" className="header-logo" width="200" height="126" />
          <span className="header-text">
            <span className="header-title">
              <span className="header-title__main">Rohini</span>{' '}
              <span className="header-title__sub">Dry Fruits</span>
            </span>{' '}
            <span className="header-tagline">{TAGLINE}</span>
          </span>
        </Link>

        <nav className="header-nav" aria-label="Main">
          <div className="header-nav-item">
            <button
              type="button"
              onClick={() => setShowCatalogMenu((v) => !v)}
              className={`nav-link nav-link--catalog${showCatalogMenu ? ' nav-link--open' : ''}${pathname.startsWith('/categories/') ? ' nav-link--active' : ''}`}
              aria-expanded={showCatalogMenu}
              aria-haspopup="true"
            >
              <Icon name="grid" size={16} />
              Shop Categories
              <Icon name="chevron-down" size={14} className="nav-link__caret" />
            </button>
            {showCatalogMenu && (
              <div className="header-catalog-menu">
                <div className="header-catalog-menu__grid">
                  {categories.map((c) => (
                    <Link key={c.slug} className="header-catalog-card" to={categoryPath(c.slug)}>
                      <span className="header-catalog-card__emoji" aria-hidden="true">
                        {c.emoji}
                      </span>
                      <span className="header-catalog-card__text">
                        <span className="header-catalog-card__title">{c.name}</span>
                        <span className="header-catalog-card__count">{categoryCounts[c.slug]} items</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          <Link to="/" className="nav-link" onClick={jump('products')}>
            Products
          </Link>
          <NavLink to="/about/" className={navClass}>
            About
          </NavLink>
          <NavLink to="/contact/" className={navClass}>
            Contact
          </NavLink>
        </nav>

        <div className="header-actions">
          <Link className="header-cart-btn" to="/" onClick={jump('search')} aria-label="Search products">
            <Icon name="search" size={19} />
            <span className="header-cart-btn__label">Search</span>
          </Link>
          <a className="header-login-btn" href={`tel:${MAIN_PHONE_TEL}`} aria-label="Call the shop">
            <Icon name="phone" size={17} />
            <span className="header-login-btn__label">Call Us</span>
          </a>
        </div>
      </div>

      {showDrawer && (
        <div className="header-drawer">
          <div className="header-drawer__section">
            <span className="header-drawer__label">Shop</span>
            <Link className="header-drawer__item" to="/" onClick={jump('products', () => setShowDrawer(false))}>
              <Icon name="grid" size={18} />
              All Products
            </Link>
            {categories.map((c) => (
              <Link key={c.slug} className="header-drawer__item" to={categoryPath(c.slug)}>
                <span className="header-drawer__emoji" aria-hidden="true">
                  {c.emoji}
                </span>
                {c.name}
                <span className="header-drawer__count">{categoryCounts[c.slug]}</span>
              </Link>
            ))}
          </div>

          <div className="header-drawer__section">
            <span className="header-drawer__label">Explore</span>
            <Link className="header-drawer__item" to="/about/">
              <Icon name="leaf" size={18} />
              About Us
            </Link>
            <Link className="header-drawer__item" to="/contact/">
              <Icon name="phone" size={18} />
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
