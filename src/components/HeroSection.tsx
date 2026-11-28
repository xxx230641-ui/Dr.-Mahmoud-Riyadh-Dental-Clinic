import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDownLeft, ArrowDownRight, CalendarCheck2, Phone, Star } from 'lucide-react';
import { CLINIC_INFO, HERO_CONTENT, pickText } from '../data/clinicContent';
import type { Language } from '../utils/booking';
import { EASE_CALM } from './MotionPrimitives';

interface HeroSectionProps {
  lang: Language;
}

export function HeroSection({ lang }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const mainImageY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const accentCardY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative overflow-hidden bg-[#F8F7F2] pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      {/* Subtle organic background contours inspired by clinic logo & Tend calm warmth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -end-24 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(137,148,127,0.14)_0%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -start-24 w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(242,208,169,0.38)_0%,transparent_70%)]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_CALM }}
              className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#3E4937] mb-5"
            >
              <span>{pickText(CLINIC_INFO.specialty, lang)}</span>
              <span aria-hidden="true">·</span>
              <span>{pickText(HERO_CONTENT.locationLine, lang)}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05, ease: EASE_CALM }}
              className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.18] text-[#1F281C] text-balance max-w-xl"
            >
              {pickText(HERO_CONTENT.headline, lang)}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: EASE_CALM }}
              className="mt-5 text-base sm:text-lg lg:text-xl leading-relaxed text-[#424E3B] max-w-xl"
            >
              {pickText(HERO_CONTENT.subheadline, lang)}
            </motion.p>

            {/* Primary & Direct Call CTAs — zero-latency visibility */}
            <motion.div
              initial={{ y: 10 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.45, ease: EASE_CALM }}
              className="mt-8 flex flex-wrap items-center gap-3.5 w-full sm:w-auto"
            >
              <a
                href="#booking"
                className="min-h-[50px] px-7 py-3.5 rounded-2xl bg-[#3E4937] hover:bg-[#2A3325] text-[#FFFFFF] text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2.5 transition-all duration-200 hover:-translate-y-0.5 shadow-sm flex-1 sm:flex-initial whitespace-nowrap"
              >
                <CalendarCheck2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>{pickText(HERO_CONTENT.primaryCta, lang)}</span>
              </a>

              <a
                href={CLINIC_INFO.phoneHref}
                className="min-h-[50px] px-6 py-3.5 rounded-2xl bg-[#F2D0A9] hover:bg-[#eac295] text-[#1F281C] text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2.5 transition-all duration-200 hover:-translate-y-0.5 flex-1 sm:flex-initial whitespace-nowrap"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{pickText(HERO_CONTENT.callCta, lang)}</span>
                <span dir="ltr" className="tabular-nums text-xs sm:text-sm opacity-85 hidden sm:inline">
                  {CLINIC_INFO.phoneDisplay}
                </span>
              </a>
            </motion.div>

            {/* Quiet Truthful Trust Bar (Google verified 5.0/5 + direct anchor to Services) */}
            <div className="mt-9 pt-6 border-t border-[#89947F]/20 w-full flex flex-wrap items-center justify-between gap-4">
              <a
                href="#reviews"
                className="inline-flex items-center gap-2.5 text-sm text-[#3E4937] hover:text-[#1F281C] transition-colors"
              >
                <span className="inline-flex items-center gap-0.5 text-[#C88A3E]" aria-hidden="true">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </span>
                <span dir="ltr" className="font-semibold tabular-nums">
                  5.0 / 5
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {lang === 'ar'
                    ? 'بناءً على 3 مراجعات على Google'
                    : 'Based on 3 Google reviews'}
                </span>
              </a>

              <a
                href="#services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3E4937] hover:text-[#1F281C] transition-colors"
              >
                <span>{lang === 'ar' ? 'استكشف خدماتنا' : 'Explore Services'}</span>
                {lang === 'ar' ? (
                  <ArrowDownLeft className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                )}
              </a>
            </div>
          </div>

          {/* Visual Editorial Column (Arch-inspired Tend framing + subtle parallax) */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.14, ease: EASE_CALM }}
              style={{ y: mainImageY }}
              className="relative"
            >
              {/* Soft peach geometric backdrop frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 sm:-inset-4 rounded-t-[10rem] rounded-b-[2.5rem] bg-[#F2D0A9]/45 -z-10 translate-x-2 translate-y-2"
              />

              <div className="overflow-hidden rounded-t-[10rem] rounded-b-[2.5rem] bg-[#EFECE3] border border-[#89947F]/20 shadow-lg aspect-[4/3] group">
                <img
                  src={CLINIC_INFO.heroImage}
                  alt={pickText(HERO_CONTENT.suiteCaption, lang)}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              {/* Inset architectural clinic lounge preview */}
              <motion.div
                style={{ y: accentCardY }}
                className="hidden sm:flex items-center gap-3.5 mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:start-6 bg-[#FFFFFF]/95 backdrop-blur-md p-3.5 rounded-2xl border border-[#89947F]/20 shadow-md max-w-xs"
              >
                <img
                  src={CLINIC_INFO.logoPath}
                  alt={pickText(CLINIC_INFO.name, lang)}
                  className="w-11 h-11 rounded-full object-cover shrink-0 border border-[#89947F]/25"
                />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#1F281C] truncate">
                    {pickText(CLINIC_INFO.name, lang)}
                  </p>
                  <p className="text-xs text-[#424E3B] truncate">
                    {pickText(CLINIC_INFO.city, lang)}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
