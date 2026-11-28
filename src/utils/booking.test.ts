import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CLINIC_WHATSAPP_NUMBER,
  buildWhatsAppBookingUrl,
  formatArabicWhatsAppMessage,
  getMinBookingDate,
  normalizePhoneDigits,
  validateBookingForm,
} from './booking';

test('normalizePhoneDigits strips formatting and converts Arabic-Indic numerals', () => {
  assert.equal(normalizePhoneDigits('+967 784 545 444'), '967784545444');
  assert.equal(normalizePhoneDigits('٧٧١٢٣٤٥٦٧'), '771234567');
  assert.equal(normalizePhoneDigits('00967-784-545-444'), '00967784545444');
});

test('validateBookingForm rejects empty required fields and past dates', () => {
  const errors = validateBookingForm(
    {
      name: 'أ',
      phone: '123',
      serviceId: '',
      preferredDate: '2020-01-01',
      notes: '',
    },
    'ar',
    '2026-11-28'
  );

  assert.ok(errors.name);
  assert.ok(errors.phone);
  assert.ok(errors.serviceId);
  assert.ok(errors.preferredDate);
});

test('validateBookingForm accepts valid booking input for today or future', () => {
  const errors = validateBookingForm(
    {
      name: 'أحمد محمد',
      phone: '+967 771 234 567',
      serviceId: 'general-dentistry',
      preferredDate: '2026-11-29',
      notes: 'فحص دوري',
    },
    'ar',
    '2026-11-28'
  );

  assert.deepEqual(errors, {});
});

test('formatArabicWhatsAppMessage includes all patient details and pending confirmation wording', () => {
  const msg = formatArabicWhatsAppMessage(
    {
      name: 'سارة علي',
      phone: '770123456',
      serviceId: 'dental-implants',
      preferredDate: '2026-12-05',
      notes: 'يفضل الفترة المسائية',
    },
    'زراعة الأسنان'
  );

  assert.match(msg, /عيادة الدكتور محمود رياض/);
  assert.match(msg, /بانتظار تأكيد العيادة/);
  assert.match(msg, /سارة علي/);
  assert.match(msg, /770123456/);
  assert.match(msg, /زراعة الأسنان/);
  assert.match(msg, /2026-12-05/);
  assert.match(msg, /يفضل الفترة المسائية/);
});

test('buildWhatsAppBookingUrl targets 967784545444 with encoded Arabic payload', () => {
  const url = buildWhatsAppBookingUrl(
    {
      name: 'خالد',
      phone: '784545444',
      serviceId: 'general-dentistry',
      preferredDate: '2026-12-01',
      notes: '',
    },
    'طب الأسنان العام'
  );

  assert.ok(url.startsWith(`https://wa.me/${CLINIC_WHATSAPP_NUMBER}?text=`));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.match(decoded, /خالد/);
  assert.match(decoded, /طب الأسنان العام/);
});

test('getMinBookingDate formats YYYY-MM-DD deterministically', () => {
  const sample = new Date(2026, 10, 8); // Nov 8, 2026
  assert.equal(getMinBookingDate(sample), '2026-11-08');
});
