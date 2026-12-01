import { useState } from 'react';
import { ChevronDown, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  BUSINESS_INFO,
  FAQS,
  SHOW_TESTIMONIALS,
  TESTIMONIALS,
  buildWhatsAppUrl,
} from '../data/siteData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-[#FAF8F5] py-20 sm:py-28 border-b border-[#1C1C1A]/10"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9B7B3A]">
            Guest Information
          </p>
          <h2
            id="faq-heading"
            className="mt-2.5 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-normal tracking-tight text-[#1C1C1A] text-balance"
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#57534E]">
            Helpful stay details for guests planning a visit. Items marked{' '}
            <span className="font-medium text-[#1C1C1A]">[to be confirmed]</span> are finalized
            directly with our team on WhatsApp.
          </p>
        </div>

        <div className="mt-12 divide-y divide-[#1C1C1A]/10 border-y border-[#1C1C1A]/10">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="flex w-full min-h-[58px] items-center justify-between gap-4 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B7B3A]"
                >
                  <span className="font-serif text-xl sm:text-2xl font-medium text-[#1C1C1A]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#9B7B3A] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${faq.id}`}
                    className="pb-6 pr-8 text-sm sm:text-base leading-relaxed text-[#57534E]"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  // Hidden until real guest reviews are provided in src/data/siteData.ts
  if (!SHOW_TESTIMONIALS || TESTIMONIALS.length === 0) {
    return null;
  }

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="bg-[#F3EFE8] py-20 sm:py-28 border-b border-[#1C1C1A]/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9B7B3A]">
          Guest Stories
        </p>
        <h2
          id="testimonials-heading"
          className="mt-2.5 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#1C1C1A]"
        >
          What Our Guests Say
        </h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((review) => (
            <blockquote
              key={review.id}
              className="rounded-2xl bg-[#FAF8F5] border border-[#1C1C1A]/10 p-6 flex flex-col justify-between"
            >
              <p className="text-sm sm:text-base leading-relaxed text-[#1C1C1A]">
                &ldquo;{review.quote}&rdquo;
              </p>
              <footer className="mt-5 pt-4 border-t border-[#1C1C1A]/10">
                <p className="font-serif text-lg font-medium text-[#1C1C1A]">
                  {review.guestName}
                </p>
                <p className="text-xs text-[#57534E]">{review.context}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const footerWhatsappHref = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}, I would like to make an enquiry.`
  );

  return (
    <footer className="bg-[#111110] text-[#FAF8F5] pt-16 pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Summary */}
          <div className="lg:col-span-5">
            <p className="font-serif text-2xl font-medium text-[#FAF8F5]">
              {BUSINESS_INFO.name}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed tracking-[0.01em] text-[#B8B2A6]">
              Premium, fully furnished shortlet apartments in Benin City, Edo State, Nigeria—built
              around guest comfort, 24/7 power supply, Wi-Fi, and dedicated security.
            </p>
            <div className="mt-5 flex items-center gap-2 text-xs text-[#E3C98F]">
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{BUSINESS_INFO.location}</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#E3C98F]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D6D1C7]">
              <li>
                <a href="#apartments" className="hover:text-[#E3C98F] transition-colors">
                  Apartments
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#E3C98F] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#amenities" className="hover:text-[#E3C98F] transition-colors">
                  Amenities
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#E3C98F] transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-[#E3C98F] transition-colors">
                  Location
                </a>
              </li>
              <li>
                <a href="#booking" className="hover:text-[#E3C98F] transition-colors">
                  Book Your Stay
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#E3C98F] transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#E3C98F]">
              Direct Contact
            </p>
            <ul className="mt-4 space-y-3 text-sm text-[#D6D1C7]">
              <li>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#E3C98F] transition-colors tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#C6A462]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={footerWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#E3C98F] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#C6A462]" aria-hidden="true" />
                  <span>WhatsApp Booking Desk</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-[#E3C98F] transition-colors break-all"
                >
                  <Mail className="h-4 w-4 text-[#C6A462]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.email}</span>
                </a>
              </li>
            </ul>

            <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#B8B2A6]">
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#E3C98F] transition-colors"
              >
                Instagram: {BUSINESS_INFO.instagramHandle}
              </a>
              <a
                href={BUSINESS_INFO.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#E3C98F] transition-colors"
              >
                TikTok: {BUSINESS_INFO.tiktokHandle}
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#8C877E]">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>Serviced Shortlet Apartments &middot; Benin City, Edo State</p>
        </div>
      </div>
    </footer>
  );
}
