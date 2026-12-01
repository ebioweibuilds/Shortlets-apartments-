/**
 * Centralized Image Sources & Business Content
 *
 * Swap in real apartment or gallery photos by updating the `MEDIA_IMAGES` array
 * below. Leave `src` as `null` to display the styled "Photo coming soon" slot.
 */

export interface MediaSourceItem {
  id: string;
  slot: 'hero' | 'apartment' | 'gallery';
  label: string;
  src: string | null;
  alt: string;
}

export const MEDIA_IMAGES: MediaSourceItem[] = [
  {
    id: 'hero-main',
    slot: 'hero',
    label: 'Hero Bedroom Suite',
    src: '/assets/aistudio/IMG_20261201_170524_3e697723.jpg',
    alt: 'Furnished bedroom suite with crisp linens and air conditioning at Structured Apartments & Terraces in Benin City',
  },
  // Apartment Card Image Slots (swap `null` for real local or hosted URLs when ready)
  {
    id: 'apt-1',
    slot: 'apartment',
    label: 'Apartment 1',
    src: null,
    alt: 'Apartment 1 interior at Structured Apartments & Terraces in Benin City',
  },
  {
    id: 'apt-2',
    slot: 'apartment',
    label: 'Apartment 2',
    src: null,
    alt: 'Apartment 2 interior at Structured Apartments & Terraces in Benin City',
  },
  {
    id: 'apt-3',
    slot: 'apartment',
    label: 'Apartment 3',
    src: null,
    alt: 'Apartment 3 terrace suite at Structured Apartments & Terraces in Benin City',
  },
  // Gallery Tile Image Slots (swap `null` for real photos when ready)
  {
    id: 'gal-living',
    slot: 'gallery',
    label: 'Living Space',
    src: null,
    alt: 'Living space at Structured Apartments & Terraces',
  },
  {
    id: 'gal-bedroom',
    slot: 'gallery',
    label: 'Bedroom Suite',
    src: null,
    alt: 'Bedroom suite at Structured Apartments & Terraces',
  },
  {
    id: 'gal-kitchen',
    slot: 'gallery',
    label: 'Kitchen & Dining',
    src: null,
    alt: 'Kitchen and dining area at Structured Apartments & Terraces',
  },
  {
    id: 'gal-terrace',
    slot: 'gallery',
    label: 'Terrace Lounge',
    src: null,
    alt: 'Terrace lounge at Structured Apartments & Terraces',
  },
  {
    id: 'gal-bathroom',
    slot: 'gallery',
    label: 'Private Bathroom',
    src: null,
    alt: 'Private bathroom at Structured Apartments & Terraces',
  },
  {
    id: 'gal-exterior',
    slot: 'gallery',
    label: 'Property Exterior',
    src: null,
    alt: 'Property exterior in Benin City',
  },
];

export const getMediaById = (id: string): MediaSourceItem | undefined =>
  MEDIA_IMAGES.find((item) => item.id === id);

export const BUSINESS_INFO = {
  name: 'Structured Apartments & Terraces',
  location: 'Benin City, Edo State, Nigeria',
  phoneDisplay: '+234 706 860 4049',
  phoneHref: 'tel:+2347068604049',
  whatsappNumber: '2347068604049',
  whatsappBaseUrl: 'https://wa.me/2347068604049',
  email: 'Structureaat@gmail.com',
  instagramHandle: '@structuredterraces',
  instagramUrl: 'https://www.instagram.com/structuredterraces',
  tiktokHandle: '@structuredapartments',
  tiktokUrl: 'https://www.tiktok.com/@structuredapartments',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${BUSINESS_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export interface ApartmentItem {
  id: string;
  mediaId: string;
  name: string;
  bedroomLabel: string;
  summary: string;
  amenities: string[];
  priceLabel: string;
}

export const APARTMENTS: ApartmentItem[] = [
  {
    id: 'apartment-1',
    mediaId: 'apt-1',
    name: 'Apartment 1',
    bedroomLabel: 'Bedroom count [to be confirmed]',
    summary:
      'Well-appointed shortlet residence in Benin City designed for quiet rest, business travel, and effortless short stays.',
    amenities: ['Fully Furnished', '24/7 Power Supply', 'High-Speed Wi-Fi', '24/7 Security'],
    priceLabel: '₦ — / night',
  },
  {
    id: 'apartment-2',
    mediaId: 'apt-2',
    name: 'Apartment 2',
    bedroomLabel: 'Bedroom count [to be confirmed]',
    summary:
      'Spacious serviced apartment crafted for comfort and privacy, complete with essential modern conveniences.',
    amenities: ['Fully Furnished', '24/7 Power Supply', 'High-Speed Wi-Fi', '24/7 Security'],
    priceLabel: '₦ — / night',
  },
  {
    id: 'apartment-3',
    mediaId: 'apt-3',
    name: 'Apartment 3',
    bedroomLabel: 'Bedroom count [to be confirmed]',
    summary:
      'Refined terrace-style living tailored for guests seeking serene boutique hospitality in Edo State.',
    amenities: ['Fully Furnished', '24/7 Power Supply', 'High-Speed Wi-Fi', '24/7 Security'],
    priceLabel: '₦ — / night',
  },
];

export interface GalleryItem {
  id: string;
  mediaId: string;
  title: string;
  category: 'Interiors' | 'Bedrooms' | 'Living Spaces';
  caption: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'tile-living',
    mediaId: 'gal-living',
    title: 'Main Living Area',
    category: 'Living Spaces',
    caption: 'Calm, welcoming lounge spaces designed for unwinding after a day in Benin City.',
  },
  {
    id: 'tile-bedroom',
    mediaId: 'gal-bedroom',
    title: 'Primary Bedroom Suite',
    category: 'Bedrooms',
    caption: 'Restful sleeping quarters prepared with crisp linens and climate control.',
  },
  {
    id: 'tile-kitchen',
    mediaId: 'gal-kitchen',
    title: 'Kitchen & Dining Space',
    category: 'Interiors',
    caption: 'Practical, clean dining and kitchen areas for short or extended stays.',
  },
  {
    id: 'tile-terrace',
    mediaId: 'gal-terrace',
    title: 'Terrace & Relaxation Corner',
    category: 'Living Spaces',
    caption: 'Airy terrace spaces offering peaceful privacy.',
  },
  {
    id: 'tile-bath',
    mediaId: 'gal-bathroom',
    title: 'Private Ensuite Bath',
    category: 'Interiors',
    caption: 'Fresh, well-maintained bathrooms stocked for guest convenience.',
  },
  {
    id: 'tile-exterior',
    mediaId: 'gal-exterior',
    title: 'Residence Grounds',
    category: 'Living Spaces',
    caption: 'Secure residential setting in Benin City, Edo State.',
  },
];

export interface AmenityItem {
  id: string;
  title: string;
  description: string;
  iconName: 'zap' | 'wifi' | 'shield' | 'armchair';
}

export const AMENITIES: AmenityItem[] = [
  {
    id: 'power',
    title: '24/7 Power Supply',
    description:
      'Dependable round-the-clock electricity so your work, air conditioning, and rest continue uninterrupted.',
    iconName: 'zap',
  },
  {
    id: 'wifi',
    title: 'High-Speed Wi-Fi',
    description:
      'Reliable wireless internet across the apartments for remote work, video calls, and evening streaming.',
    iconName: 'wifi',
  },
  {
    id: 'security',
    title: 'Dedicated Security',
    description:
      'Controlled residential access and round-the-clock security presence for complete peace of mind.',
    iconName: 'shield',
  },
  {
    id: 'furnished',
    title: 'Fully Furnished Apartments',
    description:
      'Move-in-ready interiors thoughtfully outfitted with clean furnishings, linens, and everyday essentials.',
    iconName: 'armchair',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: 'checkin-checkout',
    question: 'What are the standard check-in and check-out times?',
    answer:
      'Standard check-in and check-out times are [to be confirmed]. Please reach out to us on WhatsApp when booking if you have specific arrival or departure requests.',
  },
  {
    id: 'caution-deposit',
    question: 'Is a refundable caution deposit required?',
    answer:
      'Caution deposit details and refund terms are [to be confirmed]. Our team will share the full breakdown with you directly on WhatsApp before confirming your stay.',
  },
  {
    id: 'payment-methods',
    question: 'Which payment methods are accepted?',
    answer:
      'Accepted payment methods and booking confirmation terms are [to be confirmed]. Contact us via WhatsApp at +234 706 860 4049 for current payment details.',
  },
  {
    id: 'rates-availability',
    question: 'How do I confirm nightly rates and date availability?',
    answer:
      'Nightly rates and live availability are shared directly by our hospitality team on WhatsApp. Submit an enquiry below or message us with your preferred dates.',
  },
];

export interface TestimonialItem {
  id: string;
  guestName: string;
  context: string;
  quote: string;
}

// Keep `SHOW_TESTIMONIALS` false until verified guest reviews are supplied.
export const SHOW_TESTIMONIALS = false;
export const TESTIMONIALS: TestimonialItem[] = [];
