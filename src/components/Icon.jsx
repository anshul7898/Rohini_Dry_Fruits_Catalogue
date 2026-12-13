const SOLID = new Set(['star', 'heart-filled', 'sparkle', 'whatsapp', 'phone', 'quote']);

const ICONS = {
  cart: (
    <>
      <path d="M2.5 4h2.4l2.1 10.2a1.9 1.9 0 0 0 1.9 1.5h8.4a1.9 1.9 0 0 0 1.9-1.5L20.8 8H6" />
      <circle cx="9.4" cy="19.6" r="1.5" />
      <circle cx="17.6" cy="19.6" r="1.5" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.6" />
      <path d="M15.9 15.9 21 21" />
    </>
  ),
  heart: (
    <path d="M12 20.4C12 20.4 3.6 15 3.6 9.4a4.6 4.6 0 0 1 8.4-2.7 4.6 4.6 0 0 1 8.4 2.7c0 5.6-8.4 11-8.4 11z" />
  ),
  'heart-filled': (
    <path d="M12 20.4C12 20.4 3.6 15 3.6 9.4a4.6 4.6 0 0 1 8.4-2.7 4.6 4.6 0 0 1 8.4 2.7c0 5.6-8.4 11-8.4 11z" />
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="3.8" />
      <path d="M4.6 20.4c1.3-3.8 4-5.7 7.4-5.7s6.1 1.9 7.4 5.7" />
    </>
  ),
  box: (
    <>
      <path d="M3.6 8.2 12 3.6l8.4 4.6v7.6L12 20.4 3.6 15.8z" />
      <path d="M3.6 8.2 12 12.8l8.4-4.6" />
      <path d="M12 12.8v7.6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21.2s6.4-6.1 6.4-10.9a6.4 6.4 0 1 0-12.8 0c0 4.8 6.4 10.9 6.4 10.9z" />
      <circle cx="12" cy="10.1" r="2.4" />
    </>
  ),
  bell: (
    <>
      <path d="M6.6 9.8a5.4 5.4 0 0 1 10.8 0c0 3.9 1.5 5.4 1.5 5.4H5.1s1.5-1.5 1.5-5.4z" />
      <path d="M10 18.4a2.2 2.2 0 0 0 4 0" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.3l7 2.5v5.4c0 4.4-2.9 7.6-7 9.5-4.1-1.9-7-5.1-7-9.5V5.8z" />
      <path d="M8.9 11.9l2.3 2.3 4.1-4.5" />
    </>
  ),
  menu: <path d="M3.6 7h16.8M3.6 12h16.8M3.6 17h16.8" />,
  close: <path d="M6.2 6.2 17.8 17.8M17.8 6.2 6.2 17.8" />,
  expand: <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />,
  'chevron-down': <path d="M5.8 9.2 12 15.4l6.2-6.2" />,
  'chevron-right': <path d="M9.2 5.8 15.4 12l-6.2 6.2" />,
  'chevron-left': <path d="M14.8 5.8 8.6 12l6.2 6.2" />,
  // The home page slideshow's Pause / Play button.
  pause: (
    <>
      <path d="M8.6 5.6v12.8" />
      <path d="M15.4 5.6v12.8" />
    </>
  ),
  play: <path d="M8 5.4v13.2L18.6 12z" />,
  home: (
    <>
      <path d="M3.8 10.6 12 4l8.2 6.6" />
      <path d="M6 9v10.4a.8.8 0 0 0 .8.8h3.6v-5.6h3.2v5.6h3.6a.8.8 0 0 0 .8-.8V9" />
    </>
  ),
  quote: (
    <path d="M9.6 6.4C6.4 7.6 4.4 10.2 4.4 13.6v4h5.2v-5.2H7c.2-2 1.4-3.4 3.4-4.2zm9.6 0c-3.2 1.2-5.2 3.8-5.2 7.2v4h5.2v-5.2h-2.6c.2-2 1.4-3.4 3.4-4.2z" />
  ),
  'arrow-left': <path d="M19.4 12H5.2M11 5.8 4.6 12 11 18.2" />,
  leaf: (
    <>
      <path d="M5.6 18.4C5.6 11.5 11.5 5.6 18.4 5.6c0 6.9-5.9 12.8-12.8 12.8z" />
      <path d="M7.6 16.4 16.2 7.8" />
    </>
  ),
  truck: (
    <>
      <path d="M2.6 7h10.4v9.4H2.6z" />
      <path d="M13 10.6h3.8l3.6 3.2v2.6H13z" />
      <circle cx="7" cy="18.4" r="1.8" />
      <circle cx="17.2" cy="18.4" r="1.8" />
    </>
  ),
  star: (
    <path d="M12 3.4l2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
  ),
  lock: (
    <>
      <rect x="4.8" y="10.4" width="14.4" height="9.6" rx="2.2" />
      <path d="M8.3 10.4V7.9a3.7 3.7 0 0 1 7.4 0v2.5" />
    </>
  ),
  'check-badge': (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M8.2 12.3l2.7 2.7 4.9-5.3" />
    </>
  ),
  sparkle: (
    <>
      <path d="M10.4 3.4l1.6 4.3 4.3 1.6-4.3 1.6-1.6 4.3-1.6-4.3L4.5 9.3l4.3-1.6z" />
      <path d="M18 14.6l.8 2.1 2.1.8-2.1.8-.8 2.1-.8-2.1-2.1-.8 2.1-.8z" />
    </>
  ),
  phone: (
    <path d="M6.3 3.4h3.1l1.5 3.7-2 1.4a11.4 11.4 0 0 0 5.3 5.3l1.4-2 3.7 1.5v3.1a1.7 1.7 0 0 1-1.9 1.7C11.2 17.4 6.6 12.8 4.5 5.3a1.7 1.7 0 0 1 1.8-1.9z" />
  ),
  mail: (
    <>
      <rect x="3" y="5.4" width="18" height="13.2" rx="2.2" />
      <path d="M3.7 7 12 13l8.3-6" />
    </>
  ),
  whatsapp: (
    <path d="M12 3.2a8.8 8.8 0 0 0-7.5 13.4L3.3 20.7l4.3-1.2A8.8 8.8 0 1 0 12 3.2zm4.4 12c-.2.6-1.2 1.1-1.7 1.1-1.3.1-2.9-.9-4.1-2s-2.1-2.8-2-4.1c0-.5.5-1.5 1.1-1.7.3-.1.6 0 .7.3l.7 1.5c.1.3 0 .5-.2.7l-.4.4c-.1.2-.2.4 0 .6.4.7 1.4 1.7 2.1 2.1.2.1.4.1.6-.1l.4-.4c.2-.2.4-.3.7-.2l1.5.7c.3.1.4.5.3.8z" />
  ),
  instagram: (
    <>
      <rect x="2.8" y="2.8" width="18.4" height="18.4" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.1" cy="6.9" r="1.1" fill="currentColor" stroke="none" />
    </>
  ),
  map: (
    <>
      <path d="M9.4 4.4 3.6 6.4v13.2l5.8-2 5.2 2 5.8-2V4.4l-5.8 2z" />
      <path d="M9.4 4.4v13.2M14.6 6.4v13.2" />
    </>
  ),
  grid: (
    <>
      <rect x="3.6" y="3.6" width="7" height="7" rx="1.8" />
      <rect x="13.4" y="3.6" width="7" height="7" rx="1.8" />
      <rect x="3.6" y="13.4" width="7" height="7" rx="1.8" />
      <rect x="13.4" y="13.4" width="7" height="7" rx="1.8" />
    </>
  ),
  filter: <path d="M3.4 5.4h17.2l-6.6 7.7v5.9l-4 1.6v-7.5z" />,
  logout: (
    <>
      <path d="M15.4 12H5.6M9.2 8.4 5.6 12l3.6 3.6" />
      <path d="M13 4.6h4.4a2 2 0 0 1 2 2v10.8a2 2 0 0 1-2 2H13" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M12 7.4V12l3.4 2" />
    </>
  ),
  gift: (
    <>
      <rect x="3.4" y="9.4" width="17.2" height="10.6" rx="1.8" />
      <path d="M3.4 13.4h17.2M12 9.4V20" />
      <path d="M12 9.4C10.6 6.6 9.4 5.4 7.8 5.4a2.2 2.2 0 0 0 0 4zM12 9.4c1.4-2.8 2.6-4 4.2-4a2.2 2.2 0 0 1 0 4z" />
    </>
  ),
  eye: (
    <>
      <path d="M2.4 12S6 5.8 12 5.8 21.6 12 21.6 12 18 18.2 12 18.2 2.4 12 2.4 12z" />
      <circle cx="12" cy="12" r="3.1" />
    </>
  ),
  'eye-off': (
    <>
      <path d="M9.6 6.2A9.6 9.6 0 0 1 12 5.8c6 0 9.6 6.2 9.6 6.2a17 17 0 0 1-2.7 3.4M6.9 7.8A16.6 16.6 0 0 0 2.4 12S6 18.2 12 18.2a9.9 9.9 0 0 0 3.4-.6" />
      <path d="M9.9 9.9a3.1 3.1 0 0 0 4.3 4.3" />
      <path d="M4.2 4.2 19.8 19.8" />
    </>
  ),
  check: <path d="M4.8 12.6 9.6 17.4 19.2 6.6" />,
  plus: <path d="M12 5.4v13.2M5.4 12h13.2" />,
  link: (
    <>
      <path d="M10.2 13.8a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1.2 1.2" />
      <path d="M13.8 10.2a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1.2-1.2" />
    </>
  ),
  share: (
    <>
      <circle cx="18" cy="5.4" r="2.4" />
      <circle cx="6" cy="12" r="2.4" />
      <circle cx="18" cy="18.6" r="2.4" />
      <path d="M8.1 10.8l7.8-4.2M8.1 13.2l7.8 4.2" />
    </>
  ),
  minus: <path d="M5.4 12h13.2" />,
  trash: (
    <>
      <path d="M4.4 7.2h15.2M9.6 7.2V5.4a1.2 1.2 0 0 1 1.2-1.2h2.4a1.2 1.2 0 0 1 1.2 1.2v1.8" />
      <path d="M6.4 7.2l.9 11.4a1.6 1.6 0 0 0 1.6 1.4h6.2a1.6 1.6 0 0 0 1.6-1.4l.9-11.4" />
      <path d="M10.4 10.8v5.6M13.6 10.8v5.6" />
    </>
  ),
  refresh: (
    <>
      <path d="M20 12a8 8 0 1 1-2.6-5.9" />
      <path d="M20.4 4.6v5.2h-5.2" />
    </>
  ),
  alert: (
    <>
      <path d="M12 4.4 21 19.6H3z" />
      <path d="M12 9.6v4.6" />
      <circle cx="12" cy="16.9" r="0.9" fill="currentColor" stroke="none" />
    </>
  ),
  'alert-octagon': (
    <>
      <path d="M8.3 3.2h7.4l5.1 5.1v7.4l-5.1 5.1H8.3l-5.1-5.1V8.3z" />
      <path d="M12 7.6v5.4" />
      <circle cx="12" cy="16.2" r="0.95" fill="currentColor" stroke="none" />
    </>
  ),
  card: (
    <>
      <rect x="2.6" y="5.4" width="18.8" height="13.2" rx="2.2" />
      <path d="M2.6 9.8h18.8" />
    </>
  ),
  'chart-bar': (
    <>
      <path d="M3.4 20.4h17.2" />
      <path d="M6.4 20.4v-6.8M11.2 20.4V7.6M16 20.4v-4.4M20.6 20.4V4.4" />
    </>
  ),
  'chart-line': (
    <>
      <path d="M3.4 3.6v16.8h17.2" />
      <path d="M6.6 15.4l4-4.4 3.2 2.6 5-6" />
    </>
  ),
  users: (
    <>
      <circle cx="9.4" cy="8.2" r="3.4" />
      <path d="M3 20.2c1.1-3.4 3.5-5.1 6.4-5.1s5.3 1.7 6.4 5.1" />
      <path d="M16 5.2a3.4 3.4 0 0 1 0 6.6M17.6 15.6c2 .7 3.4 2.2 4.2 4.6" />
    </>
  ),
  tag: (
    <>
      <path d="M12.6 3.4H20a.6.6 0 0 1 .6.6v7.4a1.6 1.6 0 0 1-.47 1.13l-7.2 7.2a1.6 1.6 0 0 1-2.26 0l-6.54-6.54a1.6 1.6 0 0 1 0-2.26l7.2-7.2a1.6 1.6 0 0 1 1.13-.47z" />
      <circle cx="16.4" cy="7.6" r="1.4" />
    </>
  ),
  rupee: (
    <>
      <path d="M7.4 4.4h9.2M7.4 8.6h9.2" />
      <path d="M14.8 4.4c0 4-2.6 6.2-7.4 6.2h1.6l7.6 9" />
    </>
  ),
  receipt: (
    <>
      <path d="M5.4 3.4h13.2v17.2l-2.2-1.4-2.2 1.4-2.2-1.4-2.2 1.4-2.2-1.4-2.2 1.4z" />
      <path d="M8.6 8h6.8M8.6 12h6.8" />
    </>
  ),
  image: (
    <>
      <rect x="3.2" y="4.6" width="17.6" height="14.8" rx="2.2" />
      <circle cx="8.6" cy="9.8" r="1.6" />
      <path d="M3.6 17l4.8-4.6 3.6 3.2 3-2.6 5.4 4.4" />
    </>
  ),
  pencil: (
    <>
      <path d="M16.2 3.9l3.9 3.9-11 11H5.2v-3.9z" />
      <path d="M13.6 6.5l3.9 3.9" />
    </>
  ),
  sort: <path d="M8.4 9.4L12 5.8l3.6 3.6M8.4 14.6L12 18.2l3.6-3.6" />,
  'arrow-up': <path d="M12 19.4V5.2M5.6 11.6L12 5.2l6.4 6.4" />,
  'arrow-down': <path d="M12 4.6v14.2M5.6 12.4L12 18.8l6.4-6.4" />,
  download: (
    <>
      <path d="M12 3.8v11.4M7.4 10.8L12 15.4l4.6-4.6" />
      <path d="M4.4 19.6h15.2" />
    </>
  ),
  upload: (
    <>
      <path d="M12 15.4V4M7.4 8.6L12 4l4.6 4.6" />
      <path d="M4.4 19.6h15.2" />
    </>
  ),
  folder: (
    <path d="M3.4 6.6a1.6 1.6 0 0 1 1.6-1.6h3.7l2 2.4h7.9a1.6 1.6 0 0 1 1.6 1.6v8.8a1.6 1.6 0 0 1-1.6 1.6H5a1.6 1.6 0 0 1-1.6-1.6z" />
  ),
  clipboard: (
    <>
      <rect x="5.4" y="4.6" width="13.2" height="15.2" rx="2" />
      <path d="M9.2 4.6V3.4h5.6v1.2" />
      <path d="M9 11h6M9 15h4" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.6" y="5.4" width="16.8" height="14.4" rx="2.2" />
      <path d="M3.6 10h16.8M8.4 3.4v3.6M15.6 3.4v3.6" />
    </>
  ),
  megaphone: (
    <>
      <path d="M4 10.4l12.4-4.8v11.6L4 12.4z" />
      <path d="M16.4 8.4a3 3 0 0 1 0 6.6" />
      <path d="M6.6 12.9v4.3a1.6 1.6 0 0 0 3.1.5l.7-2.1" />
    </>
  ),
  layers: (
    <>
      <path d="M12 3.6l8.4 4.2-8.4 4.2L3.6 7.8z" />
      <path d="M3.6 12.4L12 16.6l8.4-4.2" />
      <path d="M3.6 16.6L12 20.8l8.4-4.2" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3.4v2.4M12 18.2v2.4M4.9 7.8l2.1 1.2M17 15l2.1 1.2M4.9 16.2L7 15M17 9l2.1-1.2" />
    </>
  ),
  dot: <circle cx="12" cy="12" r="4.4" fill="currentColor" stroke="none" />,
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5.5" />
      <circle cx="12" cy="7.6" r="0.9" fill="currentColor" stroke="none" />
    </>
  ),
};

export default function Icon({
  name,
  size = 20,
  strokeWidth = 1.75,
  className = '',
  ...rest
}) {
  const glyph = ICONS[name];
  if (!glyph) return null;
  const solid = SOLID.has(name);
  return (
    <svg
      className={className ? `rdf-icon ${className}` : 'rdf-icon'}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={solid ? 'currentColor' : 'none'}
      stroke={solid ? 'none' : 'currentColor'}
      strokeWidth={solid ? undefined : strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {glyph}
    </svg>
  );
}
