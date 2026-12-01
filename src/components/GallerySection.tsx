import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, MessageCircle, X } from 'lucide-react';
import {
  BUSINESS_INFO,
  GALLERY_ITEMS,
  GalleryItem,
  buildWhatsAppUrl,
  getMediaById,
} from '../data/siteData';
import { PhotoSlot } from './PhotoSlot';

type CategoryFilter = 'All' | GalleryItem['category'];

const FILTER_OPTIONS: CategoryFilter[] = ['All', 'Living Spaces', 'Bedrooms', 'Interiors'];

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const filteredItems =
    activeFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  const selectedItem = selectedIndex !== null ? filteredItems[selectedIndex] ?? null : null;
  const selectedMedia = selectedItem ? getMediaById(selectedItem.mediaId) : undefined;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, filteredItems.length]);

  const handleFilterChange = (category: CategoryFilter) => {
    setActiveFilter(category);
    setSelectedIndex(null);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  const scrollTrack = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.75, 280);
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-[#FAF8F5] py-20 sm:py-28 border-b border-[#1C1C1A]/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#1C1C1A]/10">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9B7B3A]">
              Spaces Preview
            </p>
            <h2
              id="gallery-heading"
              className="mt-2.5 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-normal tracking-tight text-[#1C1C1A] text-balance"
            >
              Gallery &amp; Interiors
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between md:justify-end gap-3">
            {/* Interactive Filter Controls */}
            <div
              role="group"
              aria-label="Filter gallery by space category"
              className="flex flex-wrap items-center gap-1 rounded-xl bg-[#F3EFE8] p-1 border border-[#1C1C1A]/10"
            >
              {FILTER_OPTIONS.map((category) => {
                const active = activeFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleFilterChange(category)}
                    className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B7B3A] ${
                      active
                        ? 'bg-[#141412] text-[#FAF8F5]'
                        : 'text-[#57534E] hover:text-[#1C1C1A]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Horizontal Track Prev / Next Controls */}
            <div className="hidden sm:flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollTrack('prev')}
                aria-label="Scroll gallery left"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#1C1C1A]/12 bg-white text-[#1C1C1A] transition-colors hover:border-[#C6A462] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B7B3A]"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack('next')}
                aria-label="Scroll gallery right"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#1C1C1A]/12 bg-white text-[#1C1C1A] transition-colors hover:border-[#C6A462] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B7B3A]"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Swiping Gallery Track */}
        <div
          ref={trackRef}
          tabIndex={0}
          aria-label="Swipeable apartment gallery"
          className="no-scrollbar mt-10 flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9B7B3A]"
        >
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group w-[82%] sm:w-[47%] lg:w-[31.8%] shrink-0 snap-start text-left rounded-2xl overflow-hidden bg-white border border-[#1C1C1A]/10 shadow-[0_12px_30px_-22px_rgba(28,28,26,0.22)] transition-all duration-200 hover:border-[#C6A462] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B7B3A]"
            >
              <div className="relative">
                <PhotoSlot
                  mediaId={item.mediaId}
                  aspectClass="aspect-[4/3]"
                  labelOverride={item.title}
                  roundedVariant="top"
                  className="border-0 border-b border-[#C6A462]/40"
                />
                <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#C6A462]/50 bg-[#FAF8F5]/95 text-[#1C1C1A] opacity-85 transition-opacity group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                </span>
              </div>
              <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
                <div>
                  <p className="font-serif text-xl font-medium text-[#1C1C1A]">{item.title}</p>
                  <p className="mt-0.5 text-xs text-[#57534E]">{item.category}</p>
                </div>
                <span className="text-xs font-medium text-[#9B7B3A] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Mobile Swipe Hint + Controls */}
        <div className="mt-4 flex items-center justify-between text-xs text-[#57534E]">
          <span>Swipe horizontally to explore spaces</span>
          <div className="flex sm:hidden items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollTrack('prev')}
              aria-label="Scroll gallery left"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1C1C1A]/12 bg-white text-[#1C1C1A]"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack('next')}
              aria-label="Scroll gallery right"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1C1C1A]/12 bg-white text-[#1C1C1A]"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Moody Evening Lightbox Modal */}
      {selectedItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0D0C]/90 p-4 sm:p-6 backdrop-blur-xs"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-3xl rounded-2xl bg-[#1A1A18] text-[#FAF8F5] border border-[#C6A462]/45 p-4 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/10">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#E3C98F]">
                  {selectedItem.category}
                </p>
                <h3 id="lightbox-title" className="font-serif text-2xl font-medium text-[#FAF8F5]">
                  {selectedItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#242420] text-[#FAF8F5] transition-colors hover:border-[#C6A462]"
              >
                <X className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4">
              {selectedMedia?.src ? (
                <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#141412] border border-[#C6A462]/40">
                  <img
                    src={selectedMedia.src}
                    alt={selectedMedia.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain"
                  />
                </div>
              ) : (
                <PhotoSlot
                  mediaId={selectedItem.mediaId}
                  aspectClass="aspect-[16/10]"
                  labelOverride={selectedItem.title}
                  roundedVariant="all"
                />
              )}
            </div>

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/10">
              <p className="text-sm text-[#D6D1C7]">{selectedItem.caption}</p>

              <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + filteredItems.length) % filteredItems.length
                    )
                  }
                  aria-label="Previous image"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#242420] text-[#FAF8F5] hover:border-[#C6A462]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIndex((selectedIndex + 1) % filteredItems.length)}
                  aria-label="Next image"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#242420] text-[#FAF8F5] hover:border-[#C6A462]"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${BUSINESS_INFO.name}, could you please share photos of ${selectedItem.title}?`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#C6A462] px-4 py-2 text-xs font-semibold text-[#141412] whitespace-nowrap hover:bg-[#D8B979]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Request Photos</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
