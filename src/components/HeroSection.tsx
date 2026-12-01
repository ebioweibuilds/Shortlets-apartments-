import { ArrowDownRight, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS_INFO, buildWhatsAppUrl, getMediaById } from '../data/siteData';

export function HeroSection() {
  const heroMedia = getMediaById('hero-main');
  const heroWhatsappHref = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}, I would like to book a stay in Benin City.`
  );

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[#141412] text-[#FAF8F5]"
    >
      {/* Hero Background Image with Atmospheric Evening Vignette */}
      <div className="absolute inset-0">
        {heroMedia?.src && (
          <img
            src={heroMedia.src}
            alt={heroMedia.alt}
            loading="eager"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center scale-[1.01]"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#11110F]/92 via-[#11110F]/72 to-[#11110F]/38"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#141412] via-[#141412]/25 to-[#141412]/40"
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-20 pb-14 sm:px-6 sm:pt-28 sm:pb-20 lg:px-8 lg:pt-36 lg:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="mb-4 text-xs sm:text-sm font-medium tracking-[0.2em] uppercase text-[#E3C98F]">
            Benin City &middot; Edo State, Nigeria
          </p>

          <h1
            id="hero-heading"
            className="font-serif text-[clamp(2.5rem,5.2vw,4.35rem)] font-normal leading-[1.06] tracking-tight text-[#FAF8F5] text-balance"
          >
            Your Comfort, Our Priority.
          </h1>

          <div className="mt-6 h-[1px] w-16 bg-[#C6A462]/70" aria-hidden="true" />

          <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed tracking-[0.01em] text-[#E8E3DA] font-normal">
            Thoughtfully curated, fully furnished shortlet apartments in Benin City designed for
            calm stays, dependable 24/7 power supply, high-speed Wi-Fi, and discreet security.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#apartments"
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-[#C6A462] px-5 py-2 text-xs sm:text-sm font-semibold tracking-wide text-[#141412] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#D8B979] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F5]"
            >
              <span>Explore Apartments</span>
              <ArrowDownRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
            </a>

            <a
              href={heroWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-[#FAF8F5]/35 bg-[#141412]/60 backdrop-blur-sm px-5 py-2 text-xs sm:text-sm font-medium tracking-wide text-[#FAF8F5] whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#C6A462] hover:bg-[#1E1E1B]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A462]"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#C6A462]" strokeWidth={1.8} aria-hidden="true" />
              <span>Book Your Stay</span>
            </a>
          </div>
        </motion.div>

        {/* Quiet 4-column Hospitality Baseline Strip */}
        <div className="mt-16 sm:mt-24 border-t border-white/12 pt-7 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-5 text-sm">
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#E3C98F]/90">Residences</p>
            <p className="mt-1 font-medium tracking-[0.01em] text-[#FAF8F5]">
              Fully Furnished Apartments
            </p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#E3C98F]/90">Electricity</p>
            <p className="mt-1 font-medium tracking-[0.01em] text-[#FAF8F5]">24/7 Power Supply</p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#E3C98F]/90">
              Connectivity
            </p>
            <p className="mt-1 font-medium tracking-[0.01em] text-[#FAF8F5]">High-Speed Wi-Fi</p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#E3C98F]/90">
              Peace of Mind
            </p>
            <p className="mt-1 font-medium tracking-[0.01em] text-[#FAF8F5]">Dedicated Security</p>
          </div>
        </div>
      </div>
    </section>
  );
}
