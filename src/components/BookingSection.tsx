import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Calendar, CheckCircle2, Clock, MessageCircle, Phone } from 'lucide-react';
import { BOOKING_CONTENT, CLINIC_INFO, SERVICES_CONTENT, pickText } from '../data/clinicContent';
import {
  buildWhatsAppBookingUrl,
  formatArabicWhatsAppMessage,
  getMinBookingDate,
  validateBookingForm,
  type BookingFormValues,
  type BookingValidationErrors,
  type Language,
} from '../utils/booking';
import { EASE_CALM, ScrollReveal } from './MotionPrimitives';

interface BookingSectionProps {
  lang: Language;
  preselectedServiceId: string;
}

export function BookingSection({ lang, preselectedServiceId }: BookingSectionProps) {
  const minDate = getMinBookingDate();

  const [values, setValues] = useState<BookingFormValues>({
    name: '',
    phone: '',
    serviceId: preselectedServiceId || SERVICES_CONTENT.items[0].id,
    preferredDate: minDate,
    notes: '',
  });

  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [submittedPayload, setSubmittedPayload] = useState<{
    whatsappUrl: string;
    arabicMessage: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedServiceId) {
      setValues((prev) => ({ ...prev, serviceId: preselectedServiceId }));
      setSubmittedPayload(null);
    }
  }, [preselectedServiceId]);

  const serviceOptions = [
    ...SERVICES_CONTENT.items.map((item) => ({
      id: item.id,
      ar: item.title.ar,
      en: item.title.en,
    })),
    BOOKING_CONTENT.extraServiceOption,
  ];

  const resolveServiceArabicLabel = (serviceId: string): string => {
    const found = serviceOptions.find((opt) => opt.id === serviceId);
    return found ? found.ar : BOOKING_CONTENT.extraServiceOption.ar;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateBookingForm(values, lang, minDate);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const serviceLabelAr = resolveServiceArabicLabel(values.serviceId);
    const arabicMessage = formatArabicWhatsAppMessage(values, serviceLabelAr);
    const whatsappUrl = buildWhatsAppBookingUrl(values, serviceLabelAr);

    setSubmittedPayload({ whatsappUrl, arabicMessage });
  };

  return (
    <section id="booking" className="py-16 sm:py-24 bg-[#EFECE3]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left / Info Column */}
          <ScrollReveal className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#5E6B54] mb-2">
              {pickText(BOOKING_CONTENT.eyebrow, lang)}
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#1F281C] leading-snug text-balance">
              {pickText(BOOKING_CONTENT.title, lang)}
            </h2>
            <p className="mt-4 text-base text-[#424E3B] leading-relaxed">
              {pickText(BOOKING_CONTENT.subtitle, lang)}
            </p>

            {/* Explicit Pending Confirmation Notice */}
            <div className="mt-6 p-5 rounded-2xl bg-[#FBF1E4] border border-[#F2D0A9] text-sm text-[#1F281C] flex items-start gap-3">
              <Clock className="w-5 h-5 shrink-0 text-[#8F5D24] mt-0.5" aria-hidden="true" />
              <p className="leading-relaxed font-medium">
                {pickText(BOOKING_CONTENT.pendingNotice, lang)}
              </p>
            </div>

            {/* Direct Phone Box */}
            <div className="mt-6 p-6 rounded-2xl bg-[#FFFFFF] border border-[#89947F]/20">
              <p className="text-sm font-medium text-[#424E3B]">
                {pickText(BOOKING_CONTENT.directCallPrefix, lang)}
              </p>
              <a
                href={CLINIC_INFO.phoneHref}
                className="mt-2 min-h-[44px] inline-flex items-center gap-2.5 text-lg font-bold text-[#1F281C] hover:text-[#3E4937] transition-colors"
              >
                <span className="w-10 h-10 rounded-xl bg-[#E8ECE4] text-[#3E4937] inline-flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </span>
                <span dir="ltr" className="tabular-nums">
                  {CLINIC_INFO.phoneDisplay}
                </span>
              </a>
            </div>
          </ScrollReveal>

          {/* Form Card Column */}
          <ScrollReveal delay={0.08} className="lg:col-span-7">
            <div className="bg-[#FFFFFF] rounded-3xl border border-[#89947F]/20 p-6 sm:p-8 lg:p-10 shadow-sm">
              <AnimatePresence mode="wait">
                {submittedPayload ? (
                  <motion.div
                    key="booking-ready"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35, ease: EASE_CALM }}
                    className="space-y-6"
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="w-12 h-12 rounded-2xl bg-[#E8ECE4] text-[#3E4937] inline-flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-display font-bold text-2xl text-[#1F281C]">
                          {pickText(BOOKING_CONTENT.readyState.title, lang)}
                        </h3>
                        <p className="mt-1.5 text-sm sm:text-base text-[#424E3B] leading-relaxed">
                          {pickText(BOOKING_CONTENT.readyState.subtitle, lang)}
                        </p>
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#F8F7F2] border border-[#89947F]/20">
                      <p className="text-xs font-semibold text-[#5E6B54] mb-2">
                        {pickText(BOOKING_CONTENT.readyState.previewLabel, lang)}
                      </p>
                      <div dir="rtl" className="text-sm text-[#1F281C] leading-relaxed space-y-1">
                        <p>السلام عليكم عيادة الدكتور محمود رياض،</p>
                        <p>أرغب في طلب حجز موعد (بانتظار تأكيد العيادة):</p>
                        <p>• الاسم: {values.name.trim()}</p>
                        <p>
                          • رقم الهاتف:{' '}
                          <span dir="ltr" className="inline-block tabular-nums font-medium">
                            {values.phone.trim()}
                          </span>
                        </p>
                        <p>• الخدمة المطلوبة: {resolveServiceArabicLabel(values.serviceId)}</p>
                        <p>
                          • التاريخ المناسب:{' '}
                          <span dir="ltr" className="inline-block tabular-nums font-medium">
                            {values.preferredDate.trim()}
                          </span>
                        </p>
                        {values.notes.trim() && (
                          <p>• ملاحظات إضافية: {values.notes.trim()}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={submittedPayload.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[48px] px-6 py-3 rounded-2xl bg-[#3E4937] hover:bg-[#2A3325] text-[#FFFFFF] text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2.5 transition-colors flex-1 sm:flex-initial"
                      >
                        <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                        <span>{pickText(BOOKING_CONTENT.readyState.openWhatsappBtn, lang)}</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => setSubmittedPayload(null)}
                        className="min-h-[48px] px-5 py-3 rounded-2xl bg-[#EFECE3] hover:bg-[#E5E0D3] text-[#1F281C] text-sm font-semibold transition-colors cursor-pointer"
                      >
                        {pickText(BOOKING_CONTENT.readyState.editBtn, lang)}
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="booking-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="booking-name"
                          className="block text-sm font-semibold text-[#1F281C] mb-2"
                        >
                          {pickText(BOOKING_CONTENT.fields.name.label, lang)}
                        </label>
                        <input
                          id="booking-name"
                          type="text"
                          required
                          value={values.name}
                          onChange={(e) => {
                            setValues({ ...values, name: e.target.value });
                            if (errors.name) setErrors({ ...errors, name: undefined });
                          }}
                          placeholder={pickText(BOOKING_CONTENT.fields.name.placeholder, lang)}
                          className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#F8F7F2] border border-[#89947F]/30 text-[#1F281C] text-base placeholder:text-[#707B68] focus:border-[#3E4937] focus:bg-[#FFFFFF] transition-colors"
                        />
                        {errors.name && (
                          <p role="alert" className="mt-1.5 text-xs font-medium text-[#9F2D20]">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="booking-phone"
                          className="block text-sm font-semibold text-[#1F281C] mb-2"
                        >
                          {pickText(BOOKING_CONTENT.fields.phone.label, lang)}
                        </label>
                        <input
                          id="booking-phone"
                          type="tel"
                          required
                          dir="ltr"
                          value={values.phone}
                          onChange={(e) => {
                            setValues({ ...values, phone: e.target.value });
                            if (errors.phone) setErrors({ ...errors, phone: undefined });
                          }}
                          placeholder={pickText(BOOKING_CONTENT.fields.phone.placeholder, lang)}
                          className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#F8F7F2] border border-[#89947F]/30 text-[#1F281C] text-base placeholder:text-[#707B68] focus:border-[#3E4937] focus:bg-[#FFFFFF] transition-colors text-start tabular-nums"
                        />
                        {errors.phone && (
                          <p role="alert" className="mt-1.5 text-xs font-medium text-[#9F2D20]">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="booking-service"
                          className="block text-sm font-semibold text-[#1F281C] mb-2"
                        >
                          {pickText(BOOKING_CONTENT.fields.service.label, lang)}
                        </label>
                        <select
                          id="booking-service"
                          required
                          value={values.serviceId}
                          onChange={(e) => {
                            setValues({ ...values, serviceId: e.target.value });
                            if (errors.serviceId) setErrors({ ...errors, serviceId: undefined });
                          }}
                          className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#F8F7F2] border border-[#89947F]/30 text-[#1F281C] text-base focus:border-[#3E4937] focus:bg-[#FFFFFF] transition-colors"
                        >
                          {serviceOptions.map((option) => (
                            <option key={option.id} value={option.id}>
                              {option[lang]}
                            </option>
                          ))}
                        </select>
                        {errors.serviceId && (
                          <p role="alert" className="mt-1.5 text-xs font-medium text-[#9F2D20]">
                            {errors.serviceId}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="booking-date"
                          className="block text-sm font-semibold text-[#1F281C] mb-2"
                        >
                          {pickText(BOOKING_CONTENT.fields.date.label, lang)}
                        </label>
                        <div className="relative">
                          <input
                            id="booking-date"
                            type="date"
                            required
                            min={minDate}
                            value={values.preferredDate}
                            onChange={(e) => {
                              setValues({ ...values, preferredDate: e.target.value });
                              if (errors.preferredDate)
                                setErrors({ ...errors, preferredDate: undefined });
                            }}
                            className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#F8F7F2] border border-[#89947F]/30 text-[#1F281C] text-base focus:border-[#3E4937] focus:bg-[#FFFFFF] transition-colors tabular-nums"
                          />
                          <Calendar
                            className="pointer-events-none w-4 h-4 text-[#5E6B54] hidden"
                            aria-hidden="true"
                          />
                        </div>
                        {errors.preferredDate && (
                          <p role="alert" className="mt-1.5 text-xs font-medium text-[#9F2D20]">
                            {errors.preferredDate}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-notes"
                        className="block text-sm font-semibold text-[#1F281C] mb-2"
                      >
                        {pickText(BOOKING_CONTENT.fields.notes.label, lang)}
                      </label>
                      <textarea
                        id="booking-notes"
                        rows={3}
                        value={values.notes}
                        onChange={(e) => setValues({ ...values, notes: e.target.value })}
                        placeholder={pickText(BOOKING_CONTENT.fields.notes.placeholder, lang)}
                        className="w-full px-4 py-3 rounded-xl bg-[#F8F7F2] border border-[#89947F]/30 text-[#1F281C] text-base placeholder:text-[#707B68] focus:border-[#3E4937] focus:bg-[#FFFFFF] transition-colors resize-y"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full min-h-[52px] px-7 py-3.5 rounded-2xl bg-[#3E4937] hover:bg-[#2A3325] text-[#FFFFFF] text-base font-semibold inline-flex items-center justify-center gap-2.5 transition-all duration-200 hover:-translate-y-0.5 shadow-sm cursor-pointer"
                    >
                      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                      <span>{pickText(BOOKING_CONTENT.submitButton, lang)}</span>
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
