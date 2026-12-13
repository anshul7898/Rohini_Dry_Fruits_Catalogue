import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Seo from '../seo/Seo';
import { productJsonLd } from '../seo/jsonLd';
import {
  NUTRITION_ROWS,
  defaultImage,
  formatRupees,
  percentOff,
  productBySlug,
  relatedProducts,
  specificationRows,
} from '../data/catalog';
import { MAIN_PHONE_TEL, PRICE_NOTE, whatsappUrl } from '../config/site';
import { categoryPath, productPath } from '../utils/paths';
import { onImageError, onImageLoad } from '../utils/images';
import Icon from '../components/Icon';
import ImageLightbox from '../components/ImageLightbox';
import ShareProduct from '../components/ShareProduct';
import RelatedProducts from '../components/RelatedProducts';
import NotFoundPage from './NotFoundPage';
import '../styles/ProductDetailPage.css';

const oneDecimal = (n) => (Number.isInteger(Number(n)) ? String(n) : Number(n).toFixed(1));

export default function ProductPage() {
  const { slug } = useParams();
  const product = productBySlug[slug];
  if (!product) return <NotFoundPage />;
  // Keyed: moving to a related product starts on its first photo and pack.
  return <ProductView key={product.slug} product={product} />;
}

function ProductView({ product }) {
  const images = product.images.length ? product.images : [{ key: 'default', url: defaultImage, label: 'Photo' }];
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [packSize, setPackSize] = useState(product.packs[0]?.size || '');
  const pack = product.packs.find((p) => p.size === packSize) || product.packs[0] || null;
  const off = percentOff(pack?.price, pack?.mrp);
  const related = relatedProducts(product);
  const specs = specificationRows(product);
  const nutritionRows = product.nutrition
    ? NUTRITION_ROWS.filter((r) => product.nutrition[r.key] != null && product.nutrition[r.key] !== '')
    : [];
  const path = productPath(product.slug);
  const enquiry = whatsappUrl(
    `Hi! I have a question about ${product.name}${pack ? ` (${pack.size})` : ''} from the Rohini Dry Fruits catalogue.`,
  );
  const priceRange =
    product.minPrice != null ? ` Packs from ${formatRupees(product.minPrice)}.` : '';

  return (
    <>
      <Seo
        title={`${product.name}, ${product.categoryName}`}
        description={`${product.description}${priceRange} ${product.packs.length ? `Pack sizes: ${product.packs.map((p) => p.size).join(', ')}.` : ''}`.trim()}
        path={path}
        image={product.image}
        imageAlt={product.name}
        type="product"
        jsonLd={productJsonLd(product)}
      />
      {lightbox && (
        <ImageLightbox images={images} index={active} onIndexChange={setActive} onClose={() => setLightbox(false)} title={product.name} />
      )}
      <div className="pdp-page">
        <nav className="pdp-breadcrumb" aria-label="Breadcrumb">
          <Link className="pdp-breadcrumb-link" to="/">
            <Icon name="arrow-left" size={18} />
            Home
          </Link>
          <span className="pdp-breadcrumb-sep" aria-hidden="true">
            <Icon name="chevron-right" size={14} />
          </span>
          <Link className="pdp-breadcrumb-link" to={categoryPath(product.categorySlug)}>
            {product.categoryName}
          </Link>
          <span className="pdp-breadcrumb-sep" aria-hidden="true">
            <Icon name="chevron-right" size={14} />
          </span>
          <span className="pdp-breadcrumb-current" aria-current="page">
            {product.name}
          </span>
        </nav>

        <div className="pdp-grid">
          <div className="pdp-image-col">
            <div className="pdp-image-frame">
              {product.badge && (
                <div className="pdp-badge-stack">
                  <span className={`pdp-badge ${/premium/i.test(product.badge) ? 'pdp-badge--premium' : 'pdp-badge--best'}`}>
                    <Icon name={/premium/i.test(product.badge) ? 'sparkle' : 'star'} size={11} />
                    {product.badge}
                  </span>
                </div>
              )}
              <div className="pdp-image-mat">
                <button type="button" className="pdp-image-open" onClick={() => setLightbox(true)} aria-label={`View ${product.name} photo full size`}>
                  <img
                    key={images[active].url}
                    src={images[active].url}
                    alt={`${product.name} - ${images[active].label}`}
                    className="pdp-main-image rdf-photo"
                    width="1000"
                    height="900"
                    onLoad={onImageLoad}
                    onError={onImageError}
                  />
                  <span className="pdp-image-expand" aria-hidden="true">
                    <Icon name="expand" size={16} />
                    <span className="pdp-image-expand__label">View full size</span>
                  </span>
                </button>
              </div>
            </div>
            {images.length > 1 && (
              <div className="pdp-image-tabs" role="tablist" aria-label="Product photos">
                {images.map((img, i) => (
                  <button
                    key={img.key}
                    type="button"
                    role="tab"
                    aria-selected={active === i}
                    className={`pdp-image-tab${active === i ? ' pdp-image-tab--active' : ''}`}
                    onClick={() => setActive(i)}
                  >
                    <img loading="lazy" decoding="async" src={img.url} alt="" className="pdp-image-tab-thumb" />
                    {img.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="pdp-desc-block">
            {product.highlights.length > 0 && (
              <>
                <p className="pdp-section-label pdp-ruled">Highlights</p>
                <ul className="pdp-highlights">
                  {product.highlights.map((h) => (
                    <li key={h}>
                      <Icon name="check-badge" size={16} />
                      {h}
                    </li>
                  ))}
                </ul>
              </>
            )}
            <p className="pdp-section-label pdp-ruled">Specifications</p>
            <table className="pdp-spec-table">
              <tbody>
                {specs.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    <td>{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {product.ingredients && (
              <>
                <p className="pdp-section-label pdp-ruled">Ingredients</p>
                <p className="pdp-description">{product.ingredients}</p>
              </>
            )}
            {product.storage && (
              <>
                <p className="pdp-section-label pdp-ruled">Storage</p>
                <p className="pdp-description">{product.storage}</p>
              </>
            )}
          </div>

          <div className="pdp-info-col">
            <p className="pdp-brand">
              <Link className="pdp-brand__link" to={categoryPath(product.categorySlug)} title={`All ${product.categoryName}`}>
                {product.categoryName}
              </Link>
            </p>
            <h1 className="pdp-product-name">{product.name}</h1>
            <p className="pdp-short-desc">{product.description}</p>

            <ShareProduct slug={product.slug} name={product.name} />

            {product.tags.length > 0 && (
              <div className="pdp-tags-row">
                {product.tags.map((t) => (
                  <Link
                    key={t}
                    className="pdp-tag-chip pdp-tag-chip--link"
                    to={`/products/?tag=${encodeURIComponent(t)}`}
                    title={`See all products tagged #${t}`}
                  >
                    #{t}
                  </Link>
                ))}
              </div>
            )}

            <div className="pdp-buybox">
              {pack?.price != null ? (
                <div className="pdp-price-row">
                  <span className="pdp-price">{formatRupees(pack.price)}</span>
                  {pack.mrp && <span className="pdp-compare-price">{formatRupees(pack.mrp)}</span>}
                  {off > 0 && <span className="pdp-discount-badge">{off}% OFF</span>}
                  <span className="pdp-price-for">for {pack.size}</span>
                </div>
              ) : (
                <div className="pdp-price-row">
                  <span className="pdp-price pdp-price--ask">Price on request</span>
                </div>
              )}

              {product.packs.length > 1 && (
                <div className="pdp-variants">
                  <p className="pdp-section-label">Pack Sizes</p>
                  <div className="pdp-variant-grid">
                    {product.packs.map((p) => (
                      <button
                        key={p.size}
                        type="button"
                        className={`pdp-variant-btn${p.size === pack?.size ? ' pdp-variant-btn--active' : ''}`}
                        onClick={() => setPackSize(p.size)}
                        aria-pressed={p.size === pack?.size}
                      >
                        <span className="pdp-vname">{p.size}</span>
                        <span className="pdp-vprice">{p.price != null ? formatRupees(p.price) : 'Ask'}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <p className="pdp-catalogue-note">
                <Icon name="info" size={15} />
                {PRICE_NOTE}
              </p>
            </div>

            <div className="pdp-alert-box pdp-ask-box">
              <p className="pdp-alert-title">
                <Icon name="pin" size={16} />
                Available at our shop in Itwari, Nagpur
              </p>
              <p className="pdp-alert-sub">Have a question about this product or need another pack size? Ask us.</p>
              <div className="pdp-ask-actions">
                <a className="pdp-ask-btn pdp-ask-btn--wa" href={enquiry} target="_blank" rel="noopener noreferrer">
                  <Icon name="whatsapp" size={17} />
                  Ask on WhatsApp
                </a>
                <a className="pdp-ask-btn" href={`tel:${MAIN_PHONE_TEL}`}>
                  <Icon name="phone" size={16} />
                  Call the shop
                </a>
              </div>
            </div>

            {nutritionRows.length > 0 && (
              <div className="pdp-nutrition-block">
                <p className="pdp-section-label">
                  Nutrition Facts <span className="pdp-per100">per 100g</span>
                </p>
                <div className="pdp-nutrition-grid">
                  {nutritionRows.map(({ key, label, unit }) => (
                    <div key={key} className="pdp-nut-item">
                      <span className="pdp-nut-label">{label}</span>
                      <span className="pdp-nut-val">
                        {oneDecimal(product.nutrition[key])} {unit}
                      </span>
                    </div>
                  ))}
                </div>
                {product.nutritionNote && <p className="pdp-nutrition-note">{product.nutritionNote}</p>}
              </div>
            )}
          </div>
        </div>

        <RelatedProducts items={related} />
      </div>
    </>
  );
}
