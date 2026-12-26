import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/atelierData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="duk"
      className="bg-[#FFFFFF] py-20 sm:py-24 lg:py-28 border-b border-[#30251F]/10"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Left Heading */}
          <div className="lg:col-span-4">
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#6D5F53] mb-4">
              Informacija prieš vizitą
            </p>
            <h2 className="font-serif font-normal text-[#30251F] text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.14]">
              Dažniausiai užduodami klausimai
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#30251F]/74 max-w-[36ch]">
              Trumpai atsakome į klausimus apie registraciją, taisymo trukmę ir
              kainų suderinimą.
            </p>
          </div>

          {/* Right Accessible Accordion */}
          <div className="lg:col-span-8 border-t border-[#30251F]/14">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-button-${item.id}`;

              return (
                <div
                  key={item.id}
                  className="border-b border-[#30251F]/14"
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="w-full py-6 flex items-center justify-between gap-6 text-left cursor-pointer group"
                    >
                      <span className="font-serif text-[23px] sm:text-[25px] font-normal leading-snug text-[#30251F] group-hover:text-[#6D5F53] transition-colors">
                        {item.question}
                      </span>
                      <span
                        className="w-8 h-8 inline-flex items-center justify-center shrink-0 text-[#B69A71]"
                        aria-hidden="true"
                      >
                        {isOpen ? (
                          <Minus className="w-4.5 h-4.5" strokeWidth={1.5} />
                        ) : (
                          <Plus className="w-4.5 h-4.5" strokeWidth={1.5} />
                        )}
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className="pb-6 pr-6 sm:pr-12"
                  >
                    <p className="text-[15px] leading-[1.75] text-[#30251F]/78 max-w-[65ch]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
