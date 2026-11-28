import { Clock, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { CLINIC_INFO, CONTACT_CONTENT, pickText } from '../data/clinicContent';
import type { Language } from '../utils/booking';
import { ScrollReveal } from './MotionPrimitives';

interface LocationContactSectionProps {
  lang: Language;
}

export function LocationContactSection({ lang }: LocationContactSectionProps) {
  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#F8F7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-2xl">
          <p className="text-sm font-semibold text-[#5E6B54] mb-2">
            {pickText(CONTACT_CONTENT.eyebrow, lang)}
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#1F281C] text-balance">
            {pickText(CONTACT_CONTENT.title, lang)}
          </h2>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Cards Column */}
          <ScrollReveal className="lg:col-span-5 flex flex-col justify-between gap-5">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFFFF] border border-[#89947F]/20 space-y-6 flex-1">
              {/* Address */}
              <div className="flex items-start gap-4">
                <span className="w-11 h-11 rounded-2xl bg-[#E8ECE4] text-[#3E4937] inline-flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display font-bold text-base text-[#1F281C]">
                    {pickText(CONTACT_CONTENT.addressLabel, lang)}
                  </h3>
                  <p className="mt-1 text-sm sm:text-base text-[#424E3B] leading-relaxed">
                    {pickText(CLINIC_INFO.address, lang)}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4 pt-5 border-t border-[#89947F]/12">
                <span className="w-11 h-11 rounded-2xl bg-[#E8ECE4] text-[#3E4937] inline-flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display font-bold text-base text-[#1F281C]">
                    {pickText(CONTACT_CONTENT.phoneLabel, lang)}
                  </h3>
                  <a
                    href={CLINIC_INFO.phoneHref}
                    dir="ltr"
                    className="mt-1 inline-block text-base sm:text-lg font-bold text-[#3E4937] hover:text-[#1F281C] tabular-nums transition-colors"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              {/* Working Hours Notice */}
              <div className="flex items-start gap-4 pt-5 border-t border-[#89947F]/12">
                <span className="w-11 h-11 rounded-2xl bg-[#FBF1E4] text-[#8F5D24] inline-flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display font-bold text-base text-[#1F281C]">
                    {pickText(CONTACT_CONTENT.hoursLabel, lang)}
                  </h3>
                  <p className="mt-1 text-sm text-[#424E3B] leading-relaxed">
                    {pickText(CONTACT_CONTENT.hoursNote, lang)}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <a
                href={CLINIC_INFO.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-4 py-3 rounded-2xl bg-[#3E4937] hover:bg-[#2A3325] text-[#FFFFFF] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">
                  {pickText(CONTACT_CONTENT.directionsBtn, lang)}
                </span>
              </a>

              <a
                href={CLINIC_INFO.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-4 py-3 rounded-2xl bg-[#F2D0A9] hover:bg-[#eac191] text-[#1F281C] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">
                  {pickText(CONTACT_CONTENT.whatsappBtn, lang)}
                </span>
              </a>

              <a
                href={CLINIC_INFO.phoneHref}
                className="min-h-[48px] px-4 py-3 rounded-2xl bg-[#FFFFFF] hover:bg-[#EFECE3] border border-[#89947F]/25 text-[#1F281C] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">
                  {pickText(CONTACT_CONTENT.callBtn, lang)}
                </span>
              </a>
            </div>
          </ScrollReveal>

          {/* Google Maps Embed Column */}
          <ScrollReveal delay={0.1} className="lg:col-span-7 flex">
            <div className="w-full min-h-[340px] lg:min-h-[440px] rounded-3xl overflow-hidden border border-[#89947F]/20 bg-[#EFECE3] relative">
              <iframe
                title={pickText(CLINIC_INFO.name, lang)}
                src={CLINIC_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[340px] lg:min-h-[440px] border-0"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
