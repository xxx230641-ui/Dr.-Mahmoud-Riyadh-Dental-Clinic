import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpLeft,
  ArrowUpRight,
  Check,
  HeartPulse,
  Info,
  Layers,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { SERVICES_CONTENT, pickText, type ServiceItem } from '../data/clinicContent';
import type { Language } from '../utils/booking';
import { EASE_CALM, ScrollReveal } from './MotionPrimitives';

interface ServicesSectionProps {
  lang: Language;
  onSelectServiceForBooking: (serviceId: string) => void;
}

function renderServiceIcon(icon: ServiceItem['icon']) {
  switch (icon) {
    case 'shield':
      return <ShieldCheck className="w-5 h-5" aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className="w-5 h-5" aria-hidden="true" />;
    case 'layers':
      return <Layers className="w-5 h-5" aria-hidden="true" />;
    case 'heartPulse':
      return <HeartPulse className="w-5 h-5" aria-hidden="true" />;
  }
}

export function ServicesSection({
  lang,
  onSelectServiceForBooking,
}: ServicesSectionProps) {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  const handleBookService = (serviceId: string) => {
    setActiveService(null);
    onSelectServiceForBooking(serviceId);
    const target = document.getElementById('booking');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-16 sm:py-24 bg-[#F8F7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-2xl">
          <p className="text-sm font-semibold text-[#5E6B54] mb-2">
            {pickText(SERVICES_CONTENT.eyebrow, lang)}
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#1F281C] leading-snug text-balance">
            {pickText(SERVICES_CONTENT.title, lang)}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#424E3B] leading-relaxed">
            {pickText(SERVICES_CONTENT.subtitle, lang)}
          </p>
        </ScrollReveal>

        {/* Interactive 4-Service Cards Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SERVICES_CONTENT.items.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE_CALM }}
              whileHover={{ y: -4 }}
              className="group bg-[#FFFFFF] rounded-3xl border border-[#89947F]/20 overflow-hidden flex flex-col justify-between transition-shadow duration-300 hover:shadow-lg"
            >
              <div>
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#EFECE3]">
                  <img
                    src={service.image}
                    alt={pickText(service.title, lang)}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span className="text-xs font-semibold text-[#5E6B54] tabular-nums">
                      {service.number}
                    </span>
                    <span className="w-10 h-10 rounded-xl bg-[#E8ECE4] text-[#3E4937] inline-flex items-center justify-center shrink-0 transition-colors duration-200 group-hover:bg-[#3E4937] group-hover:text-[#FFFFFF]">
                      {renderServiceIcon(service.icon)}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl sm:text-2xl text-[#1F281C]">
                    {pickText(service.title, lang)}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base text-[#424E3B] leading-relaxed">
                    {pickText(service.summary, lang)}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 sm:px-8 sm:pb-8 pt-4 border-t border-[#89947F]/12 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => handleBookService(service.id)}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[#3E4937] hover:bg-[#2A3325] text-[#FFFFFF] text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>{pickText(SERVICES_CONTENT.bookServiceLabel, lang)}</span>
                  {lang === 'ar' ? (
                    <ArrowUpLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setActiveService(service)}
                  className="min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold text-[#3E4937] hover:bg-[#EFECE3] transition-colors cursor-pointer"
                >
                  {pickText(SERVICES_CONTENT.viewDetailsLabel, lang)}
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Transparent Clinic Confirmation Notice */}
        <ScrollReveal delay={0.15} className="mt-8">
          <div className="flex items-start gap-3 p-4 sm:p-5 rounded-2xl bg-[#EFECE3] border border-[#89947F]/20 text-sm text-[#3E4937]">
            <Info className="w-5 h-5 shrink-0 mt-0.5 text-[#5E6B54]" aria-hidden="true" />
            <p className="leading-relaxed">
              {pickText(SERVICES_CONTENT.confirmationNotice, lang)}
            </p>
          </div>
        </ScrollReveal>
      </div>

      {/* Interactive Service Detail Modal */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#1F281C]/50 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setActiveService(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="service-modal-title"
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.28, ease: EASE_CALM }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FFFFFF] rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-[#89947F]/20"
            >
              <div className="relative aspect-[16/9] bg-[#EFECE3]">
                <img
                  src={activeService.image}
                  alt={pickText(activeService.title, lang)}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  aria-label={lang === 'ar' ? 'إغلاق التفاصيل' : 'Close details'}
                  className="absolute top-4 end-4 w-10 h-10 rounded-full bg-[#FFFFFF]/90 hover:bg-[#FFFFFF] text-[#1F281C] inline-flex items-center justify-center shadow-sm cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-xs font-semibold text-[#5E6B54] tabular-nums">
                  {activeService.number} · {pickText(SERVICES_CONTENT.eyebrow, lang)}
                </p>
                <h3
                  id="service-modal-title"
                  className="mt-1 font-display font-bold text-2xl text-[#1F281C]"
                >
                  {pickText(activeService.title, lang)}
                </h3>
                <p className="mt-3 text-base text-[#424E3B] leading-relaxed">
                  {pickText(activeService.details, lang)}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {activeService.highlights[lang].map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2.5 text-sm text-[#1F281C]"
                    >
                      <span className="w-5 h-5 rounded-full bg-[#E8ECE4] text-[#3E4937] inline-flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3" aria-hidden="true" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleBookService(activeService.id)}
                    className="min-h-[46px] px-6 py-3 rounded-xl bg-[#3E4937] hover:bg-[#2A3325] text-[#FFFFFF] text-sm font-semibold transition-colors cursor-pointer"
                  >
                    {pickText(SERVICES_CONTENT.bookServiceLabel, lang)}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveService(null)}
                    className="min-h-[46px] px-5 py-3 rounded-xl bg-[#EFECE3] hover:bg-[#E5E0D3] text-[#1F281C] text-sm font-semibold transition-colors cursor-pointer"
                  >
                    {lang === 'ar' ? 'إغلاق' : 'Close'}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
