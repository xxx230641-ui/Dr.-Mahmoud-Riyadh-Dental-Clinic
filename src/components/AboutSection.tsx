import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { ABOUT_CONTENT, CLINIC_INFO, pickText } from '../data/clinicContent';
import type { Language } from '../utils/booking';
import { EASE_CALM, ScrollReveal } from './MotionPrimitives';

interface AboutSectionProps {
  lang: Language;
}

export function AboutSection({ lang }: AboutSectionProps) {
  const commitments = ABOUT_CONTENT.commitments[lang];

  return (
    <section id="about" className="py-16 sm:py-24 bg-[#FFFFFF] border-y border-[#89947F]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Reception Image */}
          <ScrollReveal className="lg:col-span-6 flex">
            <div className="relative w-full overflow-hidden rounded-[2rem] bg-[#EFECE3] border border-[#89947F]/15 group min-h-[300px] lg:min-h-[440px]">
              <img
                src={CLINIC_INFO.receptionImage}
                alt={pickText(CLINIC_INFO.name, lang)}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F281C]/65 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-5 inset-x-5 sm:bottom-7 sm:inset-x-7 text-[#FFFFFF]">
                <p className="text-xs font-medium opacity-90">
                  {pickText(CLINIC_INFO.city, lang)}
                </p>
                <p className="font-display font-semibold text-lg sm:text-xl mt-1">
                  {pickText(CLINIC_INFO.name, lang)}
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* About Text Content */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <ScrollReveal>
              <p className="text-sm font-semibold text-[#5E6B54] mb-2">
                {pickText(ABOUT_CONTENT.eyebrow, lang)}
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#1F281C] leading-snug text-balance">
                {pickText(ABOUT_CONTENT.title, lang)}
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.08}>
              <p className="mt-5 text-base sm:text-lg font-medium text-[#2A3325] leading-relaxed">
                {pickText(ABOUT_CONTENT.lead, lang)}
              </p>
              <p className="mt-3 text-base text-[#424E3B] leading-relaxed">
                {pickText(ABOUT_CONTENT.body, lang)}
              </p>
            </ScrollReveal>

            <ul className="mt-8 space-y-3.5">
              {commitments.map((item, index) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.06 * index, ease: EASE_CALM }}
                  className="flex items-start gap-3 text-sm sm:text-base text-[#1F281C]"
                >
                  <span className="mt-0.5 w-6 h-6 rounded-full bg-[#E8ECE4] text-[#3E4937] inline-flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span className="leading-relaxed">{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
