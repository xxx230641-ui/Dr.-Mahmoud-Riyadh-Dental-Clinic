export type Language = 'ar' | 'en';

export interface BookingFormValues {
  name: string;
  phone: string;
  serviceId: string;
  preferredDate: string;
  notes: string;
}

export interface BookingValidationErrors {
  name?: string;
  phone?: string;
  serviceId?: string;
  preferredDate?: string;
}

export const CLINIC_WHATSAPP_NUMBER = '967784545444';
export const CLINIC_PHONE_DISPLAY = '+967 784 545 444';
export const CLINIC_PHONE_TEL = 'tel:+967784545444';

export function getMinBookingDate(referenceDate: Date = new Date()): string {
  const year = referenceDate.getFullYear();
  const month = String(referenceDate.getMonth() + 1).padStart(2, '0');
  const day = String(referenceDate.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function normalizePhoneDigits(phone: string): string {
  // Convert Arabic-Indic and Eastern Arabic numerals to ASCII digits first
  const ascii = phone
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0));
  return ascii.replace(/[^\d]/g, '');
}

export function validateBookingForm(
  values: BookingFormValues,
  lang: Language,
  todayStr: string = getMinBookingDate()
): BookingValidationErrors {
  const errors: BookingValidationErrors = {};

  const trimmedName = values.name.trim();
  if (trimmedName.length < 2) {
    errors.name =
      lang === 'ar'
        ? 'يرجى كتابة الاسم الكامل (حرفان على الأقل).'
        : 'Please enter your full name (at least 2 characters).';
  }

  const digits = normalizePhoneDigits(values.phone);
  if (digits.length < 7 || digits.length > 15) {
    errors.phone =
      lang === 'ar'
        ? 'يرجى إدخال رقم هاتف صحيح للتواصل وتأكيد الموعد.'
        : 'Please enter a valid phone number so the clinic can confirm.';
  }

  if (!values.serviceId.trim()) {
    errors.serviceId =
      lang === 'ar'
        ? 'يرجى اختيار الخدمة المطلوبة.'
        : 'Please select a requested service.';
  }

  if (!values.preferredDate.trim()) {
    errors.preferredDate =
      lang === 'ar'
        ? 'يرجى اختيار التاريخ المناسب للموعد.'
        : 'Please choose your preferred appointment date.';
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(values.preferredDate) || values.preferredDate < todayStr) {
    errors.preferredDate =
      lang === 'ar'
        ? 'يرجى اختيار تاريخ اليوم أو تاريخ قادم.'
        : 'Please select today or a future date.';
  }

  return errors;
}

export function formatArabicWhatsAppMessage(
  values: BookingFormValues,
  serviceLabelAr: string
): string {
  const cleanName = values.name.trim();
  const cleanPhone = values.phone.trim();
  const cleanDate = values.preferredDate.trim();
  const cleanNotes = values.notes.trim();

  const lines = [
    'السلام عليكم عيادة الدكتور محمود رياض،',
    'أرغب في طلب حجز موعد (بانتظار تأكيد العيادة):',
    '',
    `• الاسم: ${cleanName}`,
    `• رقم الهاتف: ${cleanPhone}`,
    `• الخدمة المطلوبة: ${serviceLabelAr}`,
    `• التاريخ المناسب: ${cleanDate}`,
  ];

  if (cleanNotes) {
    lines.push(`• ملاحظات إضافية: ${cleanNotes}`);
  }

  lines.push('', 'شكراً لكم.');

  return lines.join('\n');
}

export function buildWhatsAppBookingUrl(
  values: BookingFormValues,
  serviceLabelAr: string
): string {
  const message = formatArabicWhatsAppMessage(values, serviceLabelAr);
  return `https://wa.me/${CLINIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
