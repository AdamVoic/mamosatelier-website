import { ArrowRight, Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS } from '../data/atelierData';
import { AtelierLogo } from './AtelierLogo';

/**
 * Lengvas, akimirksniu įkeliamas stilizuotas Konstitucijos pr. 8A, Vilniaus
 * žemėlapio vaizdas be išorinių API raktų ar lėtų įterptinių langų.
 */
function VilniusMapPreview() {
  return (
    <div className="relative w-full aspect-[4/3] bg-[#241B16] border border-[#B69A71]/30 overflow-hidden">
      <svg
        viewBox="0 0 640 480"
        fill="none"
        className="w-full h-full"
        role="img"
        aria-label="Schematinė žemėlapio peržiūra: Mamos Atelier, Konstitucijos pr. 8A, Vilnius"
      >
        {/* Subtle city block grid */}
        <g stroke="#FAF7F2" strokeOpacity="0.06" strokeWidth="1">
          <line x1="0" y1="80" x2="640" y2="80" />
          <line x1="0" y1="160" x2="640" y2="160" />
          <line x1="0" y1="240" x2="640" y2="240" />
          <line x1="0" y1="320" x2="640" y2="320" />
          <line x1="0" y1="400" x2="640" y2="400" />
          <line x1="90" y1="0" x2="90" y2="480" />
          <line x1="200" y1="0" x2="200" y2="480" />
          <line x1="320" y1="0" x2="320" y2="480" />
          <line x1="440" y1="0" x2="440" y2="480" />
          <line x1="550" y1="0" x2="550" y2="480" />
        </g>

        {/* Secondary Šnipiškės streets */}
        <g stroke="#FAF7F2" strokeOpacity="0.14" strokeWidth="3">
          <path d="M 60 120 L 580 150" />
          <path d="M 110 215 L 590 250" />
          <path d="M 225 40 L 210 385" />
          <path d="M 480 40 L 455 360" />
          <path d="M 310 60 L 365 440" />
        </g>

        {/* Neris river curve */}
        <path
          d="M -20 355 C 120 310, 230 390, 380 345 C 500 310, 580 335, 660 295"
          stroke="#B69A71"
          strokeOpacity="0.22"
          strokeWidth="44"
          strokeLinecap="round"
        />
        <path
          d="M -20 355 C 120 310, 230 390, 380 345 C 500 310, 580 335, 660 295"
          stroke="#B69A71"
          strokeOpacity="0.18"
          strokeWidth="1.2"
          strokeDasharray="6 6"
        />

        {/* Konstitucijos pr. main avenue */}
        <path
          d="M -10 225 L 650 190"
          stroke="#D6C4A6"
          strokeOpacity="0.55"
          strokeWidth="8"
        />

        {/* Kalvarijų g. axis */}
        <path
          d="M 405 10 L 418 465"
          stroke="#D6C4A6"
          strokeOpacity="0.32"
          strokeWidth="4.5"
        />

        {/* Street labels */}
        <text
          x="74"
          y="206"
          fill="#D6C4A6"
          fillOpacity="0.72"
          fontSize="11"
          letterSpacing="2.2"
          fontFamily="Manrope, sans-serif"
          transform="rotate(-3.1 74 206)"
        >
          KONSTITUCIJOS PR.
        </text>
        <text
          x="428"
          y="112"
          fill="#FAF7F2"
          fillOpacity="0.45"
          fontSize="10"
          letterSpacing="1.8"
          fontFamily="Manrope, sans-serif"
          transform="rotate(88 428 112)"
        >
          KALVARIJŲ G.
        </text>
        <text
          x="105"
          y="354"
          fill="#B69A71"
          fillOpacity="0.55"
          fontSize="11"
          fontStyle="italic"
          letterSpacing="2.5"
          fontFamily="Cormorant Garamond, Georgia, serif"
        >
          Neris
        </text>

        {/* Highlight ring & champagne-gold pin at 8A */}
        <circle cx="335" cy="208" r="36" fill="#B69A71" fillOpacity="0.12" />
        <circle
          cx="335"
          cy="208"
          r="20"
          stroke="#B69A71"
          strokeOpacity="0.55"
          strokeWidth="1"
        />
        <circle cx="335" cy="208" r="7" fill="#B69A71" />
        <circle cx="335" cy="208" r="2.8" fill="#241B16" />

        {/* Subtle landmark callout */}
        <g transform="translate(260, 146)">
          <rect
            x="0"
            y="0"
            width="150"
            height="34"
            fill="#30251F"
            stroke="#B69A71"
            strokeOpacity="0.6"
            strokeWidth="1"
          />
          <text
            x="75"
            y="21"
            textAnchor="middle"
            fill="#FAF7F2"
            fontSize="11"
            letterSpacing="1.6"
            fontFamily="Manrope, sans-serif"
          >
            MAMOS ATELIER
          </text>
        </g>
      </svg>

      {/* Bottom overlay link to real Google Maps directions */}
      <a
        href={BUSINESS_INFO.mapsDirectionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-4 left-4 right-4 sm:right-auto inline-flex items-center justify-center gap-2 bg-[#30251F]/95 border border-[#B69A71]/50 hover:border-[#D6C4A6] text-[#FAF7F2] px-5 py-3 text-[11px] font-medium tracking-[0.14em] uppercase transition-colors"
      >
        <Navigation className="w-3.5 h-3.5 text-[#B69A71] shrink-0" strokeWidth={1.6} />
        <span>Atidaryti Google Maps</span>
      </a>
    </div>
  );
}

export function ContactAndFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="bg-[#30251F] text-[#FAF7F2]">
      {/* Contact Section */}
      <section id="kontaktai" className="py-20 sm:py-24 lg:py-28">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Contact Details */}
            <div className="lg:col-span-6">
              <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#D6C4A6] mb-4">
                Kontaktai ir vieta
              </p>

              <h2 className="font-serif font-normal text-[#FAF7F2] text-[clamp(2.2rem,4vw,3.3rem)] leading-[1.1]">
                Laukiame jūsų ateljė
              </h2>

              <div className="w-16 h-px bg-[#B69A71] my-7" aria-hidden="true" />

              <address className="not-italic space-y-6 text-[16px]">
                <div className="flex items-start gap-4">
                  <MapPin
                    className="w-5 h-5 text-[#B69A71] mt-1 shrink-0"
                    strokeWidth={1.4}
                  />
                  <div>
                    <p className="text-[11px] tracking-[0.18em] uppercase text-[#D6C4A6] mb-1">
                      Adresas
                    </p>
                    <p className="text-[#FAF7F2] font-serif text-[24px] leading-snug">
                      {BUSINESS_INFO.brandName}
                    </p>
                    <p className="text-[#EFE6D9]/90 leading-relaxed">
                      {BUSINESS_INFO.streetAddress}
                      <br />
                      {BUSINESS_INFO.city}, {BUSINESS_INFO.postalCode}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone
                    className="w-5 h-5 text-[#B69A71] mt-1 shrink-0"
                    strokeWidth={1.4}
                  />
                  <div>
                    <p className="text-[11px] tracking-[0.18em] uppercase text-[#D6C4A6] mb-1">
                      Telefonas
                    </p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="text-[#FAF7F2] text-[20px] hover:text-[#D6C4A6] transition-colors tabular-nums"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock
                    className="w-5 h-5 text-[#B69A71] mt-1 shrink-0"
                    strokeWidth={1.4}
                  />
                  <div>
                    <p className="text-[11px] tracking-[0.18em] uppercase text-[#D6C4A6] mb-1">
                      Darbo laikas
                    </p>
                    <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-1 text-[15px] text-[#EFE6D9]/90 tabular-nums">
                      <dt className="text-[#D6C4A6]">
                        {BUSINESS_INFO.openingHours.weekdaysLabel}
                      </dt>
                      <dd>{BUSINESS_INFO.openingHours.weekdaysTime}</dd>
                      <dt className="text-[#D6C4A6]">
                        {BUSINESS_INFO.openingHours.weekendLabel}
                      </dt>
                      <dd>{BUSINESS_INFO.openingHours.weekendTime}</dd>
                    </dl>
                  </div>
                </div>
              </address>

              {/* Contact Actions */}
              <div className="mt-10 flex flex-col sm:flex-row flex-wrap gap-3.5">
                <a
                  href={BUSINESS_INFO.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#FAF7F2] text-[#30251F] hover:bg-[#EFE6D9] transition-colors px-7 py-3.5 text-[12px] font-medium tracking-[0.1em] uppercase whitespace-nowrap"
                >
                  <span>Registruotis konsultacijai</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} />
                </a>

                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 border border-[#FAF7F2]/30 text-[#FAF7F2] hover:border-[#B69A71] hover:text-[#D6C4A6] transition-colors px-6 py-3.5 text-[12px] font-medium tracking-[0.1em] uppercase whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5 text-[#B69A71] shrink-0" strokeWidth={1.6} />
                  <span>Skambinti</span>
                </a>

                <a
                  href={BUSINESS_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-[#FAF7F2]/30 text-[#FAF7F2] hover:border-[#B69A71] hover:text-[#D6C4A6] transition-colors px-6 py-3.5 text-[12px] font-medium tracking-[0.1em] uppercase whitespace-nowrap"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#B69A71] shrink-0" strokeWidth={1.6} />
                  <span>Gauti maršrutą</span>
                </a>
              </div>
            </div>

            {/* Map Preview */}
            <div className="lg:col-span-6">
              <VilniusMapPreview />
            </div>
          </div>
        </div>
      </section>

      {/* Thin Champagne-Gold Divider + Footer */}
      <footer className="border-t border-[#B69A71]/40">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#FAF7F2]/10">
            <div className="md:col-span-4 space-y-4">
              <a href="#pradzia" aria-label={`${BUSINESS_INFO.brandName} – į pradžią`}>
                <AtelierLogo variant="light" />
              </a>
              <p className="text-[13px] leading-[1.7] text-[#D6C4A6] max-w-[34ch]">
                Drabužių taisymo, koregavimo ir individualaus pritaikymo ateljė
                Vilniuje.
              </p>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-[11px] font-sans font-medium tracking-[0.2em] uppercase text-[#B69A71] mb-4">
                Navigacija
              </h3>
              <ul className="grid grid-cols-2 gap-y-2.5 gap-x-6 text-[14px]">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-[#EFE6D9]/85 hover:text-[#FAF7F2] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2.5 text-[14px] text-[#EFE6D9]/85">
              <h3 className="text-[11px] font-sans font-medium tracking-[0.2em] uppercase text-[#B69A71] mb-4">
                Ateljė kontaktai
              </h3>
              <p>{BUSINESS_INFO.fullAddress}</p>
              <p>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="hover:text-[#FAF7F2] transition-colors tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
              <p className="tabular-nums">{BUSINESS_INFO.openingHours.fullSummary}</p>
              <p className="pt-2">
                <a
                  href={BUSINESS_INFO.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D6C4A6] hover:text-[#FAF7F2] underline underline-offset-4 decoration-[#B69A71]/60 transition-colors"
                >
                  Registruotis konsultacijai
                </a>
              </p>
            </div>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12px] text-[#D6C4A6]/80">
            <p>
              © {currentYear} {BUSINESS_INFO.brandName}. Visos teisės saugomos.
            </p>
            <p>
              Svetainėje naudojamos nuotraukos yra iliustracinės.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
