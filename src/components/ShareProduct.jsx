import { useEffect, useState } from 'react';
import { useBrowserValue } from '../hooks/useHydrated';
import { SITE_NAME } from '../config/site';
import { absoluteUrl } from '../seo/head';
import { productPath } from '../utils/paths';
import Icon from './Icon';
import '../styles/ShareProduct.css';

/** Share a product: WhatsApp, the phone's share sheet where there is one, or a copied link. */
export default function ShareProduct({ slug, name }) {
  const [copied, setCopied] = useState(false);
  // Known only in the browser; the prerendered page leaves the button out.
  const canNativeShare = useBrowserValue(() => typeof navigator.share === 'function', false);
  const url = absoluteUrl(productPath(slug));
  const text = `Check out ${name} at ${SITE_NAME}: ${url}`;

  useEffect(() => {
    if (!copied) return undefined;
    const t = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(t);
  }, [copied]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      const field = document.createElement('textarea');
      field.value = url;
      document.body.appendChild(field);
      field.select();
      try {
        document.execCommand('copy');
        setCopied(true);
      } finally {
        field.remove();
      }
    }
  };

  const nativeShare = async () => {
    try {
      await navigator.share({ title: name, text: `Check out ${name} at ${SITE_NAME}`, url });
    } catch {
      // Cancelled.
    }
  };

  return (
    <div className="share-row">
      <span className="share-label">Share:</span>
      <a
        className="share-btn share-btn--wa"
        href={`https://wa.me/?text=${encodeURIComponent(text)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Share ${name} on WhatsApp`}
      >
        <Icon name="whatsapp" size={16} />
        WhatsApp
      </a>
      <button type="button" className="share-btn" onClick={copyLink} aria-live="polite">
        <Icon name={copied ? 'check' : 'link'} size={15} />
        {copied ? 'Link copied' : 'Copy link'}
      </button>
      {canNativeShare && (
        <button type="button" className="share-btn" onClick={nativeShare}>
          <Icon name="share" size={15} />
          More
        </button>
      )}
    </div>
  );
}
