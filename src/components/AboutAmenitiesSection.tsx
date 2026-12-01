import { Armchair, ShieldCheck, Wifi, Zap } from 'lucide-react';
import { AMENITIES, BUSINESS_INFO, buildWhatsAppUrl } from '../data/siteData';

const AMENITY_ICONS = {
  zap: Zap,
  wifi: Wifi,
  shield: ShieldCheck,
  armchair: Armchair,
} as const;

export function AboutAmenitiesSection() {
  const aboutWhatsappHref = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}, I would like to learn more about staying at your apartments in Benin City.`
  );

  return (
    <>
      {/* ABOUT SECTION */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="bg-[#FAF8F5] py-20 sm:py-28 border-b border-[#1C1C1A]/10"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9B7B3A]">
                About Us
              </p>
              <h2
                id="about-heading"
                className="mt-2.5 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-normal tracking-tight text-[#1C1C1A] text-balance"
              >
                Boutique Hospitality in Benin City
              </h2>
              <div className="mt-6 h-[1px] w-14 bg-[#C6A462]" aria-hidden="true" />
            </div>

            <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[#57534E]">
              <p className="text-[#1C1C1A] text-lg sm:text-[1.15rem] font-normal leading-relaxed">
                Structured Apartments &amp; Terraces offers calm, well-kept serviced apartments in
                Benin City for business visitors, returning guests, and families seeking a private
                alternative to conventional hotels.
              </p>
              <p>
                Every residence is prepared with comfort, cleanliness, and everyday convenience in
                mind—pairing tastefully furnished rooms with dependable 24/7 power supply, reliable
                Wi-Fi, and responsive guest support from enquiry to check-out.
              </p>

              <div className="pt-6 border-t border-[#1C1C1A]/10 grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <p className="font-serif text-xl font-medium text-[#1C1C1A]">Quiet Comfort</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#57534E]">
                    Peaceful interiors arranged for restful nights and productive days.
                  </p>
                </div>
                <div>
                  <p className="font-serif text-xl font-medium text-[#1C1C1A]">Ready Spaces</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#57534E]">
                    Fully furnished rooms prepared ahead of every guest arrival.
                  </p>
                </div>
                <div>
                  <p className="font-serif text-xl font-medium text-[#1C1C1A]">Direct Service</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#57534E]">
                    Fast, personal communication on WhatsApp before and during your stay.
                  </p>
                </div>
              </div>

              <div className="pt-3">
                <a
                  href={aboutWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#1C1C1A] border-b border-[#C6A462] pb-1 transition-colors hover:text-[#9B7B3A]"
                >
                  Speak with our team on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AMENITIES SECTION */}
      <section
        id="amenities"
        aria-labelledby="amenities-heading"
        className="bg-[#F3EFE8] py-20 sm:py-28 border-b border-[#1C1C1A]/10"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9B7B3A]">
              Standard Essentials
            </p>
            <h2
              id="amenities-heading"
              className="mt-2.5 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-normal tracking-tight text-[#1C1C1A] text-balance"
            >
              Everything Needed for an Effortless Stay
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#57534E]">
              Every apartment at Structured Apartments &amp; Terraces includes essential utilities
              and security so you can settle in comfortably from the moment you arrive.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {AMENITIES.map((amenity) => {
              const Icon = AMENITY_ICONS[amenity.iconName];
              return (
                <div
                  key={amenity.id}
                  className="rounded-2xl bg-[#FAF8F5] border border-[#C6A462]/30 p-6 sm:p-7 shadow-[0_12px_30px_-20px_rgba(28,28,26,0.18)] flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C6A462]/75"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C6A462]/50 bg-[#F3EFE8] text-[#9B7B3A]">
                      <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-serif text-2xl font-medium text-[#1C1C1A]">
                      {amenity.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
                      {amenity.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
