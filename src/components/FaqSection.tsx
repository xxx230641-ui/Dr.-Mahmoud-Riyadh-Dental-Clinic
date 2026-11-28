import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { FAQ_CONTENT, pickText } from '../data/clinicContent';
import type { Language } from '../utils/booking';
import { EASE_CALM, ScrollReveal } from './MotionPrimitives';

interface FaqSectionProps {
  lang: Language;
}

export function FaqSection({ lang }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_CONTENT.items[0]?.id ?? null);

  return (
    <section id="faq" className="py-16 sm:py-24 bg-[#FFFFFF] border-t border-[#89947F]/15">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-semibold text-[#5E6B54] mb-2">
            {pickText(FAQ_CONTENT.eyebrow, lang)}
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#1F281C] text-balance">
            {pickText(FAQ_CONTENT.title, lang)}
          </h2>
        </ScrollReveal>

        <div className="mt-10 space-y-3.5">
          {FAQ_CONTENT.items.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: EASE_CALM }}
                className="rounded-2xl border border-[#89947F]/20 bg-[#F8F7F2] overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full min-h-[56px] px-5 sm:px-7 py-4 sm:py-5 flex items-center justify-between gap-4 text-start font-display font-semibold text-base sm:text-lg text-[#1F281C] hover:bg-[#EFECE3]/60 transition-colors cursor-pointer"
                >
                  <span>{pickText(item.question, lang)}</span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-[#5E6B54] transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${item.id}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.28, ease: EASE_CALM }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-7 pb-5 pt-1 text-sm sm:text-base text-[#424E3B] leading-relaxed border-t border-[#89947F]/12">
                        {pickText(item.answer, lang)}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
