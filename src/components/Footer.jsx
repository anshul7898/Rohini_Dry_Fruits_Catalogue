import { useState } from 'react';
import { Link } from 'react-router-dom';
import rohiniLogo from '../assets/site/rohini-logo.webp';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { MAIN_PHONE_TEL, MAPS_URL, INSTAGRAM_URL, PRIMARY_EMAIL, whatsappUrl } from '../config/site';
import { categoryPath } from '../utils/paths';
import { openEmail } from '../utils/emailLink';
import useJump from '../hooks/useJump';
import Icon from './Icon';
import '../styles/Footer.css';

/** A column heading that folds its list away on phones (as on the shop website). */
function FooterSection({ id, title, collapsible, open, onToggle, children }) {
  if (!collapsible) {
    return (
      <div className="footer-col">
        <h4>{title}</h4>
        {children}
      </div>
    );
  }
  return (
    <div className={`footer-col footer-col--collapsible${open ? ' footer-col--open' : ''}`}>
      <h4>
        <button
          type="button"
          className="footer-col__toggle"
          aria-expanded={open}
          aria-controls={`footer-sec-${id}`}
          onClick={onToggle}
        >
          {title}
          <Icon name="chevron-down" size={16} className="footer-col__chev" />
        </button>
      </h4>
      <div className="footer-col__body" id={`footer-sec-${id}`} hidden={!open}>
        {children}
      </div>
    </div>
  );
}

const FOOTER_TRUST = [
  { icon: 'check-badge', label: '100% natural, no additives' },
  { icon: 'star', label: 'Trusted since 1991' },
  { icon: 'leaf', label: 'Fresh stock, batch checked' },
  { icon: 'pin', label: 'Maskasath, Itwari, Nagpur' },
];

const FOOTER_CATEGORIES = [
  { label: 'Dry Fruits', slug: 'dry-fruits' },
  { label: 'Nuts', slug: 'nuts' },
  { label: 'Seeds', slug: 'seeds' },
  { label: 'Spices & Garam Masala', slug: 'spices' },
  { label: 'Health Products', slug: 'health' },
];

const WHATSAPP = whatsappUrl();

export default function Footer() {
  const jump = useJump();
  const collapsible = useMediaQuery('(max-width: 600px)');
  const [openSection, setOpenSection] = useState(null);
  const sectionProps = (id) => ({
    id,
    collapsible,
    open: openSection === id,
    onToggle: () => setOpenSection((current) => (current === id ? null : id)),
  });

  return (
    <footer className="footer">
      <div className="footer-cta">
        <div className="footer-cta__text">
          <h3>Looking for a product or pack size?</h3>
          <p>
            Talk to us directly. We have been sourcing and hand-sorting dry fruit in Nagpur since
            1991.
          </p>
        </div>
        <div className="footer-cta__actions">
          <a className="footer-cta__btn footer-cta__btn--primary" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={18} />
            Chat on WhatsApp
          </a>
          <a className="footer-cta__btn" href={`tel:${MAIN_PHONE_TEL}`}>
            <Icon name="phone" size={17} />
            Call us
          </a>
        </div>
      </div>

      <div className="footer-top">
        <div className="footer-col">
          <img loading="lazy" decoding="async" src={rohiniLogo} alt="Rohini Dry Fruits" className="footer-logo" width="200" height="126" />
          <div className="footer-brand-name">Rohini Traders</div>
          <p className="footer-brand-desc">
            Specialist in Dry Fruits, Sabut Garam Masala, Healthy Products &amp; much more. Premium
            quality, trusted since 1991.
          </p>
          <div className="footer-social">
            <a href={WHATSAPP} className="social-btn" title="WhatsApp" aria-label="Chat on WhatsApp" target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={17} />
            </a>
            <a href={INSTAGRAM_URL} className="social-btn" title="Instagram" aria-label="Follow us on Instagram" target="_blank" rel="noopener noreferrer">
              <Icon name="instagram" size={17} />
            </a>
            <a href={`mailto:${PRIMARY_EMAIL}`} onClick={(e) => openEmail(e, PRIMARY_EMAIL)} className="social-btn" title="Email" aria-label="Email us">
              <Icon name="mail" size={17} />
            </a>
            <a href={`tel:${MAIN_PHONE_TEL}`} className="social-btn" title="Phone" aria-label="Call us">
              <Icon name="phone" size={16} />
            </a>
          </div>
        </div>

        <FooterSection title="Quick Links" {...sectionProps('links')}>
          <ul>
            <li>
              <Link className="footer-link-btn" to="/" onClick={jump('products')}>
                All Products
              </Link>
            </li>
            <li>
              <Link className="footer-link-btn" to="/about/">
                About Us
              </Link>
            </li>
            <li>
              <Link className="footer-link-btn" to="/contact/">
                Contact
              </Link>
            </li>
          </ul>
        </FooterSection>

        <FooterSection title="Categories" {...sectionProps('categories')}>
          <ul>
            {FOOTER_CATEGORIES.map(({ label, slug }) => (
              <li key={slug}>
                <Link className="footer-link-btn" to={categoryPath(slug)}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </FooterSection>

        <FooterSection title="Contact Us" {...sectionProps('contact')}>
          <div className="footer-contact-list">
            <div className="footer-contact-item">
              <span className="contact-icon">
                <Icon name="pin" size={16} />
              </span>
              <a className="footer-contact-link" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                Rohini Traders, near Chhotelal Halwai, Maskasath, Itwari, Nagpur, Maharashtra 440002
              </a>
            </div>
            <div className="footer-contact-item">
              <span className="contact-icon">
                <Icon name="phone" size={15} />
              </span>
              <span>
                <strong>Ishwardas:</strong>{' '}
                <a className="footer-contact-link" href="tel:+919834025945">+91-9834025945</a>
              </span>
            </div>
            <div className="footer-contact-item">
              <span className="contact-icon">
                <Icon name="phone" size={15} />
              </span>
              <span>
                <strong>Bharat:</strong>{' '}
                <a className="footer-contact-link" href="tel:+917437999555">+91-7437999555</a>,{' '}
                <a className="footer-contact-link" href="tel:+919422807687">+91-9422807687</a>
              </span>
            </div>
            <div className="footer-contact-item">
              <span className="contact-icon">
                <Icon name="clock" size={16} />
              </span>
              <span>
                Landline: <a className="footer-contact-link" href="tel:+917122769792">0712 - 2769792</a>
              </span>
            </div>
            <div className="footer-contact-item">
              <span className="contact-icon">
                <Icon name="mail" size={16} />
              </span>
              <a className="footer-contact-link" href={`mailto:${PRIMARY_EMAIL}`} onClick={(e) => openEmail(e, PRIMARY_EMAIL)}>
                {PRIMARY_EMAIL}
              </a>
            </div>
          </div>
        </FooterSection>
      </div>

      <div className="footer-trust">
        {FOOTER_TRUST.map((item) => (
          <span className="footer-trust__item" key={item.icon}>
            <Icon name={item.icon} size={16} />
            {item.label}
          </span>
        ))}
      </div>

      <div className="footer-bottom">
        <p className="footer-copy">
          © {__BUILD_YEAR__} Rohini Traders, Rohini Dry Fruits. All rights reserved. Product
          catalogue: prices are for information only.
        </p>
        <div className="footer-bottom-links">
          <Link to="/privacy-policy/">Privacy Policy</Link>
          <Link to="/terms-and-conditions/">Terms of Use</Link>
        </div>
      </div>
    </footer>
  );
}
