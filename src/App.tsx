import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { FaqSection } from './components/FaqSection';
import { BookingSection } from './components/BookingSection';
import { LocationContactSection } from './components/LocationContactSection';
import { Footer } from './components/Footer';
import { SERVICES_CONTENT } from './data/clinicContent';
import type { Language } from './utils/booking';

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [preselectedServiceId, setPreselectedServiceId] = useState<string>(
    SERVICES_CONTENT.items[0].id
  );

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'ar'
        ? 'عيادة الدكتور محمود رياض لطب الأسنان | صنعاء، اليمن'
        : "Dr. Mahmoud Riyadh Dental Clinic | Sana'a, Yemen";
  }, [lang]);

  const handleToggleLanguage = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F8F7F2] text-[#1F281C]">
        <Navbar lang={lang} onToggleLanguage={handleToggleLanguage} />

        <main className="flex-1">
          <HeroSection lang={lang} />
          <AboutSection lang={lang} />
          <ServicesSection
            lang={lang}
            onSelectServiceForBooking={(serviceId) => setPreselectedServiceId(serviceId)}
          />
          <WhyChooseUsSection lang={lang} />
          <GallerySection lang={lang} />
          <ReviewsSection lang={lang} />
          <FaqSection lang={lang} />
          <BookingSection
            lang={lang}
            preselectedServiceId={preselectedServiceId}
          />
          <LocationContactSection lang={lang} />
        </main>

        <Footer lang={lang} />
      </div>
    </MotionConfig>
  );
}
