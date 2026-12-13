import { Link } from 'react-router-dom';
import { formatRupees } from '../data/catalog';
import { productPath } from '../utils/paths';
import { onImageError } from '../utils/images';
import '../styles/RelatedProducts.css';

/** "You Might Also Like": a strip of other products, each a link to its page. */
export default function RelatedProducts({ items = [] }) {
  if (!items.length) return null;
  return (
    <section className="rp-section" aria-labelledby="rp-title">
      <h3 className="rp-title" id="rp-title">
        You Might Also Like
      </h3>
      <div className="rp-strip">
        {items.map((p) => (
          <Link key={p.id} className="rp-card" to={productPath(p.slug)} title={p.name}>
            <div className="rp-img-wrap">
              <img loading="lazy" decoding="async" src={p.cardImage} alt="" className="rp-img" onError={onImageError} />
            </div>
            <div className="rp-info">
              <span className="rp-name">{p.name}</span>
              {p.packs[0] && <span className="rp-weight">{p.packs[0].size}</span>}
              {p.packs[0]?.price != null && <span className="rp-price">{formatRupees(p.packs[0].price)}</span>}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
