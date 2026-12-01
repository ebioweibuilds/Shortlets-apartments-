import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/siteData';

export function FloatingWhatsApp() {
  const whatsappHref = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}, I would like to enquire about a shortlet stay in Benin City.`
  );

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Structured Apartments & Terraces on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-13 w-13 items-center justify-center rounded-full drop-shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B7B3A]"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-13 w-13">
        <path
          fill="#25D366"
          d="M12.04 1.2C6.14 1.2 1.33 6.01 1.33 11.91c0 1.94.52 3.84 1.51 5.5L1.2 22.8l5.56-1.46c1.61.88 3.43 1.35 5.28 1.35 5.9 0 10.71-4.81 10.71-10.71C22.75 6.01 17.94 1.2 12.04 1.2Z"
        />
        <path
          fill="#FFFFFF"
          transform="translate(12.04, 11.91) scale(0.84) translate(-12.04, -11.91)"
          d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm0 18.14c-1.49 0-2.94-.4-4.21-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.37c0-4.55 3.7-8.25 8.26-8.25 4.55 0 8.25 3.7 8.25 8.25 0 4.56-3.7 8.26-8.25 8.26Zm4.53-6.18c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.06.41 1.42.53.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.1-.23-.17-.47-.29Z"
        />
      </svg>
    </a>
  );
}
