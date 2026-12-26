import { ArrowRight, MapPin } from 'lucide-react';
import { BUSINESS_INFO, HERO_MEDIA } from '../data/atelierData';
import { AtelierImage } from './AtelierImage';

export function Hero() {
  return (
    <section
      id="pradzia"
      className="relative bg-[#FAF7F2] border-b border-[#30251F]/10"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2 lg:py-6">
            <div>
              <p className="text-[11px] sm:text-[12px] font-medium tracking-[0.22em] uppercase text-[#6D5F53] mb-6 sm:mb-8">
                Drabužių taisymo ateljė · Vilnius
              </p>

              <h1 className="font-serif font-normal text-[#30251F] text-[clamp(2.65rem,5.2vw,4.6rem)] leading-[1.04] tracking-[-0.01em] max-w-[12ch]">
                Drabužiai, pritaikyti jums
              </h1>

              <div className="w-16 h-px bg-[#B69A71] my-7 sm:my-8" aria-hidden="true" />

              <p className="text-[16px] sm:text-[17px] leading-[1.7] text-[#30251F]/80 max-w-[44ch]">
                Mamos Atelier – drabužių taisymo ir individualaus pritaikymo ateljė
                Vilniuje. Kruopštus darbas, dėmesys audiniui ir kiekvienai detalei.
              </p>

              <div className="mt-9 sm:mt-10 flex flex-col sm:flex-row sm:items-center gap-4">
                <a
                  href={BUSINESS_INFO.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#30251F] text-[#FAF7F2] hover:bg-[#3D3028] transition-colors duration-200 px-7 py-4 text-[12px] font-medium tracking-[0.1em] uppercase whitespace-nowrap"
                >
                  <span>Registruotis konsultacijai</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} />
                </a>

                <a
                  href="#paslaugos"
                  className="inline-flex items-center justify-center border border-[#30251F]/30 text-[#30251F] hover:border-[#30251F] hover:bg-[#EFE6D9]/50 transition-colors duration-200 px-7 py-4 text-[12px] font-medium tracking-[0.1em] uppercase whitespace-nowrap"
                >
                  Peržiūrėti paslaugas
                </a>
              </div>
            </div>

            {/* Quiet Location Footer inside Hero */}
            <div className="mt-10 lg:mt-14 pt-6 border-t border-[#30251F]/12 flex flex-wrap items-center justify-between gap-4 text-[13px] text-[#6D5F53]">
              <a
                href={BUSINESS_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#30251F] transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#B69A71] shrink-0" strokeWidth={1.5} />
                <span>{BUSINESS_INFO.shortLocation}</span>
              </a>

              <span className="tabular-nums">
                {BUSINESS_INFO.openingHours.weekdaysLabel} {BUSINESS_INFO.openingHours.weekdaysTime}
              </span>
            </div>
          </div>

          {/* Right Framed Photography Column */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full p-2.5 sm:p-3.5 border border-[#B69A71]/40 bg-[#EFE6D9]/40">
              <div className="relative w-full aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[540px] xl:min-h-[600px] overflow-hidden bg-[#EFE6D9]">
                <AtelierImage
                  src={HERO_MEDIA.image}
                  alt={HERO_MEDIA.alt}
                  positionClass="object-[68%_24%]"
                  loading="eager"
                  fetchPriority="high"
                  fallbackTitle="Mamos Atelier"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
