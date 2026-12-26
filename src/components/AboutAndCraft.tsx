import { MapPin, Ruler, Scissors, Sparkles } from 'lucide-react';
import {
  ABOUT_HIGHLIGHTS,
  ABOUT_MEDIA,
  CRAFTSMANSHIP_BLOCKS,
  PROCESS_STEPS,
  WHY_CHOOSE_ITEMS,
} from '../data/atelierData';
import { AtelierImage } from './AtelierImage';

function WhyIcon({ name }: { name: 'scissors' | 'sparkles' | 'ruler' | 'map-pin' }) {
  const iconProps = { className: 'w-5 h-5 text-[#B69A71]', strokeWidth: 1.35 };
  switch (name) {
    case 'scissors':
      return <Scissors {...iconProps} />;
    case 'sparkles':
      return <Sparkles {...iconProps} />;
    case 'ruler':
      return <Ruler {...iconProps} />;
    case 'map-pin':
      return <MapPin {...iconProps} />;
  }
}

export function AboutSection() {
  return (
    <section
      id="apie-mus"
      className="bg-[#FAF7F2] py-20 sm:py-24 lg:py-28 border-b border-[#30251F]/10"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Photograph */}
          <div className="lg:col-span-5">
            <div className="relative p-2.5 sm:p-3.5 border border-[#B69A71]/35 bg-[#EFE6D9]/35">
              <div className="aspect-[3/4] overflow-hidden bg-[#EFE6D9]">
                <AtelierImage
                  src={ABOUT_MEDIA.image}
                  alt={ABOUT_MEDIA.alt}
                  positionClass="object-[50%_22%]"
                  fallbackTitle="Mamos Atelier"
                />
              </div>
            </div>
            <p className="mt-3 text-[12px] text-[#6D5F53]">
              Iliustracinė ateljė nuotrauka
            </p>
          </div>

          {/* Copy */}
          <div className="lg:col-span-7 lg:pl-6">
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#6D5F53] mb-4">
              Ateljė filosofija
            </p>

            <h2 className="font-serif font-normal text-[#30251F] text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12]">
              Apie Mamos Atelier
            </h2>

            <div className="w-16 h-px bg-[#B69A71] my-7" aria-hidden="true" />

            <p className="text-[17px] sm:text-[18px] leading-[1.72] text-[#30251F]/88 max-w-[54ch]">
              Mamos Atelier – vieta, kur drabužiai įgauna naują formą. Kiekvienas
              taisymas prasideda nuo dėmesio audiniui, drabužio konstrukcijai ir jūsų
              individualiems poreikiams.
            </p>

            <p className="mt-5 text-[15px] leading-[1.75] text-[#30251F]/75 max-w-[58ch]">
              Mūsų tikslas paprastas – kad drabužis, kurį jau turite ir mėgstate,
              tiktų patogiai ir tarnautų ilgiau. Kiekvieno vizito metu skiriame laiko
              ramiam primatavimui, kad sprendimas būtų aiškus, praktiškas ir
              estetiškas.
            </p>

            {/* 4 Key Highlights */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 border-t border-[#30251F]/12">
              {ABOUT_HIGHLIGHTS.map((highlight, index) => (
                <div
                  key={highlight}
                  className={`py-5 border-b border-[#30251F]/12 ${
                    index % 2 === 0 ? 'sm:pr-6' : 'sm:pl-6 sm:border-l sm:border-[#30251F]/12'
                  }`}
                >
                  <span className="text-[11px] font-medium tracking-[0.2em] text-[#B69A71] tabular-nums block mb-1.5">
                    0{index + 1}
                  </span>
                  <span className="font-serif text-[22px] text-[#30251F]">
                    {highlight}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CraftsmanshipSection() {
  return (
    <section className="bg-[#FFFFFF] py-20 sm:py-24 lg:py-28 border-b border-[#30251F]/10">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 lg:mb-16">
          <div className="max-w-xl">
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#6D5F53] mb-4">
              Meistriškumas
            </p>
            <h2 className="font-serif font-normal text-[#30251F] text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12]">
              Kiekviena detalė svarbi
            </h2>
          </div>

          <p className="text-[15px] leading-[1.7] text-[#30251F]/76 max-w-[44ch]">
            Apgalvoti pataisymai pagerina drabužio prigludimą ir padeda ilgiau
            išsaugoti tuos daiktus, kuriuos malonu dėvėti kasdien.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {CRAFTSMANSHIP_BLOCKS.map((block, index) => (
            <article
              key={block.id}
              className={`flex flex-col ${index === 1 ? 'md:mt-10' : ''}`}
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#EFE6D9] border border-[#30251F]/8">
                <AtelierImage
                  src={block.image}
                  alt={block.imageAlt}
                  positionClass={block.imagePosition}
                  fallbackTitle={block.title}
                />
              </div>

              <div className="pt-6">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-[11px] font-medium tracking-[0.2em] text-[#B69A71] tabular-nums">
                    {block.number}
                  </span>
                  <span className="h-px w-8 bg-[#B69A71]/55" aria-hidden="true" />
                </div>

                <h3 className="font-serif text-[27px] font-normal text-[#30251F]">
                  {block.title}
                </h3>

                <p className="mt-3 text-[15px] leading-[1.7] text-[#30251F]/76">
                  {block.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyChooseAndProcessSection() {
  return (
    <section className="atelier-linen-surface py-20 sm:py-24 lg:py-28 border-b border-[#30251F]/10">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Why Choose Mamos Atelier */}
        <div className="mb-20 lg:mb-24">
          <div className="max-w-xl mb-12 lg:mb-14">
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#6D5F53] mb-4">
              Požiūris į darbą
            </p>
            <h2 className="font-serif font-normal text-[#30251F] text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.14]">
              Kodėl verta rinktis Mamos Atelier?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-b border-[#30251F]/12 divide-y sm:divide-y-0 sm:gap-x-8">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <div
                key={item.id}
                className={`py-8 lg:py-10 ${
                  idx > 0 ? 'lg:border-l lg:border-[#30251F]/12 lg:pl-8' : ''
                }`}
              >
                <div className="mb-5">
                  <WhyIcon name={item.icon} />
                </div>
                <h3 className="font-serif text-[23px] font-medium text-[#30251F]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.7] text-[#30251F]/76">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* How It Works — 4 Steps */}
        <div>
          <div className="max-w-xl mb-12 lg:mb-14">
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#6D5F53] mb-4">
              Procesas
            </p>
            <h2 className="font-serif font-normal text-[#30251F] text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.14]">
              Kaip vyksta drabužio taisymas?
            </h2>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {PROCESS_STEPS.map((step, index) => (
              <li key={step.number} className="relative flex flex-col">
                <div className="flex items-center gap-4 mb-5">
                  <span className="font-serif text-[46px] sm:text-[52px] font-normal leading-none text-[#30251F] tabular-nums">
                    {step.number}
                  </span>
                  <span
                    className={`h-px flex-1 ${
                      index < PROCESS_STEPS.length - 1
                        ? 'bg-[#B69A71]/60'
                        : 'bg-[#B69A71]/25'
                    }`}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="font-serif text-[24px] font-medium text-[#30251F]">
                  {step.title}
                </h3>

                <p className="mt-2.5 text-[14px] leading-[1.7] text-[#30251F]/76 max-w-[30ch]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
