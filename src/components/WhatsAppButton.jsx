import '../styles/WhatsAppButton.css';

const WHATSAPP_NUMBER = '917437999555'; // 91 country code + number
const DEFAULT_MESSAGE = encodeURIComponent(
  'Hi! I have a question about Rohini Dry Fruits.',
);

export default function WhatsAppButton() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${DEFAULT_MESSAGE}`;

  return (
    <a
      className="wa-float"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat with us on WhatsApp"
    >
      {/* WhatsApp SVG icon */}
      <svg
        className="wa-icon"
        viewBox="0 0 32 32"
        xmlns="http://www.w3.org/2000/svg"
        fill="currentColor"
      >
        <path d="M16 0C7.163 0 0 7.163 0 16c0 2.824.738 5.474 2.027 7.779L0 32l8.468-2.001A15.93 15.93 0 0016 32c8.837 0 16-7.163 16-16S24.837 0 16 0zm0 29.333a13.27 13.27 0 01-6.784-1.855l-.486-.289-5.027 1.187 1.225-4.896-.317-.503A13.27 13.27 0 012.667 16C2.667 8.636 8.636 2.667 16 2.667S29.333 8.636 29.333 16 23.364 29.333 16 29.333zm7.28-9.907c-.4-.2-2.364-1.165-2.73-1.297-.366-.133-.633-.2-.9.2s-1.032 1.298-1.265 1.564c-.233.267-.466.3-.866.1-.4-.2-1.69-.623-3.219-1.984-1.19-1.06-1.993-2.37-2.226-2.77-.233-.4-.025-.616.175-.815.18-.179.4-.467.6-.7.2-.233.266-.4.4-.666.133-.267.066-.5-.033-.7-.1-.2-.9-2.165-1.232-2.965-.325-.78-.655-.674-.9-.686l-.766-.013c-.267 0-.7.1-1.066.5s-1.4 1.366-1.4 3.33 1.433 3.865 1.633 4.132c.2.267 2.82 4.306 6.832 6.036.955.412 1.7.658 2.28.843.958.306 1.83.263 2.52.16.769-.114 2.364-.967 2.697-1.9.333-.934.333-1.733.233-1.9-.1-.167-.366-.267-.766-.467z" />
      </svg>
    </a>
  );
}
