import { ArrowRight, MessageCircle } from 'lucide-react';
import { APARTMENTS, BUSINESS_INFO, buildWhatsAppUrl } from '../data/siteData';
import { PhotoSlot } from './PhotoSlot';

interface ApartmentsSectionProps {
  onSelectApartment: (apartmentName: string) => void;
}

export function ApartmentsSection({ onSelectApartment }: ApartmentsSectionProps) {
  return (
    <section
      id="apartments"
      aria-labelledby="apartments-heading"
      className="bg-[#141412] text-[#FAF8F5] py-20 sm:py-28 border-b border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#E3C98F]">
              Our Residences
            </p>
            <h2
              id="apartments-heading"
              className="mt-2.5 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-normal tracking-tight text-[#FAF8F5] text-balance"
            >
              Shortlet Apartments in Benin City
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base leading-relaxed tracking-[0.01em] text-[#D6D1C7]">
            Choose a residence to enquire directly on WhatsApp or pre-fill the booking form with
            your preferred stay dates.
          </p>
        </div>

        {/* Apartment Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {APARTMENTS.map((apartment, index) => {
            const whatsappHref = buildWhatsAppUrl(
              `Hello ${BUSINESS_INFO.name}, I would like to enquire about ${apartment.name} in Benin City. Could you please share availability and rates?`
            );

            return (
              <article
                key={apartment.id}
                className="group flex flex-col rounded-2xl overflow-hidden bg-[#1E1E1B] border border-[#C6A462]/22 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.75)] transition-all duration-200 hover:border-[#C6A462]/65"
              >
                {/* Apartment Image Slot */}
                <PhotoSlot
                  mediaId={apartment.mediaId}
                  aspectClass="aspect-[4/3]"
                  labelOverride={apartment.name}
                  roundedVariant="top"
                  className="border-0 border-b border-[#C6A462]/40"
                />

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  {/* Unboxed Metadata Line */}
                  <div className="flex items-center gap-2 text-xs tracking-[0.01em] text-[#B8B2A6]">
                    <span className="font-medium text-[#E3C98F] tabular-nums">
                      0{index + 1}
                    </span>
                    <span aria-hidden="true">&middot;</span>
                    <span>{apartment.bedroomLabel}</span>
                  </div>

                  <h3 className="mt-2 font-serif text-2xl sm:text-[1.65rem] font-medium text-[#FAF8F5]">
                    {apartment.name}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed tracking-[0.01em] text-[#D6D1C7]">
                    {apartment.summary}
                  </p>

                  {/* Key Amenities in rectangular bubbles */}
                  <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap gap-2">
                    {apartment.amenities.map((amenity) => (
                      <span
                        key={amenity}
                        className="inline-flex items-center rounded-md border border-[#C6A462]/30 bg-[#272723] px-2.5 py-1 text-xs font-medium text-[#EFECE6]"
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>

                  {/* Price & Dual Direct Actions */}
                  <div className="mt-auto pt-6 flex flex-col gap-2.5">
                    <div className="flex items-baseline justify-between border-t border-white/10 pt-4 pb-1">
                      <span className="text-[11px] uppercase tracking-[0.14em] text-[#B8B2A6]">
                        Nightly Rate
                      </span>
                      <span className="font-serif text-xl font-medium text-[#FAF8F5] tabular-nums">
                        {apartment.priceLabel}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectApartment(apartment.name)}
                      className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-[#C6A462] px-4 py-2.5 text-sm font-semibold text-[#141412] whitespace-nowrap transition-colors duration-200 hover:bg-[#D8B979] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F5]"
                    >
                      <span>Book This Room</span>
                      <ArrowRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                    </button>

                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-[#C6A462]/40 bg-transparent px-4 py-2.5 text-sm font-medium text-[#FAF8F5] whitespace-nowrap transition-colors duration-200 hover:border-[#C6A462] hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A462]"
                    >
                      <MessageCircle
                        className="h-4 w-4 text-[#C6A462]"
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                      <span>Enquire on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
