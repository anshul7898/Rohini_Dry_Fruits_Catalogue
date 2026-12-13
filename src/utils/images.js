import defaultImage from '../assets/site/default-product.webp';

// A product photo (.rdf-photo) fades up once it has arrived (effects.css).
export function onImageLoad(e) {
  e.currentTarget.classList.add('is-loaded');
}

// A photo that fails to load shows the shop's default picture instead.
export function onImageError(e) {
  const img = e.currentTarget;
  if (img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = 'true';
  img.src = defaultImage;
}
