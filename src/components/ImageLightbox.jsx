import { useEffect, useRef } from 'react';
import useModalBehavior from '../hooks/useModalBehavior';
import useFocusTrap from '../hooks/useFocusTrap';
import { onImageError } from '../utils/images';
import Icon from './Icon';
import '../styles/ImageLightbox.css';

const SWIPE_PX = 50;

/**
 * Full-screen photo viewer. Opens on `index`, steps through `images` with the
 * arrow buttons, the keyboard arrows or a swipe, and closes with the X,
 * Escape or a click on the dark backdrop.
 *
 * Mounted only while open, so its scroll lock and focus handling need no
 * on/off bookkeeping.
 */
export default function ImageLightbox({ images, index, onIndexChange, onClose, title }) {
  const dialogRef = useRef(null);
  const touchStartX = useRef(null);
  useModalBehavior(true, onClose, dialogRef);
  useFocusTrap(dialogRef);

  const count = images.length;
  const current = images[index] || images[0];
  const step = (delta) => onIndexChange((index + delta + count) % count);

  useEffect(() => {
    if (count < 2) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') onIndexChange((index - 1 + count) % count);
      if (e.key === 'ArrowRight') onIndexChange((index + 1) % count);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [index, count, onIndexChange]);

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchStartX.current == null || count < 2) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) >= SWIPE_PX) step(dx < 0 ? 1 : -1);
  };

  return (
    <div className="lb-overlay" onClick={onClose}>
      <div
        className="lb-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={`${title} photos`}
        ref={dialogRef}
        tabIndex={-1}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div className="lb-top">
          <span className="lb-caption">
            {title}
            {count > 1 && (
              <span className="lb-counter">
                {current.label} · {index + 1} / {count}
              </span>
            )}
          </span>
          <button type="button" className="lb-close" onClick={onClose} aria-label="Close photo viewer">
            <Icon name="close" size={20} />
          </button>
        </div>

        <div className="lb-stage">
          {count > 1 && (
            <button
              type="button"
              className="lb-arrow lb-arrow--prev"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              aria-label="Previous photo"
            >
              <Icon name="chevron-left" size={24} />
            </button>
          )}
          <img
            key={current.url}
            className="lb-image"
            src={current.url}
            alt={`${title} - ${current.label}`}
            onClick={(e) => e.stopPropagation()}
            onError={onImageError}
            draggable={false}
          />
          {count > 1 && (
            <button
              type="button"
              className="lb-arrow lb-arrow--next"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              aria-label="Next photo"
            >
              <Icon name="chevron-right" size={24} />
            </button>
          )}
        </div>

        {count > 1 && (
          <div className="lb-thumbs">
            {images.map((img, i) => (
              <button
                type="button"
                key={img.key}
                className={`lb-thumb${i === index ? ' lb-thumb--active' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onIndexChange(i);
                }}
                aria-label={`Show ${img.label} photo`}
                aria-current={i === index ? 'true' : undefined}
              >
                <img src={img.url} alt="" loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
