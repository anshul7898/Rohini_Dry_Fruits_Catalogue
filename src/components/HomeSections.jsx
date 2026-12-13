import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import Icon from './Icon';
import { useInView } from '../hooks/useInView';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { categories } from '../data/catalog';
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT, GOOGLE_REVIEWS_URL, GOOGLE_REVIEWS } from '../data/content';
import { FOUNDED_YEAR } from '../config/site';
import storyPistachio from '../assets/site/Pistachio-phone.webp';
import storyDates from '../assets/site/Dates-phone.webp';
import storyApricot from '../assets/site/DriedApricots.webp';
import '../styles/HomeSections.css';

const FOUNDED = FOUNDED_YEAR;

/** Counts up to `value` the first time it scrolls into view. */
function CountUp({ value, decimals = 0, duration = 1400 }) {
  const [element, setElement] = useState(null);
  const inView = useInView(element);
  const reduced = usePrefersReducedMotion();
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return undefined;
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      setShown(value * (1 - (1 - t) ** 3));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduced, value, duration]);

  return <span ref={setElement}>{(reduced ? value : shown).toFixed(decimals)}</span>;
}

function Stars({ rating, size = 14 }) {
  return (
    <span className="home-stars" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={`home-star${n <= Math.round(rating) ? ' home-star--on' : ''}`}>
          <Icon name="star" size={size} />
        </span>
      ))}
    </span>
  );
}

/** Espresso heritage band: who we are, in four numbers. */
export function HomeStory() {
  const years = __BUILD_YEAR__ - FOUNDED;
  const stats = [
    { value: years, suffix: '+', label: 'Years of trust' },
    { value: categories.length, suffix: '', label: 'Product families' },
    { value: GOOGLE_RATING, decimals: 1, suffix: '★', label: `Google rating, ${GOOGLE_REVIEW_COUNT} reviews` },
    { value: 100, suffix: '%', label: 'Natural, no additives' },
  ];

  return (
    <section className="home-story" aria-labelledby="home-story-title">
      <div className="home-story__inner">
        <Reveal className="home-story__media">
          <div className="home-story__mosaic">
            <img className="home-story__img home-story__img--tall" src={storyPistachio} alt="Premium pistachios" loading="lazy" decoding="async" />
            <img className="home-story__img" src={storyDates} alt="Medjool dates" loading="lazy" decoding="async" />
            <img className="home-story__img" src={storyApricot} alt="Sun-dried apricots" loading="lazy" decoding="async" />
          </div>
          <span className="home-story__seal" aria-hidden="true">
            <span className="home-story__seal-small">Since</span>
            <span className="home-story__seal-year">{FOUNDED}</span>
            <span className="home-story__seal-small">Nagpur</span>
          </span>
        </Reveal>

        <div className="home-story__copy">
          <Reveal>
            <span className="home-eyebrow home-eyebrow--light">Our story</span>
            <h2 id="home-story-title" className="home-story__title">
              Hand-sorted in Nagpur <em>since {FOUNDED}</em>
            </h2>
            <p className="home-story__text">
              What began as a single storefront in Maskasath, Itwari now brings
              the same sourcing and quality checks to every pack - nuts, dry
              fruits, seeds, whole spices and wellness staples, packed fresh.
            </p>
          </Reveal>

          {/* The reveal sits on a wrapper: the card's own hover transition
              would otherwise replace the reveal's opacity transition. */}
          <div className="home-story__stats">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 90}>
                <div className="home-story__stat">
                  <p className="home-story__stat-value">
                    <CountUp value={stat.value} decimals={stat.decimals} />
                    {stat.suffix}
                  </p>
                  <p className="home-story__stat-label">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="home-story__actions" delay={200}>
            <Link className="home-btn home-btn--gold" to="/about/">
              Read our story
              <Icon name="chevron-right" size={16} />
            </Link>
            <Link className="home-btn home-btn--ghost" to="/contact/">
              <Icon name="phone" size={15} />
              Talk to us
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/**
 * Google reviews on a slow marquee. Pauses on hover/focus; under reduced
 * motion it becomes a plain swipeable row with the duplicate copy hidden.
 */
export function HomeReviews() {
  const loop = [...GOOGLE_REVIEWS, ...GOOGLE_REVIEWS];
  return (
    <section className="home-reviews" aria-labelledby="home-reviews-title">
      <Reveal className="home-reviews__head">
        <span className="home-eyebrow">Google reviews</span>
        <h2 id="home-reviews-title" className="home-section-title">
          Loved by our customers
        </h2>
        <div className="home-reviews__summary">
          <span className="home-reviews__score">{GOOGLE_RATING.toFixed(1)}</span>
          <span className="home-reviews__summary-meta">
            <Stars rating={GOOGLE_RATING} size={16} />
            <span>Based on {GOOGLE_REVIEW_COUNT} Google reviews</span>
          </span>
          <a className="home-reviews__link" href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer">
            See all on Google
            <Icon name="chevron-right" size={15} />
          </a>
        </div>
      </Reveal>

      {/* Under reduced motion this row scrolls sideways by hand. A scrolling
          area with nothing to tab to cannot be reached from the keyboard, so
          it takes focus itself (arrow keys then scroll it; in the moving
          version focus simply pauses it). */}
      <div className="home-reviews__viewport" role="group" aria-label="Google reviews" tabIndex={0}>
        <ul className="home-reviews__track">
          {loop.map((review, i) => {
            const duplicate = i >= GOOGLE_REVIEWS.length;
            return (
              <li
                key={`${review.name}-${i}`}
                className={`home-review${duplicate ? ' home-review--dup' : ''}`}
                aria-hidden={duplicate || undefined}
              >
                <span className="home-review__quote" aria-hidden="true">
                  <Icon name="quote" size={22} />
                </span>
                <Stars rating={review.rating} />
                <p className="home-review__text">{review.text}</p>
                <div className="home-review__author">
                  <span className="home-review__avatar" aria-hidden="true">
                    {review.name[0]}
                  </span>
                  <span>
                    <span className="home-review__name">{review.name}</span>
                    <span className="home-review__meta">{review.meta}</span>
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
