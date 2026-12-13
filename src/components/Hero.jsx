import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import heroPistachio from '../assets/site/Pistachio.webp';
import heroPistachioPhone from '../assets/site/Pistachio-phone.webp';
import heroDates from '../assets/site/Dates.webp';
import heroDatesPhone from '../assets/site/Dates-phone.webp';
import heroApricot from '../assets/site/DriedApricots.webp';
import heroRaisins from '../assets/site/Raisins.webp';
import heroCranberry from '../assets/site/DryCranberry.webp';
import heroKiwi from '../assets/site/dryKiwi.webp';
import heroBlueberry from '../assets/site/DryBlueberry.webp';
import heroPineapple from '../assets/site/DryPinapple.webp';
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT, GOOGLE_REVIEWS_URL, TRUST_ITEMS } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useBrowserValue } from '../hooks/useHydrated';
import useJump from '../hooks/useJump';
import Icon from './Icon';

const HERO_INTERVAL_MS = 5000;

const subscribeLoad = (onChange) => {
  window.addEventListener('load', onChange);
  return () => window.removeEventListener('load', onChange);
};

// The shop website's own slides (its fallback when no banners are set).
const HERO_SLIDES = [
  { img: heroPistachio, phone: heroPistachioPhone, label: 'Premium Pistachios' },
  { img: heroDates, phone: heroDatesPhone, label: 'Medjool Dates' },
  { img: heroApricot, label: 'Sun-Dried Apricots' },
  { img: heroRaisins, label: 'Golden Raisins' },
  { img: heroCranberry, label: 'Dried Cranberries' },
  { img: heroKiwi, label: 'Dried Kiwi Slices' },
  { img: heroBlueberry, label: 'Dried Blueberries' },
  { img: heroPineapple, label: 'Dried Pineapple' },
];


export default function Hero() {
  const jump = useJump();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [pointerOver, setPointerOver] = useState(false);
  const [focusInside, setFocusInside] = useState(false);
  const reduced = usePrefersReducedMotion();
  const held = paused || pointerOver || focusInside;
  const total = HERO_SLIDES.length;

  // Photos load as their slide comes up (and the next one once the page has
  // loaded), not all eight at once.
  const [reached, setReached] = useState(() => new Set([0]));
  const pageLoaded = useBrowserValue(() => document.readyState === 'complete', false, subscribeLoad);
  const upNext = (index + 1) % total;
  if (!reached.has(index) || (pageLoaded && !reached.has(upNext))) {
    setReached(new Set([...reached, index, ...(pageLoaded ? [upNext] : [])]));
  }

  useEffect(() => {
    if (reduced || held) return undefined;
    const t = setTimeout(() => setIndex((i) => (i + 1) % total), HERO_INTERVAL_MS);
    return () => clearTimeout(t);
  }, [index, reduced, held, total]);

  const step = (delta) => setIndex((i) => (i + delta + total) % total);
  const touchX = useRef(null);

  return (
    <div
      className={`hero${held ? ' hero--held' : ''}`}
      style={{ '--hero-interval': `${HERO_INTERVAL_MS}ms` }}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured products"
      aria-live={held ? 'polite' : 'off'}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) >= 40) step(dx < 0 ? 1 : -1);
      }}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setPointerOver(true)}
      onPointerLeave={() => setPointerOver(false)}
      onFocus={(e) => {
        let keyboard = true;
        try {
          keyboard = e.target.matches(':focus-visible');
        } catch {
          /* older browser: treat focus as keyboard focus */
        }
        setFocusInside(keyboard);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocusInside(false);
      }}
    >
      {HERO_SLIDES.map((slide, i) => (
        <div
          key={slide.label}
          className={`hero-slide${i === index ? ' hero-slide--active' : ''}${reached.has(i) ? ' hero-slide--photo' : ''}`}
          style={
            reached.has(i)
              ? { '--hero-img': `url('${slide.img}')`, ...(slide.phone ? { '--hero-img-phone': `url('${slide.phone}')` } : {}) }
              : undefined
          }
        />
      ))}
      <div className="hero-overlay" />
      <div className="hero-content">
        <span className="hero-eyebrow hero-eyebrow--swap" key={index}>
          {HERO_SLIDES[index].label}
        </span>
        <h2>
          Nature&apos;s Best,
          <br />
          <span className="hero-accent">Handpicked Fresh</span>
        </h2>
        <p>Explore our range of handpicked dry fruits, nuts &amp; spices from trusted sources, in one catalogue.</p>
        <div className="hero-actions">
          <Link to="/" className="hero-btn" onClick={jump('products')}>
            Explore Products
          </Link>
          <Link to="/contact/" className="hero-btn-outline">
            Contact Us
          </Link>
        </div>
        <a className="hero-proof" href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer">
          <span className="hero-proof__stars" aria-hidden="true">
            {[1, 2, 3, 4, 5].map((n) => (
              <span key={n} className={n <= Math.round(GOOGLE_RATING) ? 'hero-proof__star--on' : undefined}>
                <Icon name="star" size={14} />
              </span>
            ))}
          </span>
          <span>
            <strong>{GOOGLE_RATING.toFixed(1)}</strong> on Google from {GOOGLE_REVIEW_COUNT} reviews
          </span>
          <span className="hero-proof__sep" aria-hidden="true" />
          <span className="hero-proof__extra">Trusted since 1991</span>
        </a>
      </div>
      <div className="hero-dots">
        {HERO_SLIDES.map((slide, i) => (
          <button
            key={slide.label}
            type="button"
            className={`hero-dot${i === index ? ' hero-dot--active' : ''}`}
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index ? 'true' : undefined}
          />
        ))}
        {!reduced && (
          <button
            type="button"
            className="hero-pause"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
          >
            <Icon name={paused ? 'play' : 'pause'} size={14} />
          </button>
        )}
      </div>
      <button type="button" className="hero-arrow hero-arrow--prev" onClick={() => step(-1)} aria-label="Previous slide">
        <Icon name="chevron-left" size={22} />
      </button>
      <button type="button" className="hero-arrow hero-arrow--next" onClick={() => step(1)} aria-label="Next slide">
        <Icon name="chevron-right" size={22} />
      </button>
      <div className="trust-bar" onTouchStart={(e) => e.stopPropagation()} onTouchEnd={(e) => e.stopPropagation()}>
        <div className="trust-bar-inner" tabIndex={0} role="region" aria-label="Why Rohini Dry Fruits">
          {TRUST_ITEMS.map((item) => (
            <span className="trust-item" key={item.label}>
              <span className="trust-icon">
                <Icon name={item.icon} size={20} />
              </span>
              <span className="trust-text">
                <span className="trust-text__label">{item.label}</span>
                <span className="trust-text__note">{item.note}</span>
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
