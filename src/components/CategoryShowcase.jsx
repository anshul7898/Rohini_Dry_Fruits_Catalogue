import { Link } from 'react-router-dom';
import { categories, categoryCounts, categoryImage } from '../data/catalog';
import { categoryPath } from '../utils/paths';
import { onImageError, onImageLoad } from '../utils/images';
import Reveal from './Reveal';
import Icon from './Icon';

/** "Shop by category" tiles, each opening that category's page. */
export default function CategoryShowcase({ current = '' }) {
  return (
    <Reveal as="section" className="cat-showcase" aria-label="Shop by category">
      <div className="cat-showcase__head">
        <span className="cat-showcase__eyebrow">Shop by category</span>
        <h2 className="cat-showcase__title">Pick a shelf to explore</h2>
      </div>
      <div className="cat-showcase__rail">
        {categories.map((c, i) => (
          <Link
            key={c.slug}
            to={categoryPath(c.slug)}
            style={{ '--i': i }}
            className={`cat-tile${current === c.slug ? ' cat-tile--active' : ''}`}
            aria-current={current === c.slug ? 'page' : undefined}
          >
            <span className="cat-tile__media">
              <img
                src={categoryImage(c)}
                alt=""
                className="rdf-photo"
                loading="lazy"
                decoding="async"
                onLoad={onImageLoad}
                onError={onImageError}
              />
            </span>
            <span className="cat-tile__body">
              <span className="cat-tile__name">{c.name}</span>
              <span className="cat-tile__count">
                {categoryCounts[c.slug]}
                {categoryCounts[c.slug] === 1 ? ' product' : ' products'}
                <Icon name="chevron-right" size={13} className="cat-tile__arrow" />
              </span>
            </span>
          </Link>
        ))}
      </div>
    </Reveal>
  );
}
