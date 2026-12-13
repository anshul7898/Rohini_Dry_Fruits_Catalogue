import { useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import useModalBehavior from '../hooks/useModalBehavior';
import { categories } from '../data/catalog';
import { MAIN_PHONE_TEL } from '../config/site';
import { categoryPath } from '../utils/paths';
import useJump from '../hooks/useJump';
import Icon from './Icon';
import '../styles/MobileBottomNav.css';

function Sheet({ open, title, onClose, children }) {
  const sheetRef = useRef(null);
  useModalBehavior(open, onClose, sheetRef);
  return (
    <div className={`mbn-sheet${open ? ' mbn-sheet--open' : ''}`} inert={!open} aria-hidden={!open}>
      <div className="mbn-sheet__scrim" onClick={onClose} />
      <div className="mbn-sheet__panel" role="dialog" aria-modal="true" aria-label={title} ref={sheetRef}>
        <span className="mbn-sheet__grip" aria-hidden="true" />
        <div className="mbn-sheet__head">
          <p className="mbn-sheet__title">{title}</p>
          <button type="button" className="mbn-sheet__close" onClick={onClose} aria-label={`Close ${title}`}>
            <Icon name="close" size={17} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

/**
 * Phone-only tab bar (hidden above 768px by its CSS): Home, Categories,
 * Products, Search and Call.
 */
export default function MobileBottomNav() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const jump = useJump();
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }
  const close = () => setOpen(false);
  const tabClass = (active) => `mbn-tab${active ? ' mbn-tab--active' : ''}`;

  return (
    <>
      <nav className="mbn" aria-label="Quick navigation">
        <Link className={tabClass(pathname === '/' && !open)} to="/" aria-current={pathname === '/' ? 'page' : undefined}>
          <Icon name="home" size={22} />
          <span>Home</span>
        </Link>
        <button
          type="button"
          className={tabClass(open || pathname.startsWith('/categories/'))}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
        >
          <Icon name="grid" size={22} />
          <span>Categories</span>
        </button>
        <Link className={tabClass(false)} to="/" onClick={jump('products')}>
          <Icon name="layers" size={22} />
          <span>Products</span>
        </Link>
        <Link className={tabClass(false)} to="/" onClick={jump('search')} aria-label="Search products">
          <Icon name="search" size={22} />
          <span>Search</span>
        </Link>
        <a className={tabClass(false)} href={`tel:${MAIN_PHONE_TEL}`} aria-label="Call the shop">
          <Icon name="phone" size={22} />
          <span>Call</span>
        </a>
      </nav>

      <Sheet open={open} title="Shop by category" onClose={close}>
        <div className="mbn-cats">
          <Link className="mbn-cat mbn-cat--all" to="/" onClick={jump('products', close)}>
            <span className="mbn-cat__emoji">
              <Icon name="grid" size={18} />
            </span>
            <span className="mbn-cat__label">All Products</span>
          </Link>
          {categories.map((c) => (
            <Link key={c.slug} className="mbn-cat" to={categoryPath(c.slug)} onClick={close}>
              <span className="mbn-cat__emoji" aria-hidden="true">
                {c.emoji}
              </span>
              <span className="mbn-cat__label">{c.name}</span>
            </Link>
          ))}
        </div>
      </Sheet>
    </>
  );
}
