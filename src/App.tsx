import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import {
  AboutSection,
  CraftsmanshipSection,
  WhyChooseAndProcessSection,
} from './components/AboutAndCraft';
import { GallerySection } from './components/GallerySection';
import { BookingSection, ReviewsSection } from './components/BookingAndReviews';
import { FaqSection } from './components/FaqSection';
import { ContactAndFooter } from './components/ContactAndFooter';
import { MobileStickyBar } from './components/MobileStickyBar';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#30251F] pb-14 md:pb-0">
      {/* Skip link for keyboard accessibility */}
      <a
        href="#pagrindinis-turinys"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#30251F] focus:text-[#FAF7F2] focus:px-4 focus:py-2 focus:text-sm"
      >
        Pereiti prie turinio
      </a>

      <Header />

      <main id="pagrindinis-turinys">
        <Hero />
        <ServicesSection />
        <AboutSection />
        <CraftsmanshipSection />
        <WhyChooseAndProcessSection />
        <GallerySection />
        <BookingSection />
        <ReviewsSection />
        <FaqSection />
        <ContactAndFooter />
      </main>

      <MobileStickyBar />
    </div>
  );
}
