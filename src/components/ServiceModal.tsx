import { useEffect, useRef } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { AtelierService, BUSINESS_INFO } from '../data/atelierData';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { AtelierImage } from './AtelierImage';

interface ServiceModalProps {
  service: AtelierService;
  onClose: () => void;
}

export function ServiceModal({ service, onClose }: ServiceModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useBodyScrollLock(true);

  useEffect(() => {
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#241B16]/65 backdrop-blur-[2px]"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="service-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#FAF7F2] border border-[#B69A71]/40 shadow-2xl"
      >
        {/* Close Button */}
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Uždaryti paslaugos aprašymą"
          className="absolute top-4 right-4 z-10 w-10 h-10 inline-flex items-center justify-center bg-[#FAF7F2]/90 border border-[#30251F]/15 text-[#30251F] hover:bg-[#EFE6D9] transition-colors cursor-pointer"
        >
          <X className="w-4.5 h-4.5" strokeWidth={1.5} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Image */}
          <div className="md:col-span-5 relative aspect-[4/3] md:aspect-auto md:min-h-full bg-[#EFE6D9]">
            <AtelierImage
              src={service.image}
              alt={service.imageAlt}
              positionClass={service.imagePosition}
              fallbackTitle={service.title}
            />
          </div>

          {/* Content */}
          <div className="md:col-span-7 p-6 sm:p-9 lg:p-10 flex flex-col">
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#6D5F53] tabular-nums">
              Paslauga {service.number}
            </p>

            <h3
              id="service-modal-title"
              className="mt-2 font-serif text-[32px] sm:text-[36px] font-normal leading-[1.12] text-[#30251F] pr-8"
            >
              {service.title}
            </h3>

            <div className="w-12 h-px bg-[#B69A71] my-5" aria-hidden="true" />

            <p className="text-[15px] leading-[1.7] text-[#30251F]/82">
              {service.fullDescription}
            </p>

            <div className="mt-7 space-y-6">
              <div>
                <h4 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#6D5F53] mb-3">
                  Galimų darbų pavyzdžiai
                </h4>
                <ul className="space-y-2 text-[14px] text-[#30251F]/85 leading-[1.6]">
                  {service.examples.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 w-3 h-px bg-[#B69A71] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#6D5F53] mb-3">
                  Ką atsinešti į primatavimą
                </h4>
                <ul className="space-y-2 text-[14px] text-[#30251F]/85 leading-[1.6]">
                  {service.whatToBring.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 w-3 h-px bg-[#B69A71] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#30251F]/10 space-y-3">
              <a
                href={BUSINESS_INFO.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 w-full bg-[#30251F] text-[#FAF7F2] hover:bg-[#3D3028] transition-colors px-6 py-3.5 text-[12px] font-medium tracking-[0.1em] uppercase"
              >
                <span>Registruotis konsultacijai</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} />
              </a>
              <p className="text-[12px] text-[#6D5F53] text-center">
                Tiksli kaina ir terminas suderinami konsultacijos metu apžiūrėjus drabužį.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
