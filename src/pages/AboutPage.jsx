import { Link } from 'react-router-dom';
import Seo from '../seo/Seo';
import { categories } from '../data/catalog';
import { ABOUT, GOOGLE_RATING, GOOGLE_REVIEW_COUNT, GOOGLE_REVIEWS, GOOGLE_REVIEWS_URL } from '../data/content';
import { FOUNDED_YEAR } from '../config/site';
import { categoryPath } from '../utils/paths';
import useJump from '../hooks/useJump';
import Icon from '../components/Icon';
import Reveal from '../components/Reveal';
import '../styles/AboutPage.css';

function Stars({ rating }) {
  return (
    <span className="abt-stars" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Icon key={i} name="star" size={14} className={i < rating ? 'abt-star abt-star--filled' : 'abt-star'} />
      ))}
    </span>
  );
}

export default function AboutPage() {
  const jump = useJump();
  const years = __BUILD_YEAR__ - FOUNDED_YEAR;
  return (
    <div className="abt-page">
      <Seo
        title="About Us"
        description="Rohini Traders has sourced and sold dry fruits, nuts and whole spices from Itwari, Nagpur since 1991. Our story, our promise and what customers say."
        path="/about/"
      />
      <div className="abt-header">
        <Link className="abt-back-btn" to="/">
          <Icon name="arrow-left" size={18} />
          Home
        </Link>
        <h1 className="abt-title">About Us</h1>
      </div>

      <section className="abt-hero">
        <span className="abt-hero-mark" aria-hidden="true">
          <Icon name="leaf" size={24} />
        </span>
        <h2 className="abt-hero-title">Rohini Traders</h2>
        <span className="abt-hero-rule" aria-hidden="true" />
        <p className="abt-hero-sub">{ABOUT.intro}</p>
      </section>

      <div className="abt-stats">
        <div className="abt-stat">
          <span className="abt-stat-num">{years}+</span>
          <span className="abt-stat-label">Years of Trust</span>
        </div>
        <div className="abt-stat">
          <span className="abt-stat-num">{categories.length}</span>
          <span className="abt-stat-label">Product Families</span>
        </div>
        <div className="abt-stat">
          <span className="abt-stat-num abt-stat-num--word">Nagpur</span>
          <span className="abt-stat-label">Home Base</span>
        </div>
      </div>

      <Reveal as="section" className="abt-section">
        <header className="abt-sec-head">
          <span className="abt-eyebrow">Heritage</span>
          <h3 className="abt-section-title">Our Story</h3>
        </header>
        <div className="abt-story">
          {ABOUT.story.map((p) => (
            <p key={p.slice(0, 20)} className="abt-story-text">
              {p}
            </p>
          ))}
        </div>
      </Reveal>

      <Reveal as="section" className="abt-section">
        <header className="abt-sec-head">
          <span className="abt-eyebrow">Our Promise</span>
          <h3 className="abt-section-title">What we stand for</h3>
        </header>
        <div className="abt-values-grid">
          {ABOUT.values.map((v, i) => (
            <div key={v.title} className={i === 0 ? 'abt-value-card abt-value-card--lead' : 'abt-value-card'}>
              <span className="abt-value-icon">
                <Icon name={v.icon} size={22} />
              </span>
              <h4>{v.title}</h4>
              <p>{v.desc}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal as="section" className="abt-section">
        <header className="abt-sec-head">
          <span className="abt-eyebrow">The Range</span>
          <h3 className="abt-section-title">Our Product Range</h3>
        </header>
        <div className="abt-range-grid">
          {categories.map((c) => (
            <Link key={c.slug} className="abt-range-card" to={categoryPath(c.slug)}>
              <span className="abt-range-icon" aria-hidden="true">
                {c.emoji}
              </span>
              <div className="abt-range-body">
                <h4>{c.name}</h4>
                <p>{c.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </Reveal>

      <Reveal as="section" className="abt-section">
        <header className="abt-sec-head">
          <span className="abt-eyebrow">Google Reviews</span>
          <h3 className="abt-section-title">What Customers Say</h3>
        </header>
        <div className="abt-reviews-summary">
          <span className="abt-reviews-score">{GOOGLE_RATING.toFixed(1)}</span>
          <div>
            <Stars rating={Math.round(GOOGLE_RATING)} />
            <p className="abt-reviews-count">Based on {GOOGLE_REVIEW_COUNT} Google reviews</p>
          </div>
        </div>
        <div className="abt-reviews-scroll" tabIndex={0} role="region" aria-label="Google reviews">
          <div className="abt-reviews-grid">
            {GOOGLE_REVIEWS.map((r) => (
              <div className="abt-review-card" key={r.name}>
                <Stars rating={r.rating} />
                <p className="abt-review-text">&ldquo;{r.text}&rdquo;</p>
                <div className="abt-review-author">
                  <span className="abt-review-avatar" aria-hidden="true">
                    {r.name.charAt(0)}
                  </span>
                  <div>
                    <strong>{r.name}</strong>
                    <span className="abt-review-meta">{r.meta}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <a className="abt-reviews-link" href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer">
          See all reviews on Google
          <Icon name="chevron-right" size={15} />
        </a>
      </Reveal>

      <Reveal as="section" className="abt-cta">
        <span className="abt-eyebrow">Talk to us</span>
        <h3>Looking for something specific?</h3>
        <p>We are happy to help you pick the right product and pack size.</p>
        <div className="abt-cta-actions">
          <Link className="abt-btn abt-btn--primary" to="/contact/">
            Get in Touch
          </Link>
          <Link className="abt-btn abt-btn--outline" to="/" onClick={jump('products')}>
            Browse Products
          </Link>
        </div>
      </Reveal>
    </div>
  );
}
