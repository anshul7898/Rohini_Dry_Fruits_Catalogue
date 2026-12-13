import { Children, useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import '../styles/ProductRail.css';

/**
 * Horizontally scrolling shelf of cards with snap points and arrow buttons.
 * Arrows disable at either end; on touch screens the row is simply swiped.
 */
export default function ProductRail({ eyebrow, title, subtitle, children }) {
  const trackRef = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setAtStart(track.scrollLeft <= 4);
        setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 4);
      });
    };
    measure();
    track.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
    };
  }, []);

  const page = (direction) => {
    const track = trackRef.current;
    if (track) track.scrollBy({ left: direction * track.clientWidth * 0.85, behavior: 'smooth' });
  };

  return (
    <section className="prail" aria-label={title}>
      <div className="prail__head">
        <div className="prail__heading">
          {eyebrow && <span className="prail__eyebrow">{eyebrow}</span>}
          <h2 className="prail__title">{title}</h2>
          {subtitle && <p className="prail__subtitle">{subtitle}</p>}
        </div>
        <div className="prail__arrows">
          <button
            type="button"
            className="prail__arrow"
            onClick={() => page(-1)}
            disabled={atStart}
            aria-label="Show previous products"
          >
            <Icon name="chevron-left" size={18} />
          </button>
          <button
            type="button"
            className="prail__arrow"
            onClick={() => page(1)}
            disabled={atEnd}
            aria-label="Show more products"
          >
            <Icon name="chevron-right" size={18} />
          </button>
        </div>
      </div>
      <div className={`prail__viewport${atStart ? '' : ' prail__viewport--fade-start'}${atEnd ? '' : ' prail__viewport--fade-end'}`}>
        <div className="prail__track" ref={trackRef}>
          {Children.map(children, (child) => (
            <div className="prail__item">{child}</div>
          ))}
        </div>
      </div>
    </section>
  );
}
