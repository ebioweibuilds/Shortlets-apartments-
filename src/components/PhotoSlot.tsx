import { useState } from 'react';
import { Camera } from 'lucide-react';
import { getMediaById } from '../data/siteData';

interface PhotoSlotProps {
  mediaId: string;
  aspectClass?: string;
  className?: string;
  lazy?: boolean;
  labelOverride?: string;
  roundedVariant?: 'none' | 'top' | 'all';
}

export function PhotoSlot({
  mediaId,
  aspectClass = 'aspect-[4/3]',
  className = '',
  lazy = true,
  labelOverride,
  roundedVariant = 'none',
}: PhotoSlotProps) {
  const media = getMediaById(mediaId);
  const [hasError, setHasError] = useState(false);

  const showImage = Boolean(media?.src) && !hasError;

  const outerRadius =
    roundedVariant === 'all'
      ? 'rounded-xl overflow-hidden'
      : roundedVariant === 'top'
        ? 'rounded-t-xl overflow-hidden'
        : '';

  if (showImage && media?.src) {
    return (
      <div
        className={`relative overflow-hidden bg-[#F3EFE8] border border-[#C6A462]/50 ${outerRadius} ${aspectClass} ${className}`}
      >
        <img
          src={media.src}
          alt={media.alt}
          loading={lazy ? 'lazy' : 'eager'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col items-center justify-center bg-[#F3EFE8] border border-[#C6A462]/55 px-4 py-6 text-center select-none ${outerRadius} ${aspectClass} ${className}`}
      role="img"
      aria-label={media?.alt ?? labelOverride ?? 'Photo coming soon'}
    >
      <div className="relative z-10 flex flex-col items-center gap-2.5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C6A462]/55 bg-[#FAF8F5] text-[#9B7B3A]">
          <Camera className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        </div>
        <span className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#57534E]">
          Photo coming soon
        </span>
        {labelOverride && (
          <span className="font-serif text-base italic text-[#1C1C1A]/75">
            {labelOverride}
          </span>
        )}
      </div>
    </div>
  );
}
