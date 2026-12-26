import { useState } from 'react';
import { ArrowRight, Check, Copy, ExternalLink, Phone } from 'lucide-react';
import { ATELIER_SERVICES, BUSINESS_INFO } from '../data/atelierData';

export function BookingSection() {
  const [selectedService, setSelectedService] = useState<string>(ATELIER_SERVICES[0].title);
  const [garmentNote, setGarmentNote] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [copied, setCopied] = useState(false);
  const [showHelper, setShowHelper] = useState(false);

  const preparedMessage = [
    `Sveiki, norėčiau užsiregistruoti konsultacijai „${BUSINESS_INFO.brandName}“.`,
    `Paslauga: ${selectedService}.`,
    garmentNote.trim() ? `Drabužis / pageidavimai: ${garmentNote.trim()}.` : '',
    preferredTime.trim() ? `Patogus laikas: ${preferredTime.trim()}.` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      // Fallback for restricted clipboard environments
      const textarea = document.createElement('textarea');
      textarea.value = preparedMessage;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <section
      id="registracija"
      className="atelier-linen-surface py-20 sm:py-24 lg:py-28 border-b border-[#30251F]/10"
    >
      <div className="max-w-[1040px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="bg-[#FFFFFF] border border-[#B69A71]/45 p-8 sm:p-12 lg:p-16 text-center">
          <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#6D5F53] mb-4">
            Vizitas ateljė
          </p>

          <h2 className="font-serif font-normal text-[#30251F] text-[clamp(2.1rem,4vw,3.3rem)] leading-[1.1]">
            Registruokitės konsultacijai
          </h2>

          <div className="w-14 h-px bg-[#B69A71] mx-auto my-6" aria-hidden="true" />

          <p className="text-[16px] sm:text-[17px] leading-[1.7] text-[#30251F]/80 max-w-[48ch] mx-auto">
            Aptarkite norimus drabužio pakeitimus ir pasirinkite jums patogų
            konsultacijos laiką.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
            <a
              href={BUSINESS_INFO.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-[#30251F] text-[#FAF7F2] hover:bg-[#3D3028] transition-colors px-8 py-4 text-[12px] font-medium tracking-[0.1em] uppercase whitespace-nowrap"
            >
              <span>Pasirinkti konsultacijos laiką</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} />
            </a>

            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2.5 border border-[#30251F]/30 text-[#30251F] hover:border-[#30251F] hover:bg-[#EFE6D9]/50 transition-colors px-7 py-4 text-[12px] font-medium tracking-[0.1em] uppercase whitespace-nowrap tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#B69A71] shrink-0" strokeWidth={1.6} />
              <span>Skambinti {BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>

          {/* Optional honest inquiry message preparer (copy only, no fake submit) */}
          <div className="mt-10 pt-8 border-t border-[#30251F]/10">
            <button
              type="button"
              onClick={() => setShowHelper((prev) => !prev)}
              aria-expanded={showHelper}
              className="text-[13px] font-medium text-[#6D5F53] hover:text-[#30251F] transition-colors underline underline-offset-4 decoration-[#B69A71]/60 cursor-pointer"
            >
              {showHelper
                ? 'Paslėpti žinutės paruošimą'
                : 'Norite iš anksto pasiruošti užklausos žinutę?'}
            </button>

            {showHelper && (
              <div className="mt-7 text-left max-w-xl mx-auto space-y-4">
                <p className="text-[13px] text-[#6D5F53] leading-[1.6]">
                  Šis įrankis padeda suformuluoti trumpą žinutę, kurią galite
                  nukopijuoti ir pridėti registruodamiesi internetu arba išsiųsti
                  SMS žinute. Duomenys niekur nėra siunčiami automatiškai.
                </p>

                <div>
                  <label
                    htmlFor="inquiry-service"
                    className="block text-[11px] font-medium tracking-[0.16em] uppercase text-[#6D5F53] mb-2"
                  >
                    Paslaugos sritis
                  </label>
                  <select
                    id="inquiry-service"
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full bg-[#FAF7F2] border border-[#30251F]/20 px-4 py-3 text-[14px] text-[#30251F] focus:border-[#B69A71] focus:outline-none"
                  >
                    {ATELIER_SERVICES.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-note"
                    className="block text-[11px] font-medium tracking-[0.16em] uppercase text-[#6D5F53] mb-2"
                  >
                    Drabužis ir norimas pakeitimas
                  </label>
                  <textarea
                    id="inquiry-note"
                    rows={3}
                    value={garmentNote}
                    onChange={(e) => setGarmentNote(e.target.value)}
                    placeholder="Pavyzdžiui: vilnonių kelnių trumpinimas arba suknelės liemens siaurinimas."
                    className="w-full bg-[#FAF7F2] border border-[#30251F]/20 px-4 py-3 text-[14px] text-[#30251F] placeholder:text-[#6D5F53]/65 focus:border-[#B69A71] focus:outline-none resize-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-time"
                    className="block text-[11px] font-medium tracking-[0.16em] uppercase text-[#6D5F53] mb-2"
                  >
                    Pageidaujamas laikas (nebūtina)
                  </label>
                  <input
                    id="inquiry-time"
                    type="text"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    placeholder="Pavyzdžiui: darbo dieną po 15:00"
                    className="w-full bg-[#FAF7F2] border border-[#30251F]/20 px-4 py-3 text-[14px] text-[#30251F] placeholder:text-[#6D5F53]/65 focus:border-[#B69A71] focus:outline-none"
                  />
                </div>

                <div className="bg-[#FAF7F2] border border-[#30251F]/12 p-4">
                  <pre className="whitespace-pre-wrap font-sans text-[13px] leading-[1.6] text-[#30251F]/85">
                    {preparedMessage}
                  </pre>
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 border border-[#30251F] text-[#30251F] hover:bg-[#30251F] hover:text-[#FAF7F2] transition-colors px-6 py-3 text-[12px] font-medium tracking-[0.1em] uppercase cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 shrink-0" strokeWidth={1.6} />
                      <span>Žinutė nukopijuota</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 shrink-0" strokeWidth={1.6} />
                      <span>Kopijuoti žinutę</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ReviewsSection() {
  return (
    <section className="bg-[#FAF7F2] py-20 sm:py-24 border-b border-[#30251F]/10">
      <div className="max-w-[920px] mx-auto px-5 sm:px-8 lg:px-12 text-center">
        <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#6D5F53] mb-4">
          Patirtis
        </p>

        <h2 className="font-serif font-normal text-[#30251F] text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.14]">
          Klientų atsiliepimai
        </h2>

        <div className="w-12 h-px bg-[#B69A71] mx-auto my-6" aria-hidden="true" />

        <p className="text-[15px] sm:text-[16px] leading-[1.75] text-[#30251F]/78 max-w-[52ch] mx-auto">
          Mums svarbus tikras ir autentiškas klientų grįžtamasis ryšys. Šioje
          skiltyje bus skelbiami tik patikrinti klientų atsiliepimai – kol kas
          viešai prieinamas patirtis galite peržiūrėti Google paieškoje.
        </p>

        <div className="mt-8">
          <a
            href={BUSINESS_INFO.mapsReviewsSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 border border-[#30251F]/30 text-[#30251F] hover:border-[#30251F] hover:bg-[#EFE6D9]/60 transition-colors px-7 py-3.5 text-[12px] font-medium tracking-[0.1em] uppercase"
          >
            <span>Peržiūrėti Google atsiliepimus</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#B69A71] shrink-0" strokeWidth={1.6} />
          </a>
        </div>
      </div>
    </section>
  );
}
