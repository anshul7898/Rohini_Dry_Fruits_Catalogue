import { Link } from 'react-router-dom';
import Icon from './Icon';

/** Breadcrumb and heading at the top of the Products and category pages. */
export default function PageIntro({ crumbs = [], eyebrow, title, text }) {
  return (
    <div className="cat-page-intro">
      <nav className="pdp-breadcrumb" aria-label="Breadcrumb">
        {crumbs.map((c, i) =>
          i < crumbs.length - 1 ? (
            <span key={c.path} className="cat-page-intro__crumb">
              <Link className="pdp-breadcrumb-link" to={c.path}>
                {i === 0 && <Icon name="arrow-left" size={18} />}
                {c.name}
              </Link>
              <span className="pdp-breadcrumb-sep" aria-hidden="true">
                <Icon name="chevron-right" size={14} />
              </span>
            </span>
          ) : (
            <span key={c.path} className="pdp-breadcrumb-current" aria-current="page">
              {c.name}
            </span>
          ),
        )}
      </nav>
      <div className="section-header section-header--catalog">
        {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
        <h1 className="section-title">{title}</h1>
        {text && <p className="section-subtitle">{text}</p>}
      </div>
    </div>
  );
}
