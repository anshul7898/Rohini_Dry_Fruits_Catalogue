import { Link } from 'react-router-dom';
import Seo from '../seo/Seo';
import { FAQ } from '../data/content';
import { ADDRESS, INSTAGRAM_URL, MAPS_EMBED_URL, MAPS_URL, PHONES, PRIMARY_EMAIL, whatsappUrl } from '../config/site';
import { openEmail } from '../utils/emailLink';
import Icon from '../components/Icon';
import Reveal from '../components/Reveal';
import '../styles/ContactPage.css';

export default function ContactPage() {
  return (
    <div className="ctc-page">
      <Seo
        title="Contact Us"
        description="Contact Rohini Dry Fruits in Itwari, Nagpur by phone, WhatsApp or email, or visit the shop. Help with products, pack sizes and bulk quantities."
        path="/contact/"
      />
      <div className="ctc-header">
        <Link className="ctc-back-btn" to="/">
          <Icon name="arrow-left" size={18} />
          Home
        </Link>
        <h1 className="ctc-title">Contact Us</h1>
      </div>

      <div className="ctc-sec-head">
        <span className="ctc-eyebrow">Get in touch</span>
        <p className="ctc-intro">
          Questions about a product, a pack size or bulk quantities? Reach us directly through any of the
          channels below, or visit the shop.
        </p>
      </div>

      <div className="ctc-grid">
        <a className="ctc-card ctc-card--link" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
          <span className="ctc-icon">
            <Icon name="pin" size={22} />
          </span>
          <h4>Visit Us</h4>
          <p>{ADDRESS}</p>
          <span className="ctc-card-action">
            Open in Maps
            <Icon name="chevron-right" size={15} />
          </span>
        </a>

        <a className="ctc-card ctc-card--link ctc-card--chat" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
          <span className="ctc-icon">
            <Icon name="whatsapp" size={22} />
          </span>
          <h4>WhatsApp</h4>
          <p>The fastest way to reach us with a question.</p>
          <span className="ctc-card-action">
            Chat on WhatsApp
            <Icon name="chevron-right" size={15} />
          </span>
        </a>

        <a className="ctc-card ctc-card--link" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
          <span className="ctc-icon">
            <Icon name="instagram" size={22} />
          </span>
          <h4>Instagram</h4>
          <p>See our latest arrivals.</p>
          <span className="ctc-card-action">
            Follow Us
            <Icon name="chevron-right" size={15} />
          </span>
        </a>

        <div className="ctc-card ctc-card--calls ctc-card--emails">
          <span className="ctc-icon">
            <Icon name="mail" size={22} />
          </span>
          <h4>Email</h4>
          <div className="ctc-email-list">
            <a href={`mailto:${PRIMARY_EMAIL}`} onClick={(e) => openEmail(e, PRIMARY_EMAIL)}>
              <span className="ctc-phone-num ctc-email-addr">{PRIMARY_EMAIL}</span>
            </a>
          </div>
        </div>

        <div className="ctc-card ctc-card--calls">
          <span className="ctc-icon">
            <Icon name="phone" size={21} />
          </span>
          <h4>Call Us</h4>
          <div className="ctc-phone-list">
            {PHONES.map((p) => (
              <a href={`tel:${p.tel}`} key={p.tel}>
                <strong>{p.label}</strong>
                <span className="ctc-phone-num">{p.number}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <Reveal className="ctc-map">
        <div className="ctc-map-frame">
          <iframe
            title="Rohini Traders location"
            src={MAPS_EMBED_URL}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            tabIndex={-1}
          />
        </div>
      </Reveal>

      <Reveal className="ctc-faq">
        <header className="ctc-sec-head">
          <span className="ctc-eyebrow">Good to know</span>
          <h3 className="ctc-faq-title">Frequently Asked Questions</h3>
        </header>
        <div className="ctc-faq-list">
          {FAQ.map((item, i) => (
            <div key={item.q} className="ctc-faq-item">
              <span className="ctc-faq-num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="ctc-faq-body">
                <h4>{item.q}</h4>
                <p>{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
