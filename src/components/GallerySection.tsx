import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_CONTENT, pickText, type GalleryItem } from '../data/clinicContent';
import type { Language } from '../utils/booking';
import { EASE_CALM, ScrollReveal } from './MotionPrimitives';

interface GallerySectionProps {
  lang: Language;
}

export function GallerySection({ lang }: GallerySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'all' | 'reception' | 'treatment' | 'equipment' | 'clinic'
  >('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    selectedCategory === 'all'
      ? GALLERY_CONTENT.items
      : GALLERY_CONTENT.items.filter((item) => item.category === selectedCategory);

  const activeItem: GalleryItem | null =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
  };

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
  };

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-[#FFFFFF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <ScrollReveal className="max-w-2xl">
            <p className="text-sm font-semibold text-[#5E6B54] mb-2">
              {pickText(GALLERY_CONTENT.eyebrow, lang)}
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#1F281C] leading-snug text-balance">
              {pickText(GALLERY_CONTENT.title, lang)}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#424E3B] leading-relaxed">
              {pickText(GALLERY_CONTENT.subtitle, lang)}
            </p>
          </ScrollReveal>

          {/* Interactive Filter Controls */}
          <div
            role="group"
            aria-label={lang === 'ar' ? 'تصفية صور المعرض' : 'Filter gallery spaces'}
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[#F8F7F2] border border-[#89947F]/15 self-start lg:self-auto"
          >
            {GALLERY_CONTENT.filters.map((filter) => {
              const isActive = selectedCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(filter.id);
                    setLightboxIndex(null);
                  }}
                  className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-[#3E4937] text-[#FFFFFF] shadow-xs'
                      : 'text-[#3E4937] hover:text-[#1F281C] hover:bg-[#EFECE3]'
                  }`}
                >
                  {pickText(filter.label, lang)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Cards */}
        <motion.div
          key={selectedCategory}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: EASE_CALM }}
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredItems.map((item, idx) => (
            <article
              key={item.id}
              className="group relative overflow-hidden rounded-3xl bg-[#F8F7F2] border border-[#89947F]/15 flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#EFECE3]">
                <img
                  src={item.image}
                  alt={pickText(item.title, lang)}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`${lang === 'ar' ? 'تكبير صورة' : 'Enlarge'} ${pickText(item.title, lang)}`}
                  className="absolute bottom-3 end-3 w-10 h-10 rounded-full bg-[#FFFFFF]/90 hover:bg-[#FFFFFF] text-[#1F281C] inline-flex items-center justify-center shadow-sm opacity-95 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-200 cursor-pointer"
                >
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="p-5 sm:p-6">
                <h3 className="font-display font-bold text-lg text-[#1F281C]">
                  {pickText(item.title, lang)}
                </h3>
                <p className="mt-1.5 text-sm text-[#424E3B] leading-relaxed">
                  {pickText(item.caption, lang)}
                </p>
              </div>
            </article>
          ))}
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#1F281C]/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={pickText(activeItem.title, lang)}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, ease: EASE_CALM }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-[#FFFFFF] rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl"
            >
              <div className="relative aspect-[4/3] bg-[#EFECE3]">
                <img
                  src={activeItem.image}
                  alt={pickText(activeItem.title, lang)}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label={lang === 'ar' ? 'إغلاق المعرض' : 'Close gallery view'}
                  className="absolute top-4 end-4 w-11 h-11 rounded-full bg-[#FFFFFF]/90 hover:bg-[#FFFFFF] text-[#1F281C] inline-flex items-center justify-center shadow-sm cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={lang === 'ar' ? handleNext : handlePrev}
                      aria-label={lang === 'ar' ? 'الصورة التالية' : 'Previous image'}
                      className="absolute top-1/2 -translate-y-1/2 start-4 w-11 h-11 rounded-full bg-[#FFFFFF]/90 hover:bg-[#FFFFFF] text-[#1F281C] inline-flex items-center justify-center shadow-sm cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5 rtl:rotate-180" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={lang === 'ar' ? handlePrev : handleNext}
                      aria-label={lang === 'ar' ? 'الصورة السابقة' : 'Next image'}
                      className="absolute top-1/2 -translate-y-1/2 end-4 w-11 h-11 rounded-full bg-[#FFFFFF]/90 hover:bg-[#FFFFFF] text-[#1F281C] inline-flex items-center justify-center shadow-sm cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5 rtl:rotate-180" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-display font-bold text-xl text-[#1F281C]">
                    {pickText(activeItem.title, lang)}
                  </h3>
                  <p className="mt-1 text-sm text-[#424E3B]">
                    {pickText(activeItem.caption, lang)}
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#5E6B54] tabular-nums shrink-0">
                  {(lightboxIndex ?? 0) + 1} / {filteredItems.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
