import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { formatRupees, percentOff, tagKey } from '../data/catalog';
import { productPath } from '../utils/paths';
import { onImageError, onImageLoad } from '../utils/images';
import Icon from './Icon';
import '../styles/ProductCard.css';

/**
 * The shop website's product card, for viewing only: pack sizes show their
 * price, and the button opens the product page. initialSize picks the pack
 * shown first (the one inside a price filter).
 */
export default function ProductCard({ product, index = 0, onTagClick, activeTag, initialSize }) {
  const navigate = useNavigate();
  const { name, slug, packs, badge, tags, description } = product;
  const [selected, setSelected] = useState(initialSize || packs[0]?.size || '');
  const pack = packs.find((p) => p.size === selected) || packs[0] || null;
  const price = pack?.price ?? null;
  const mrp = pack?.mrp ?? null;
  const off = percentOff(price, mrp);
  const href = productPath(slug);

  return (
    <div className="product-card" onClick={() => navigate(href)} style={{ cursor: 'pointer', '--i': index }}>
      {badge && (
        <div className="product-badges-overlay">
          <span className={`product-tag${/premium/i.test(badge) ? ' product-tag--premium' : ''}`}>
            {/premium/i.test(badge) && <Icon name="sparkle" size={11} strokeWidth={2.4} />}
            {badge}
          </span>
        </div>
      )}
      <div className="product-image-wrapper">
        <img
          src={product.cardImage}
          alt={name}
          className="product-image rdf-photo"
          loading="lazy"
          decoding="async"
          width="600"
          height="550"
          onLoad={onImageLoad}
          onError={onImageError}
        />
        <span className="product-peek">View details</span>
      </div>
      <div className="product-body">
        <h3 className="product-name">
          <Link className="product-name-link" to={href} title={name} onClick={(e) => e.stopPropagation()}>
            {name}
          </Link>
        </h3>
        {description && <p className="product-description">{description}</p>}
        {packs.length > 0 && (
          <div className="product-pack-row" aria-label="Pack sizes">
            {packs.map((p) => (
              <button
                type="button"
                key={p.size}
                className={`product-pack-chip${selected === p.size ? ' product-pack-chip--active' : ''}`}
                aria-pressed={selected === p.size}
                title={p.price != null ? `${p.size}: ${formatRupees(p.price)}` : p.size}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelected(p.size);
                }}
              >
                {p.size}
              </button>
            ))}
          </div>
        )}
        {tags.length > 0 && (
          <div className="product-tags-row">
            {tags.map((t) =>
              onTagClick ? (
                <button
                  type="button"
                  key={t}
                  className={`product-tag-chip${activeTag && tagKey(activeTag) === tagKey(t) ? ' product-tag-chip--active' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onTagClick(t);
                  }}
                  title={`Show all ${t} products`}
                >
                  {t}
                </button>
              ) : (
                <span key={t} className="product-tag-chip">
                  {t}
                </span>
              ),
            )}
          </div>
        )}
        <div className="product-footer">
          <span className="product-price-block">
            <span className="product-price">
              {price != null ? formatRupees(price) : 'Price on request'}
              {mrp && price != null && (
                <del className="product-mrp" aria-label={`MRP ${formatRupees(mrp)}`}>
                  {formatRupees(mrp)}
                </del>
              )}
            </span>
            {off > 0 && <span className="product-off">{off}% OFF</span>}
          </span>
          <Link className="product-btn product-btn--view" to={href} onClick={(e) => e.stopPropagation()} aria-label={`View details of ${name}`}>
            <Icon name="eye" size={16} strokeWidth={2} />
            View details
          </Link>
        </div>
      </div>
    </div>
  );
}
