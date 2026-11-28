import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Globe, Menu, Phone, X } from 'lucide-react';
import { CLINIC_INFO, NAV_ITEMS, pickText } from '../data/clinicContent';
import type { Language } from '../utils/booking';
import { EASE_CALM } from './MotionPrimitives';

interface NavbarProps {
  lang: Language;
  onToggleLanguage: () => void;
}

export function Navbar({ lang, onToggleLanguage }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'bg-[#F8F7F2] border-b border-[#89947F]/20 shadow-xs'
            : 'bg-[#F8F7F2] border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand Identity (Logo intact + single-line clinic title) */}
          <a
            href="#hero"
            className="flex items-center gap-3 shrink-0 group focus-visible:rounded-lg"
            aria-label={pickText(CLINIC_INFO.name, lang)}
          >
            <img
              src={CLINIC_INFO.logoPath}
              alt={pickText(CLINIC_INFO.name, lang)}
              className="w-10 h-10 md:w-11 md:h-11 rounded-full object-cover shrink-0 border border-[#89947F]/30 transition-transform duration-300 group-hover:scale-105"
            />
            <span className="font-display font-bold text-base md:text-lg text-[#1F281C] whitespace-nowrap shrink-0">
              {pickText(CLINIC_INFO.name, lang)}
            </span>
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="relative text-sm font-medium text-[#3E4937] hover:text-[#1F281C] transition-colors whitespace-nowrap shrink-0 py-1 after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:bg-[#89947F] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200"
              >
                {pickText(item.label, lang)}
              </a>
            ))}
          </nav>

          {/* Zone 3: Language switch + Single Primary CTA (Desktop) / Menu Trigger (Mobile) */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onToggleLanguage}
              aria-label={
                lang === 'ar' ? 'Switch language to English' : 'التبديل إلى اللغة العربية'
              }
              className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 py-2 text-xs sm:text-sm font-medium text-[#3E4937] hover:text-[#1F281C] hover:bg-[#EFECE3] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
            </button>

            <a
              href="#booking"
              className="hidden sm:inline-flex items-center justify-center min-h-[42px] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] bg-[#3E4937] hover:bg-[#2A3325] rounded-xl transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 shadow-xs"
            >
              {lang === 'ar' ? 'احجز موعدك' : 'Book Now'}
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={lang === 'ar' ? 'فتح القائمة' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#1F281C] hover:bg-[#EFECE3] transition-colors cursor-pointer"
            >
              <Menu className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation (Android-first touch targets >= 44px) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 lg:hidden bg-[#1F281C]/45 backdrop-blur-xs flex justify-end"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={lang === 'ar' ? 'قائمة التنقل' : 'Mobile navigation'}
              initial={{ x: lang === 'ar' ? '-100%' : '100%' }}
              animate={{ x: 0 }}
              exit={{ x: lang === 'ar' ? '-100%' : '100%' }}
              transition={{ duration: 0.32, ease: EASE_CALM }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xs bg-[#F8F7F2] h-full shadow-2xl flex flex-col justify-between p-6 overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#89947F]/20">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={CLINIC_INFO.logoPath}
                      alt={pickText(CLINIC_INFO.name, lang)}
                      className="w-10 h-10 rounded-full object-cover border border-[#89947F]/30"
                    />
                    <span className="font-display font-bold text-sm text-[#1F281C]">
                      {pickText(CLINIC_INFO.shortName, lang)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label={lang === 'ar' ? 'إغلاق القائمة' : 'Close menu'}
                    className="w-11 h-11 inline-flex items-center justify-center rounded-xl text-[#1F281C] hover:bg-[#EFECE3] cursor-pointer"
                  >
                    <X className="w-6 h-6" aria-hidden="true" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-1.5">
                  {[
                    ...NAV_ITEMS,
                    { id: 'why-us', href: '#why-us', label: { ar: 'لماذا تختار عيادتنا', en: 'Why Choose Us' } },
                    { id: 'reviews', href: '#reviews', label: { ar: 'آراء المرضى', en: 'Patient Rating' } },
                    { id: 'faq', href: '#faq', label: { ar: 'الأسئلة الشائعة', en: 'FAQ' } },
                  ].map((item, idx) => (
                    <motion.a
                      key={item.id}
                      href={item.href}
                      onClick={handleNavClick}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.04 * idx, duration: 0.25 }}
                      className="min-h-[46px] px-4 py-3 rounded-xl text-base font-medium text-[#1F281C] hover:bg-[#EFECE3] transition-colors flex items-center"
                    >
                      {pickText(item.label, lang)}
                    </motion.a>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t border-[#89947F]/20 flex flex-col gap-3">
                <a
                  href="#booking"
                  onClick={handleNavClick}
                  className="min-h-[48px] w-full inline-flex items-center justify-center px-5 py-3 text-base font-semibold text-[#FFFFFF] bg-[#3E4937] hover:bg-[#2A3325] rounded-xl transition-colors"
                >
                  {lang === 'ar' ? 'احجز موعدك الآن' : 'Book Appointment'}
                </a>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="min-h-[48px] w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#1F281C] bg-[#F2D0A9] hover:bg-[#eac191] rounded-xl transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span dir="ltr" className="tabular-nums">
                    {CLINIC_INFO.phoneDisplay}
                  </span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
