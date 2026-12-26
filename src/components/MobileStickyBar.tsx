import { Calendar, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/atelierData';

/**
 * Kompaktiška fiksuota apatinė juosta tik mobiliuosiuose įrenginiuose.
 * Aukštis (56px) kartu su antrašte neviršija rekomenduojamos 15% ekrano ribos.
 */
export function MobileStickyBar() {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-30 md:hidden bg-[#FAF7F2]/96 backdrop-blur-md border-t border-[#B69A71]/45 h-14 grid grid-cols-2 divide-x divide-[#30251F]/12"
      aria-label="Greiti veiksmai"
    >
      <a
        href={BUSINESS_INFO.phoneHref}
        className="flex items-center justify-center gap-2 text-[12px] font-medium tracking-[0.1em] uppercase text-[#30251F] active:bg-[#EFE6D9]"
      >
        <Phone className="w-4 h-4 text-[#B69A71] shrink-0" strokeWidth={1.6} />
        <span>Skambinti</span>
      </a>

      <a
        href={BUSINESS_INFO.bookingUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 text-[12px] font-medium tracking-[0.1em] uppercase bg-[#30251F] text-[#FAF7F2] active:bg-[#3D3028]"
      >
        <Calendar className="w-4 h-4 text-[#D6C4A6] shrink-0" strokeWidth={1.6} />
        <span>Registruotis</span>
      </a>
    </div>
  );
}
