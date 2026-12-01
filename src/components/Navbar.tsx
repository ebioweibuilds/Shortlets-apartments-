import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/siteData';

const NAV_LINKS = [
  { label: 'Apartments', href: '#apartments' },
  { label: 'About', href: '#about' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const headerWhatsappHref = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}, I would like to enquire about booking a shortlet apartment in Benin City.`
  );

  return (
    <header
      id="top"
      className="relative z-30 border-b border-white/10 bg-[#141412]/95 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-serif text-[17px] sm:text-xl font-medium tracking-tight text-[#FAF8F5] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A462]"
        >
          {BUSINESS_INFO.name}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-normal tracking-[0.01em] text-[#D6D1C7]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#FAF8F5] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#C6A462] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A462]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile drawer trigger */}
        <div className="flex items-center shrink-0">
          <a
            href={headerWhatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex items-center justify-center rounded-full bg-[#C6A462] px-5 py-2 text-xs font-semibold tracking-wide text-[#141412] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#D8B979] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F5]"
          >
            Book on WhatsApp
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#1E1E1B] text-[#FAF8F5] transition-colors hover:border-[#C6A462]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A462]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-white/10 bg-[#181816] px-4 py-5 sm:px-6"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center border-b border-white/10 text-sm font-medium text-[#FAF8F5]/90 transition-colors hover:text-[#E3C98F]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#booking"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center border-b border-white/10 text-sm font-medium text-[#FAF8F5]/90 transition-colors hover:text-[#E3C98F]"
            >
              Booking Enquiry
            </a>
          </nav>
          <div className="mt-5">
            <a
              href={headerWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#C6A462] px-5 py-2.5 text-sm font-semibold text-[#141412] transition-colors hover:bg-[#D8B979]"
            >
              Book on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
