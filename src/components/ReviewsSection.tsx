import { ExternalLink, Star } from 'lucide-react';
import { CLINIC_INFO, REVIEWS_CONTENT, pickText } from '../data/clinicContent';
import type { Language } from '../utils/booking';
import { ScrollReveal } from './MotionPrimitives';

interface ReviewsSectionProps {
  lang: Language;
}

export function ReviewsSection({ lang }: ReviewsSectionProps) {
  return (
    <section id="reviews" className="py-16 sm:py-24 bg-[#F8F7F2]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="bg-[#FFFFFF] rounded-[2.25rem] border border-[#89947F]/20 p-8 sm:p-12 lg:p-14 text-center shadow-xs">
            <p className="text-sm font-semibold text-[#5E6B54]">
              {pickText(REVIEWS_CONTENT.eyebrow, lang)}
            </p>
            <h2 className="mt-2 font-display font-bold text-3xl sm:text-4xl text-[#1F281C] text-balance">
              {pickText(REVIEWS_CONTENT.title, lang)}
            </h2>

            {/* Verified Google Rating Only — No Fabricated Reviews */}
            <div className="mt-8 inline-flex flex-col items-center gap-3 px-8 py-6 rounded-3xl bg-[#FBF1E4]/75 border border-[#F2D0A9]">
              <div
                className="flex items-center gap-1.5 text-[#C88A3E]"
                aria-label={pickText(REVIEWS_CONTENT.ratingSummary, lang)}
              >
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-6 h-6 fill-current" aria-hidden="true" />
                ))}
              </div>

              <div className="font-display font-bold text-4xl sm:text-5xl text-[#1F281C] tabular-nums">
                {CLINIC_INFO.googleRating.score}
                <span className="text-xl sm:text-2xl text-[#424E3B] font-normal">
                  {' '}
                  / {CLINIC_INFO.googleRating.outOf}
                </span>
              </div>

              <p className="text-base sm:text-lg font-semibold text-[#1F281C]">
                {pickText(REVIEWS_CONTENT.ratingSummary, lang)}
              </p>
            </div>

            <p className="mt-6 text-sm sm:text-base text-[#424E3B] max-w-xl mx-auto leading-relaxed">
              {pickText(REVIEWS_CONTENT.verifiedNote, lang)}
            </p>

            <div className="mt-7">
              <a
                href={CLINIC_INFO.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[46px] px-6 py-3 rounded-2xl bg-[#EFECE3] hover:bg-[#E5E0D3] text-[#1F281C] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>{pickText(REVIEWS_CONTENT.googleCta, lang)}</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
