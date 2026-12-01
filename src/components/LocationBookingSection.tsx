import { FormEvent, useEffect, useRef, useState } from 'react';
import { Calendar, Mail, MapPin, MessageCircle, Phone, Users } from 'lucide-react';
import { APARTMENTS, BUSINESS_INFO, buildWhatsAppUrl } from '../data/siteData';

interface LocationBookingSectionProps {
  selectedApartment: string;
  onApartmentChange: (name: string) => void;
}

export function LocationBookingSection({
  selectedApartment,
  onApartmentChange,
}: LocationBookingSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('1 Guest');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [readyWhatsappUrl, setReadyWhatsappUrl] = useState<string | null>(null);

  const hiddenLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    setReadyWhatsappUrl(null);
  }, [name, phone, selectedApartment, checkIn, checkOut, guests, message]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName) {
      setErrorMsg('Please enter your name so we know who we are speaking with.');
      return;
    }

    if (!trimmedPhone || trimmedPhone.length < 7) {
      setErrorMsg('Please enter a valid phone or WhatsApp number.');
      return;
    }

    if (checkIn && checkOut && checkOut < checkIn) {
      setErrorMsg('Check-out date cannot be earlier than check-in date.');
      return;
    }

    const lines = [
      `Hello ${BUSINESS_INFO.name}, I would like to make a booking enquiry:`,
      `• Name: ${trimmedName}`,
      `• Phone: ${trimmedPhone}`,
      `• Apartment of Interest: ${selectedApartment || 'Any available apartment'}`,
      `• Check-in Date: ${checkIn || 'To be discussed'}`,
      `• Check-out Date: ${checkOut || 'To be discussed'}`,
      `• Number of Guests: ${guests}`,
    ];

    if (message.trim()) {
      lines.push(`• Message: ${message.trim()}`);
    }

    const whatsappUrl = buildWhatsAppUrl(lines.join('\n'));
    setReadyWhatsappUrl(whatsappUrl);

    if (hiddenLinkRef.current) {
      hiddenLinkRef.current.href = whatsappUrl;
      hiddenLinkRef.current.click();
    }
  };

  const directBookingHref = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}, I would like to enquire about booking a shortlet apartment in Benin City.`
  );

  const directionsHref = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}, could you please share your exact Benin City location pin and directions?`
  );

  return (
    <>
      {/* LOCATION SECTION */}
      <section
        id="location"
        aria-labelledby="location-heading"
        className="bg-[#F3EFE8] py-20 sm:py-28 border-b border-[#1C1C1A]/10"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9B7B3A]">
                Location
              </p>
              <h2
                id="location-heading"
                className="mt-2.5 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-normal tracking-tight text-[#1C1C1A] text-balance"
              >
                Benin City, Edo State
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#57534E]">
                Conveniently situated for guests seeking a serene shortlet in Benin City, Edo State.
                Whether you are visiting for work, family gatherings, or a quiet getaway, our
                serviced apartments keep you connected to key parts of the city.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                Exact directions and the live map pin are shared directly upon enquiry to maintain
                guest privacy and security.
              </p>

              <div className="mt-7">
                <a
                  href={directionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border border-[#1C1C1A] bg-[#FAF8F5] px-5 py-2 text-xs sm:text-sm font-medium text-[#1C1C1A] transition-colors hover:bg-[#1C1C1A] hover:text-[#FAF8F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B7B3A]"
                >
                  <MapPin className="h-4 w-4 text-[#9B7B3A]" strokeWidth={1.7} aria-hidden="true" />
                  <span>Request Location Pin on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Simplified Google Maps Embed Placeholder */}
            <div className="lg:col-span-7">
              <div
                aria-label="Google Maps embed placeholder for Benin City, Edo State"
                className="relative flex aspect-[16/10] w-full flex-col items-center justify-center rounded-2xl bg-[#FAF8F5] border border-[#C6A462]/55 p-6 sm:p-8 text-center shadow-[0_14px_34px_-22px_rgba(28,28,26,0.2)]"
              >
                <div className="relative z-10 max-w-md flex flex-col items-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#C6A462]/55 bg-[#F3EFE8] text-[#9B7B3A]">
                    <MapPin className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                  </div>
                  <p className="mt-4 text-[11px] font-medium tracking-[0.18em] uppercase text-[#9B7B3A]">
                    Google Maps Embed Placeholder
                  </p>
                  <p className="mt-2 font-serif text-2xl font-medium text-[#1C1C1A]">
                    Benin City, Edo State, Nigeria
                  </p>
                  <p className="mt-2 text-sm text-[#57534E]">
                    Replace this container with the verified Google Maps iframe embed once the
                    exact property address is ready to publish.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MOODY CONCIERGE BOOKING ENQUIRY SECTION */}
      <section
        id="booking"
        aria-labelledby="booking-heading"
        className="bg-[#141412] py-20 sm:py-28 border-b border-white/10"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-[#C6A462]/25 bg-[#FAF8F5] shadow-[0_28px_70px_-24px_rgba(0,0,0,0.85)]">
            {/* Left Dark Hospitality Panel */}
            <div className="lg:col-span-5 bg-[#1E1E1B] text-[#FAF8F5] p-8 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#C6A462]/20">
              <div>
                <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#E3C98F]">
                  Reservations &amp; Concierge
                </p>
                <h2
                  id="booking-heading"
                  className="mt-2.5 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#FAF8F5] text-balance"
                >
                  Plan Your Stay With Us
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed tracking-[0.01em] text-[#D6D1C7]">
                  Complete the enquiry form to send your preferred dates straight to our WhatsApp
                  desk, or start a chat immediately to confirm availability and nightly rates.
                </p>

                <div className="mt-8 space-y-4 border-t border-white/10 pt-6 text-sm">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="flex items-center gap-3 text-[#FAF8F5]/90 hover:text-[#E3C98F] transition-colors"
                  >
                    <Phone className="h-4 w-4 text-[#C6A462] shrink-0" aria-hidden="true" />
                    <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="flex items-center gap-3 text-[#FAF8F5]/90 hover:text-[#E3C98F] transition-colors break-all"
                  >
                    <Mail className="h-4 w-4 text-[#C6A462] shrink-0" aria-hidden="true" />
                    <span>{BUSINESS_INFO.email}</span>
                  </a>
                  <div className="flex items-center gap-3 text-[#FAF8F5]/90">
                    <MapPin className="h-4 w-4 text-[#C6A462] shrink-0" aria-hidden="true" />
                    <span>{BUSINESS_INFO.location}</span>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-white/10">
                <a
                  href={directBookingHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#C6A462] px-6 py-3 text-sm font-semibold tracking-wide text-[#141412] transition-colors hover:bg-[#D8B979] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F5]"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                  <span>Book on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Booking Form */}
            <div className="lg:col-span-7 bg-[#FAF8F5] p-6 sm:p-10">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="guest-name"
                      className="block text-xs font-medium uppercase tracking-[0.1em] text-[#1C1C1A]"
                    >
                      Full Name <span className="text-[#9B7B3A]">*</span>
                    </label>
                    <input
                      id="guest-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="mt-2 block w-full min-h-[44px] rounded-xl border border-[#1C1C1A]/15 bg-white px-3.5 py-2.5 text-sm text-[#1C1C1A] placeholder:text-[#57534E]/55 focus:border-[#9B7B3A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="guest-phone"
                      className="block text-xs font-medium uppercase tracking-[0.1em] text-[#1C1C1A]"
                    >
                      Phone / WhatsApp <span className="text-[#9B7B3A]">*</span>
                    </label>
                    <input
                      id="guest-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+234 ..."
                      className="mt-2 block w-full min-h-[44px] rounded-xl border border-[#1C1C1A]/15 bg-white px-3.5 py-2.5 text-sm text-[#1C1C1A] placeholder:text-[#57534E]/55 focus:border-[#9B7B3A] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="apartment-select"
                      className="block text-xs font-medium uppercase tracking-[0.1em] text-[#1C1C1A]"
                    >
                      Apartment of Interest
                    </label>
                    <select
                      id="apartment-select"
                      value={selectedApartment}
                      onChange={(e) => onApartmentChange(e.target.value)}
                      className="mt-2 block w-full min-h-[44px] rounded-xl border border-[#1C1C1A]/15 bg-white px-3.5 py-2.5 text-sm text-[#1C1C1A] focus:border-[#9B7B3A] focus:outline-none"
                    >
                      <option value="Any available apartment">Any available apartment</option>
                      {APARTMENTS.map((apt) => (
                        <option key={apt.id} value={apt.name}>
                          {apt.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="guest-count"
                      className="block text-xs font-medium uppercase tracking-[0.1em] text-[#1C1C1A]"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 text-[#9B7B3A]" aria-hidden="true" />
                        Number of Guests
                      </span>
                    </label>
                    <select
                      id="guest-count"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="mt-2 block w-full min-h-[44px] rounded-xl border border-[#1C1C1A]/15 bg-white px-3.5 py-2.5 text-sm text-[#1C1C1A] focus:border-[#9B7B3A] focus:outline-none"
                    >
                      <option value="1 Guest">1 Guest</option>
                      <option value="2 Guests">2 Guests</option>
                      <option value="3 Guests">3 Guests</option>
                      <option value="4 Guests">4 Guests</option>
                      <option value="5+ Guests">5+ Guests</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="check-in"
                      className="block text-xs font-medium uppercase tracking-[0.1em] text-[#1C1C1A]"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-[#9B7B3A]" aria-hidden="true" />
                        Check-in Date
                      </span>
                    </label>
                    <input
                      id="check-in"
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="mt-2 block w-full min-h-[44px] rounded-xl border border-[#1C1C1A]/15 bg-white px-3.5 py-2.5 text-sm text-[#1C1C1A] focus:border-[#9B7B3A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="check-out"
                      className="block text-xs font-medium uppercase tracking-[0.1em] text-[#1C1C1A]"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-[#9B7B3A]" aria-hidden="true" />
                        Check-out Date
                      </span>
                    </label>
                    <input
                      id="check-out"
                      type="date"
                      min={checkIn || undefined}
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="mt-2 block w-full min-h-[44px] rounded-xl border border-[#1C1C1A]/15 bg-white px-3.5 py-2.5 text-sm text-[#1C1C1A] focus:border-[#9B7B3A] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="guest-message"
                    className="block text-xs font-medium uppercase tracking-[0.1em] text-[#1C1C1A]"
                  >
                    Message or Special Requests
                  </label>
                  <textarea
                    id="guest-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share arrival time, questions, or stay preferences..."
                    className="mt-2 block w-full rounded-xl border border-[#1C1C1A]/15 bg-white px-3.5 py-2.5 text-sm text-[#1C1C1A] placeholder:text-[#57534E]/55 focus:border-[#9B7B3A] focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-900"
                  >
                    {errorMsg}
                  </p>
                )}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3">
                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#141412] px-6 py-3 text-sm font-medium tracking-wide text-[#FAF8F5] transition-colors duration-200 hover:bg-[#C6A462] hover:text-[#141412] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B7B3A]"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                    <span>Send Enquiry via WhatsApp</span>
                  </button>
                </div>

                <a
                  ref={hiddenLinkRef}
                  href={readyWhatsappUrl ?? directBookingHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sr-only"
                  tabIndex={-1}
                >
                  Open WhatsApp Enquiry
                </a>

                {readyWhatsappUrl && (
                  <div className="rounded-xl border border-[#C6A462] bg-[#F3EFE8] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p className="text-xs text-[#1C1C1A]">
                      Your WhatsApp enquiry message is prepared. If WhatsApp did not open
                      automatically, tap below.
                    </p>
                    <a
                      href={readyWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#141412] px-4 py-2 text-xs font-medium text-[#FAF8F5] hover:bg-[#C6A462] hover:text-[#141412]"
                    >
                      <span>Open WhatsApp</span>
                    </a>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
