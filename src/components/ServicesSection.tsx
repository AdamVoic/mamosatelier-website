import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ATELIER_SERVICES, AtelierService } from '../data/atelierData';
import { AtelierImage } from './AtelierImage';
import { ServiceModal } from './ServiceModal';

export function ServicesSection() {
  const [selectedService, setSelectedService] = useState<AtelierService | null>(null);

  return (
    <section
      id="paslaugos"
      className="bg-[#EFE6D9]/55 py-20 sm:py-24 lg:py-28 border-b border-[#30251F]/10"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="max-w-2xl mb-14 lg:mb-16">
          <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#6D5F53] mb-4">
            Paslaugų spektras
          </p>
          <h2 className="font-serif font-normal text-[#30251F] text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12]">
            Ateljė paslaugos
          </h2>
          <p className="mt-4 text-[16px] leading-[1.7] text-[#30251F]/78 max-w-[52ch]">
            Nuo nedidelių pataisymų iki individualaus drabužių pritaikymo.
          </p>
        </div>

        {/* 8 Editorial Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {ATELIER_SERVICES.map((service) => (
            <article
              key={service.id}
              className="group bg-[#FFFFFF] border border-[#30251F]/8 flex flex-col transition-colors duration-200 hover:border-[#B69A71]/70"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#EFE6D9]">
                <AtelierImage
                  src={service.image}
                  alt={service.imageAlt}
                  positionClass={service.imagePosition}
                  fallbackTitle={service.title}
                  className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-6 flex flex-col flex-1">
                <span className="text-[11px] font-medium tracking-[0.2em] text-[#6D5F53] tabular-nums mb-2.5">
                  {service.number}
                </span>

                <h3 className="font-serif text-[23px] font-medium leading-[1.2] text-[#30251F]">
                  {service.title}
                </h3>

                <p className="mt-3 text-[14px] leading-[1.65] text-[#30251F]/75 flex-1">
                  {service.shortDescription}
                </p>

                <div className="mt-6 pt-4 border-t border-[#30251F]/10">
                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="inline-flex items-center justify-between w-full text-[12px] font-medium tracking-[0.12em] uppercase text-[#30251F] hover:text-[#6D5F53] transition-colors cursor-pointer py-1"
                    aria-label={`Plačiau apie paslaugą: ${service.title}`}
                  >
                    <span>Plačiau</span>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#B69A71] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.5}
                    />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Quiet Editorial Note */}
        <p className="mt-10 text-[13px] leading-[1.6] text-[#6D5F53] max-w-3xl">
          Konkreti darbų apimtis, galimybės, kaina ir atlikimo terminas visada
          aptariami konsultacijos metu apžiūrėjus drabužį. Nuotraukos šioje skiltyje
          yra iliustracinės.
        </p>
      </div>

      {/* Accessible Service Detail Modal */}
      {selectedService && (
        <ServiceModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
        />
      )}
    </section>
  );
}
