import { CLINIC_INFO, NAV_ITEMS, pickText } from '../data/clinicContent';
import type { Language } from '../utils/booking';

interface FooterProps {
  lang: Language;
}

export function Footer({ lang }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1F281C] text-[#F8F7F2] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#FFFFFF]/15">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src={CLINIC_INFO.logoPath}
                alt={pickText(CLINIC_INFO.name, lang)}
                className="w-12 h-12 rounded-full object-cover border border-[#F2D0A9]/40 shrink-0"
              />
              <div>
                <p className="font-display font-bold text-lg text-[#FFFFFF]">
                  {pickText(CLINIC_INFO.name, lang)}
                </p>
                <p className="text-xs text-[#F2D0A9]">
                  {pickText(CLINIC_INFO.specialty, lang)}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm text-[#F8F7F2]/80 leading-relaxed max-w-md">
              {pickText(CLINIC_INFO.address, lang)}
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-[#F2D0A9] mb-3">
              {lang === 'ar' ? 'روابط سريعة' : 'Quick Links'}
            </h3>
            <ul className="grid grid-cols-2 gap-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-[#F8F7F2]/85 hover:text-[#FFFFFF] transition-colors"
                  >
                    {pickText(item.label, lang)}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#booking"
                  className="text-[#F2D0A9] hover:text-[#FFFFFF] font-medium transition-colors"
                >
                  {lang === 'ar' ? 'حجز موعد' : 'Book Appointment'}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-[#F2D0A9] mb-3">
              {lang === 'ar' ? 'التواصل المباشر' : 'Direct Contact'}
            </h3>
            <a
              href={CLINIC_INFO.phoneHref}
              dir="ltr"
              className="inline-block text-base font-bold text-[#FFFFFF] hover:text-[#F2D0A9] tabular-nums transition-colors"
            >
              {CLINIC_INFO.phoneDisplay}
            </a>
            <div className="mt-3">
              <a
                href={CLINIC_INFO.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[#F8F7F2]/85 hover:text-[#F2D0A9] underline underline-offset-4 transition-colors"
              >
                {lang === 'ar' ? 'مراسلة عبر واتساب' : 'Message on WhatsApp'}
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F8F7F2]/70">
          <p>
            © <span className="tabular-nums">{year}</span> {pickText(CLINIC_INFO.name, lang)}.{' '}
            {lang === 'ar' ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
          </p>
          <p>{pickText(CLINIC_INFO.city, lang)}</p>
        </div>
      </div>
    </footer>
  );
}
