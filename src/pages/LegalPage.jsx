import { Link } from 'react-router-dom';
import Seo from '../seo/Seo';
import { LEGAL_CONTACT, LEGAL_UPDATED, PRIVACY_SECTIONS, TERMS_SECTIONS } from '../data/content';
import { openEmail } from '../utils/emailLink';
import Icon from '../components/Icon';
import RichText from '../components/RichText';
import '../styles/LegalPage.css';

const PAGES = {
  privacy: {
    title: 'Privacy Policy',
    path: '/privacy-policy/',
    intro: 'What information is involved when you visit this catalogue, and the choices you have.',
    description: 'How the Rohini Dry Fruits catalogue handles information: no accounts, no forms, no tracking cookies.',
    icon: 'lock',
    sections: PRIVACY_SECTIONS,
    other: { label: 'Terms of Use', path: '/terms-and-conditions/' },
  },
  terms: {
    title: 'Terms of Use',
    path: '/terms-and-conditions/',
    intro: 'The terms for using this product catalogue.',
    description: 'Terms of use for the Rohini Dry Fruits product catalogue: product information, prices and how to buy.',
    icon: 'check-badge',
    sections: TERMS_SECTIONS,
    other: { label: 'Privacy Policy', path: '/privacy-policy/' },
  },
};

const CONTACT_SECTION = { id: 'contact', title: 'Contact us', contact: true };

export default function LegalPage({ kind }) {
  const page = PAGES[kind];
  const sections = [...page.sections, CONTACT_SECTION];

  const jump = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(`legal-${kind}-${id}`);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    el.focus({ preventScroll: true });
  };

  return (
    <div className="legal-page">
      <Seo title={page.title} description={page.description} path={page.path} />
      <div className="legal-header">
        <Link className="legal-back-btn" to="/">
          <Icon name="arrow-left" size={18} />
          Home
        </Link>
      </div>

      <section className="legal-hero">
        <span className="legal-hero-mark" aria-hidden="true">
          <Icon name={page.icon} size={24} />
        </span>
        <h1 className="legal-title">{page.title}</h1>
        <span className="legal-hero-rule" aria-hidden="true" />
        <p className="legal-intro">{page.intro}</p>
        <p className="legal-updated">Last updated: {LEGAL_UPDATED}</p>
      </section>

      <div className="legal-layout">
        <nav className="legal-toc" aria-label={`${page.title} sections`}>
          <p className="legal-toc-title">On this page</p>
          <ol>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#legal-${kind}-${s.id}`} onClick={(e) => jump(e, s.id)}>
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="legal-body">
          {sections.map((s, i) => (
            <section key={s.id} id={`legal-${kind}-${s.id}`} className="legal-section" tabIndex={-1} aria-labelledby={`legal-${kind}-${s.id}-h`}>
              <h2 id={`legal-${kind}-${s.id}-h`}>
                <span className="legal-num" aria-hidden="true">
                  {i + 1}
                </span>
                {s.title}
              </h2>
              {s.contact ? (
                <>
                  <p>Questions about this page? Reach us here:</p>
                  <address className="legal-contact">
                    <strong>{LEGAL_CONTACT.business}</strong>
                    <span>{LEGAL_CONTACT.address}</span>
                    <a href={`mailto:${LEGAL_CONTACT.email}`} onClick={(e) => openEmail(e, LEGAL_CONTACT.email)}>
                      {LEGAL_CONTACT.email}
                    </a>
                    <a href={`tel:${LEGAL_CONTACT.phone.replace(/[^+\d]/g, '')}`}>{LEGAL_CONTACT.phone}</a>
                  </address>
                </>
              ) : (
                <RichText text={s.body} />
              )}
            </section>
          ))}

          <div className="legal-foot">
            <Link to={page.other.path}>
              Also read our {page.other.label}
              <Icon name="chevron-right" size={15} />
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}
