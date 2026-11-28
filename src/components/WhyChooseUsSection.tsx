import { motion } from 'motion/react';
import { WHY_CHOOSE_CONTENT, pickText } from '../data/clinicContent';
import type { Language } from '../utils/booking';
import { EASE_CALM, ScrollReveal } from './MotionPrimitives';

interface WhyChooseUsSectionProps {
  lang: Language;
}

export function WhyChooseUsSection({ lang }: WhyChooseUsSectionProps) {
  return (
    <section id="why-us" className="py-16 sm:py-24 bg-[#89947F] text-[#FFFFFF] relative overflow-hidden">
      {/* Subtle architectural tonal backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -end-32 w-[28rem] h-[28rem] rounded-full bg-[radial-gradient(circle,rgba(242,208,169,0.2)_0%,transparent_70%)]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <ScrollReveal className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#F2D0A9] mb-2">
              {pickText(WHY_CHOOSE_CONTENT.eyebrow, lang)}
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#FFFFFF] leading-snug text-balance">
              {pickText(WHY_CHOOSE_CONTENT.title, lang)}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#F8F7F2]/90 leading-relaxed">
              {pickText(WHY_CHOOSE_CONTENT.subtitle, lang)}
            </p>

            <div className="mt-8">
              <a
                href="#booking"
                className="min-h-[48px] px-7 py-3 rounded-2xl bg-[#F2D0A9] hover:bg-[#eac191] text-[#1F281C] text-sm sm:text-base font-semibold inline-flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
              >
                {lang === 'ar' ? 'اطلب موعد زيارتك' : 'Request Your Visit'}
              </a>
            </div>
          </ScrollReveal>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {WHY_CHOOSE_CONTENT.pillars.map((pillar, idx) => (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE_CALM }}
                className="p-6 sm:p-7 rounded-3xl bg-[#3E4937]/60 border border-[#FFFFFF]/15 backdrop-blur-xs"
              >
                <span className="text-xs font-semibold text-[#F2D0A9] tabular-nums">
                  {pillar.number}
                </span>
                <h3 className="mt-2.5 font-display font-bold text-xl text-[#FFFFFF]">
                  {pickText(pillar.title, lang)}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#F8F7F2]/88 leading-relaxed">
                  {pickText(pillar.description, lang)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
