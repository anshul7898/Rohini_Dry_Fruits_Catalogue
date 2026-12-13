import { useState, useEffect } from 'react';
import Icon from './Icon';
import '../styles/ScrollToTop.css';

const RING_RADIUS = 20;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;

/**
 * Floating "back to top" button, revealed once the user has scrolled past
 * `showAfter` pixels. Product grids and category pages run long, so without
 * this the only way back to the nav is a long manual scroll. A ring around
 * it fills with how far down the page the reader is.
 *
 * Sits above the WhatsApp button rather than overlapping it (see the CSS).
 */
export default function ScrollToTop({ showAfter = 400 }) {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setVisible(window.scrollY > showAfter);
        setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      });
    };
    onScroll(); // reflect the position the page loaded at
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, [showAfter]);

  const handleClick = () => {
    // 'smooth' is ignored by browsers honouring prefers-reduced-motion,
    // which is the desired behaviour rather than something to work around.
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!visible) return null;

  return (
    <button
      type="button"
      className="stt-btn"
      onClick={handleClick}
      aria-label="Scroll back to top"
      title="Back to top"
    >
      <svg className="stt-ring" viewBox="0 0 46 46" aria-hidden="true">
        <circle className="stt-ring__track" cx="23" cy="23" r={RING_RADIUS} />
        <circle
          className="stt-ring__fill"
          cx="23"
          cy="23"
          r={RING_RADIUS}
          strokeDasharray={RING_LENGTH}
          strokeDashoffset={RING_LENGTH * (1 - progress)}
        />
      </svg>
      <Icon name="arrow-up" size={18} strokeWidth={2.2} />
    </button>
  );
}
