import { useState } from 'react';
import { AboutAmenitiesSection } from './components/AboutAmenitiesSection';
import { ApartmentsSection } from './components/ApartmentsSection';
import { FaqSection, Footer, TestimonialsSection } from './components/FaqTestimonialsFooter';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { LocationBookingSection } from './components/LocationBookingSection';
import { Navbar } from './components/Navbar';

export default function App() {
  const [selectedApartment, setSelectedApartment] = useState<string>('Any available apartment');

  const handleSelectApartment = (apartmentName: string) => {
    setSelectedApartment(apartmentName);
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    const nameInput = document.getElementById('guest-name') as HTMLInputElement | null;
    if (nameInput) {
      nameInput.focus({ preventScroll: true });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#141412] text-[#1C1C1A]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ApartmentsSection onSelectApartment={handleSelectApartment} />
        <AboutAmenitiesSection />
        <GallerySection />
        <LocationBookingSection
          selectedApartment={selectedApartment}
          onApartmentChange={setSelectedApartment}
        />
        <FaqSection />
        <TestimonialsSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
