import { Link } from 'react-router-dom';
import Seo from '../seo/Seo';
import Icon from '../components/Icon';
import CategoryShowcase from '../components/CategoryShowcase';
import '../styles/AboutPage.css';

/** Any address the catalogue does not have (also served as 404.html). */
export default function NotFoundPage() {
  return (
    <section className="product-section product-section--page">
      <Seo title="Page not found" description="This page is not in the Rohini Dry Fruits catalogue." path="/404" noindex />
      <div className="pg-no-results nf-page" role="status">
        <span className="pg-no-results-icon">
          <Icon name="search" size={40} strokeWidth={1.4} />
        </span>
        <h1 className="nf-title">Page not found</h1>
        <p>
          This page is not in our catalogue. This website is for browsing products only, so there is no
          cart, checkout, account or order page.
        </p>
        <div className="nf-actions">
          <Link className="abt-btn abt-btn--primary" to="/products/">
            Browse all products
          </Link>
          <Link className="abt-btn abt-btn--outline" to="/">
            Go to the home page
          </Link>
        </div>
      </div>
      <CategoryShowcase />
    </section>
  );
}
