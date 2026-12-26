import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/atelierData';
import { AtelierImage } from './AtelierImage';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const isOpen = activeIndex !== null;
  useBodyScrollLock(isOpen);

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
    lastTriggerRef.current?.focus();
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, closeLightbox, showPrev, showNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 48) {
      if (delta > 0) showPrev();
      else showNext();
    }
  };

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section
      id="galerija"
      className="bg-[#FAF7F2] py-20 sm:py-24 lg:py-28 border-b border-[#30251F]/10"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div className="max-w-xl">
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#6D5F53] mb-4">
              Nuotaika ir tekstūros
            </p>
            <h2 className="font-serif font-normal text-[#30251F] text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12]">
              Ateljė galerija
            </h2>
          </div>

          <p className="text-[13px] leading-[1.65] text-[#6D5F53] max-w-[46ch]">
            Pateiktos nuotraukos yra iliustracinės – jos atspindi siuvimo amatą,
            audinių tekstūras ir ateljė atmosferą. Tikrųjų darbų pavyzdžiai gali
            būti lengvai pridėti vėliau.
          </p>
        </div>

        {/* Editorial Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <figure
              key={item.id}
              className="break-inside-avoid group bg-[#FFFFFF] border border-[#30251F]/8 overflow-hidden"
            >
              <button
                type="button"
                onClick={(e) => {
                  lastTriggerRef.current = e.currentTarget;
                  setActiveIndex(idx);
                }}
                aria-label={`Padidinti nuotrauką: ${item.title}`}
                className="relative block w-full overflow-hidden bg-[#EFE6D9] cursor-pointer text-left"
              >
                <div className={`${item.aspectClass} w-full overflow-hidden`}>
                  <AtelierImage
                    src={item.image}
                    alt={item.imageAlt}
                    positionClass={item.imagePosition}
                    fallbackTitle={item.title}
                    className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                {/* Subtle hover scrim with affordance */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[#241B16]/0 group-hover:bg-[#241B16]/25 transition-colors duration-200 flex items-center justify-center"
                >
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 w-10 h-10 bg-[#FAF7F2]/92 text-[#30251F] flex items-center justify-center border border-[#B69A71]/40">
                    <Maximize2 className="w-4 h-4" strokeWidth={1.5} />
                  </span>
                </span>
              </button>

              <figcaption className="px-5 py-4 flex items-baseline justify-between gap-4 border-t border-[#30251F]/8">
                <div className="min-w-0">
                  <p className="font-serif text-[20px] leading-snug text-[#30251F] truncate">
                    {item.title}
                  </p>
                  <p className="text-[12px] text-[#6D5F53] mt-0.5">
                    {item.category}
                    {item.isIllustrative ? ' · Iliustracinė' : ''}
                  </p>
                </div>
                <span className="text-[11px] tracking-[0.16em] text-[#B69A71] tabular-nums shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Galerijos peržiūra: ${activeItem.title}`}
          className="fixed inset-0 z-50 bg-[#241B16]/95 flex flex-col justify-between p-4 sm:p-6 lg:p-8"
          onClick={closeLightbox}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between text-[#FAF7F2] gap-4 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-[12px] tracking-[0.2em] uppercase text-[#D6C4A6] tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(GALLERY_ITEMS.length).padStart(2, '0')}
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeLightbox}
              aria-label="Uždaryti galerijos peržiūrą"
              className="w-11 h-11 inline-flex items-center justify-center border border-[#FAF7F2]/25 text-[#FAF7F2] hover:border-[#B69A71] hover:text-[#D6C4A6] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>

          {/* Center Image + Nav Arrows */}
          <div
            className="relative flex-1 flex items-center justify-center my-4 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={showPrev}
              aria-label="Ankstesnė nuotrauka"
              className="hidden sm:inline-flex items-center justify-center w-12 h-12 border border-[#FAF7F2]/25 text-[#FAF7F2] hover:border-[#B69A71] hover:text-[#D6C4A6] transition-colors cursor-pointer mr-4 shrink-0"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
            </button>

            <div className="relative max-w-4xl max-h-full w-full h-full flex items-center justify-center">
              <img
                src={activeItem.image}
                alt={activeItem.imageAlt}
                referrerPolicy="no-referrer"
                className="max-h-[68vh] max-w-full w-auto h-auto object-contain border border-[#B69A71]/30"
              />
            </div>

            <button
              type="button"
              onClick={showNext}
              aria-label="Kita nuotrauka"
              className="hidden sm:inline-flex items-center justify-center w-12 h-12 border border-[#FAF7F2]/25 text-[#FAF7F2] hover:border-[#B69A71] hover:text-[#D6C4A6] transition-colors cursor-pointer ml-4 shrink-0"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>

          {/* Caption & Mobile Controls */}
          <div
            className="shrink-0 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-[#FAF7F2]/12 pt-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h3 className="font-serif text-[24px] sm:text-[26px] text-[#FAF7F2] font-normal">
                {activeItem.title}
              </h3>
              <p className="text-[13px] text-[#D6C4A6] mt-1 max-w-2xl">
                {activeItem.caption}
              </p>
            </div>

            <div className="flex sm:hidden items-center gap-3">
              <button
                type="button"
                onClick={showPrev}
                aria-label="Ankstesnė nuotrauka"
                className="flex-1 inline-flex items-center justify-center gap-2 h-11 border border-[#FAF7F2]/25 text-[#FAF7F2] text-[12px] tracking-[0.1em] uppercase"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Ankstesnė</span>
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Kita nuotrauka"
                className="flex-1 inline-flex items-center justify-center gap-2 h-11 border border-[#FAF7F2]/25 text-[#FAF7F2] text-[12px] tracking-[0.1em] uppercase"
              >
                <span>Kita</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
