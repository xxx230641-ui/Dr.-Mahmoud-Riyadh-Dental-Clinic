import type { Language } from '../utils/booking';

export interface BilingualText {
  ar: string;
  en: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  icon: 'shield' | 'sparkles' | 'layers' | 'heartPulse';
  image: string;
  title: BilingualText;
  summary: BilingualText;
  details: BilingualText;
  highlights: {
    ar: string[];
    en: string[];
  };
}

export interface GalleryItem {
  id: string;
  category: 'reception' | 'treatment' | 'equipment' | 'clinic';
  image: string;
  title: BilingualText;
  caption: BilingualText;
}

export interface FaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

export interface WhyPillar {
  number: string;
  title: BilingualText;
  description: BilingualText;
}

export const CLINIC_INFO = {
  logoPath: '/assets/aistudio/IMG_20261128_190646_6d419b29.jpg',
  heroImage: '/src/assets/images/hero_dental_suite_1795882793817.jpg',
  receptionImage: '/src/assets/images/gallery_reception_lounge_1795882796536.jpg',
  name: {
    ar: 'عيادة الدكتور محمود رياض',
    en: 'Dr. Mahmoud Riyadh Dental Clinic',
  },
  shortName: {
    ar: 'د. محمود رياض',
    en: 'Dr. Mahmoud Riyadh',
  },
  specialty: {
    ar: 'عيادة طب أسنان',
    en: 'Dental Clinic',
  },
  address: {
    ar: 'جولة فلسطين، مقابل المستشفى اليمني الألماني، الدور الثالث، شارع حدة، صنعاء، اليمن.',
    en: 'Palestine Roundabout, Opposite the Yemeni-German Hospital, 3rd Floor, Hadda Street, Sana\'a, Yemen.',
  },
  city: {
    ar: 'شارع حدة، صنعاء — اليمن',
    en: 'Hadda Street, Sana\'a, Yemen',
  },
  phoneDisplay: '+967 784 545 444',
  phoneHref: 'tel:+967784545444',
  whatsappBaseUrl: 'https://wa.me/967784545444',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=%D8%AC%D9%88%D9%84%D8%A9+%D9%81%D9%84%D8%B3%D8%B7%D9%8A%D9%86+%D9%85%D9%82%D8%A7%D8%A8%D9%84+%D8%A7%D9%84%D9%85%D8%B3%D8%AA%D8%B4%D9%81%D9%89+%D8%A7%D9%84%D9%8A%D9%85%D9%86%D9%8A+%D8%A7%D9%84%D8%A3%D9%84%D9%85%D8%A7%D9%86%D9%8A+%D8%B4%D8%A7%D8%B1%D8%B9+%D8%AD%D8%AF%D8%A9+%D8%B5%D9%86%D8%B9%D8%A7%D8%A1',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=%D8%AC%D9%88%D9%84%D8%A9+%D9%81%D9%84%D8%B3%D8%B7%D9%8A%D9%86+%D8%B4%D8%A7%D8%B1%D8%B9+%D8%AD%D8%AF%D8%A9+%D8%B5%D9%86%D8%B9%D8%A7%D8%A1&t=&z=16&ie=UTF8&iwloc=&output=embed',
  googleRating: {
    score: '5.0',
    outOf: '5',
    reviewCount: 3,
  },
};

export const NAV_ITEMS: Array<{ id: string; href: string; label: BilingualText }> = [
  { id: 'hero', href: '#hero', label: { ar: 'الرئيسية', en: 'Home' } },
  { id: 'about', href: '#about', label: { ar: 'من نحن', en: 'About' } },
  { id: 'services', href: '#services', label: { ar: 'خدماتنا', en: 'Services' } },
  { id: 'gallery', href: '#gallery', label: { ar: 'المعرض', en: 'Gallery' } },
  { id: 'contact', href: '#contact', label: { ar: 'تواصل معنا', en: 'Contact' } },
];

export const HERO_CONTENT = {
  locationLine: {
    ar: 'صنعاء · شارع حدة · جولة فلسطين',
    en: 'Sana\'a · Hadda Street · Palestine Roundabout',
  },
  headline: {
    ar: 'ابتسامتك تبدأ من هنا',
    en: 'Your Smile Starts Here',
  },
  subheadline: {
    ar: 'نقدم لك رعاية متخصصة في طب الأسنان، مع اهتمام براحتك وتفاصيل ابتسامتك.',
    en: 'We offer specialized dental care tailored around your comfort and every detail of your smile.',
  },
  primaryCta: {
    ar: 'احجز موعدك الآن',
    en: 'Book an Appointment',
  },
  callCta: {
    ar: 'اتصال مباشر',
    en: 'Call Directly',
  },
  suiteCaption: {
    ar: 'بيئة هادئة ومريحة مصممة لراحتك في كل زيارة',
    en: 'A calm, welcoming clinical space designed for your comfort',
  },
};

export const ABOUT_CONTENT = {
  eyebrow: {
    ar: 'من نحن',
    en: 'About the Clinic',
  },
  title: {
    ar: 'رعاية أسنان هادئة تضع راحتك أولاً',
    en: 'Thoughtful Dental Care Centered on Your Comfort',
  },
  lead: {
    ar: 'في عيادة الدكتور محمود رياض في صنعاء، نؤمن بأن زيارة طبيب الأسنان يجب أن تكون تجربة مطمئنة وواضحة من اللحظة الأولى.',
    en: 'At Dr. Mahmoud Riyadh Dental Clinic in Sana\'a, we believe visiting the dentist should feel calm, clear, and reassuring from the moment you arrive.',
  },
  body: {
    ar: 'نحرص في عيادتنا بشارع حدة على الجمع بين الدقة الطبية والاهتمام بالتفاصيل التي تجعل المريض يشعر بالطمأنينة، مع شرح واضح لخيارات العناية المتاحة واحترام كامل لوقتكم وراحتكم.',
    en: 'Located on Hadda Street, our clinic focuses on attentive clinical care, transparent communication about your treatment options, and a serene atmosphere designed to put every patient at ease.',
  },
  commitments: {
    ar: [
      'اهتمام شخصي براحة المريض قبل وأثناء كل جلسة',
      'وضوح تام في شرح خطة العناية والخطوات العلاجية',
      'معايير دقيقة للنظافة والتعقيم في جميع غرف العلاج',
      'موقع يسهل الوصول إليه في شارع حدة مقابل المستشفى اليمني الألماني',
    ],
    en: [
      'Attentive care tailored to patient comfort at every visit',
      'Clear, unhurried explanation of care plans and options',
      'Strict hygiene and sterilization standards across all suites',
      'Convenient Hadda Street location opposite the Yemeni-German Hospital',
    ],
  },
};

export const SERVICES_CONTENT = {
  eyebrow: {
    ar: 'خدماتنا',
    en: 'Our Services',
  },
  title: {
    ar: 'رعاية متخصصة لكل تفاصيل ابتسامتك',
    en: 'Comprehensive Care for Every Smile Detail',
  },
  subtitle: {
    ar: 'مجموعة من خدمات طب الأسنان والعناية الفموية في بيئة هادئة ومريحة.',
    en: 'Core dental and oral health services delivered in a calm, welcoming clinical setting.',
  },
  confirmationNotice: {
    ar: 'ملاحظة: تخضع قائمة الخدمات والتفاصيل العلاجية النهائية للتأكيد المباشر من العيادة بعد الفحص والتقييم.',
    en: 'Note: Final service availability and individual treatment plans are confirmed directly by the clinic following consultation.',
  },
  bookServiceLabel: {
    ar: 'اطلب موعداً لهذه الخدمة',
    en: 'Request This Service',
  },
  viewDetailsLabel: {
    ar: 'تفاصيل الخدمة',
    en: 'View Details',
  },
  items: [
    {
      id: 'general-dentistry',
      number: '01',
      icon: 'shield',
      image: '/src/assets/images/service_general_care_1795882794012.jpg',
      title: {
        ar: 'طب الأسنان العام',
        en: 'General Dentistry',
      },
      summary: {
        ar: 'الفحوصات الدورية، التقييم الشامل لصحة الفم واللثة، ووضع خطط العناية الوقائية المناسبة.',
        en: 'Routine oral examinations, gum health assessments, and personalized preventive dental care plans.',
      },
      details: {
        ar: 'نبدأ دائماً بفحص دقيق ومريح لتقييم صحة الأسنان واللثة، ومناقشة احتياجاتك بوضوح وهدوء لوضع خطة عناية مناسبة تحافظ على صحة الفم على المدى الطويل.',
        en: 'Every visit starts with a careful, unhurried examination of your teeth and gums, accompanied by clear explanations so you always understand your oral health options.',
      },
      highlights: {
        ar: ['فحص شامل للأسنان واللثة', 'استشارة وتشخيص واضح', 'إرشادات للعناية الوقائية اليومية'],
        en: ['Comprehensive dental & gum exam', 'Clear diagnostic consultation', 'Preventive daily care guidance'],
      },
    },
    {
      id: 'restorative-fillings',
      number: '02',
      icon: 'sparkles',
      image: '/src/assets/images/service_restorative_craft_1795882794334.jpg',
      title: {
        ar: 'حشوات الأسنان والعلاجات الترميمية',
        en: 'Dental Fillings & Restorative Care',
      },
      summary: {
        ar: 'ترميم الأسنان المتضررة أو المصابة بالتسوس مع الحفاظ على الشكل الطبيعي وراحة المضغ.',
        en: 'Restoring decayed or damaged teeth with careful attention to natural aesthetics and comfortable bite.',
      },
      details: {
        ar: 'تهدف العلاجات الترميمية إلى استعادة وظيفة السن ومظهره المتناسق بأسلوب لطيف ودقيق يراعي راحة المريض ويحافظ على البنية السليمة للسن.',
        en: 'Our restorative approach focuses on preserving healthy tooth structure while gently restoring strength, natural shade harmony, and everyday comfort.',
      },
      highlights: {
        ar: ['معالجة تسوس الأسنان بدقة', 'ترميم متناسق مع لون الأسنان', 'الحفاظ على راحة الإطباق والمضغ'],
        en: ['Careful decay removal & restoration', 'Natural shade-matched results', 'Balanced, comfortable bite alignment'],
      },
    },
    {
      id: 'dental-implants',
      number: '03',
      icon: 'layers',
      image: '/src/assets/images/service_implant_precision_1795882795996.jpg',
      title: {
        ar: 'زراعة الأسنان',
        en: 'Dental Implants',
      },
      summary: {
        ar: 'تقييم وحلول تعويض الأسنان المفقودة لاستعادة الثقة والوظيفة الطبيعية للابتسامة.',
        en: 'Thoughtful evaluation and restorative implant solutions designed to replace missing teeth naturally.',
      },
      details: {
        ar: 'يتم تقييم كل حالة بشكل فردي ودقيق قبل البدء، للتأكد من ملاءمة الخطة العلاجية وتوضيح كافة المراحل والخطوات للمريض قبل التأكيد النهائي مع العيادة.',
        en: 'Each implant case is carefully evaluated individually to review suitability, timeline, and restorative steps with full transparency prior to clinic confirmation.',
      },
      highlights: {
        ar: ['تقييم فردي دقيق للحالة', 'استعادة المظهر الطبيعي للابتسامة', 'دعم وظيفة المضغ بثبات'],
        en: ['Individualized clinical evaluation', 'Natural-looking smile restoration', 'Stable everyday chewing support'],
      },
    },
    {
      id: 'oral-maxillofacial-surgery',
      number: '04',
      icon: 'heartPulse',
      image: '/src/assets/images/service_oral_surgery_1795882796294.jpg',
      title: {
        ar: 'جراحة الفم والوجه والفكين',
        en: 'Oral & Maxillofacial Surgery',
      },
      summary: {
        ar: 'رعاية جراحية دقيقة لحالات الفم والأسنان والفكين في بيئة معقمة تراعي أقصى درجات الأمان والراحة.',
        en: 'Careful oral and maxillofacial surgical consultations and procedures in a calm, sterile clinical setting.',
      },
      details: {
        ar: 'نحرص في الحالات الجراحية على التقييم المسبق الواضح وتهيئة المريض نفسياً وطبياً، مع توفير بيئة علاجية هادئة وإرشادات متابعة واضحة بعد الإجراء.',
        en: 'Surgical care is approached with thorough pre-procedure assessment, gentle patient preparation, spotless sterilization, and clear post-visit guidance.',
      },
      highlights: {
        ar: ['تقييم وتشخيص قبل الإجراء', 'بيئة معقمة ومجهزة بعناية', 'إرشادات متابعة واضحة للراحة بعد الزيارة'],
        en: ['Thorough pre-procedure evaluation', 'Calm, carefully sterilized suite', 'Clear post-care recovery guidance'],
      },
    },
  ] as ServiceItem[],
};

export const WHY_CHOOSE_CONTENT = {
  eyebrow: {
    ar: 'لماذا تختار عيادتنا؟',
    en: 'Why Choose Our Clinic',
  },
  title: {
    ar: 'تجربة علاجية تجمع بين الهدوء والدقة',
    en: 'A Dental Experience Built Around Calm & Precision',
  },
  subtitle: {
    ar: 'صممنا كل تفصيل في العيادة لتشعر بالارتياح منذ دخولك وحتى إتمام زيارتك.',
    en: 'Every detail of our space and workflow is crafted to remove anxiety and respect your time.',
  },
  pillars: [
    {
      number: '01',
      title: {
        ar: 'راحة المريض أولاً',
        en: 'Patient Comfort First',
      },
      description: {
        ar: 'أجواء هادئة بعيدة عن التوتر الطبي التقليدي، مع اهتمام صادق بتخفيف القلق خلال الزيارة.',
        en: 'A soothing, hospitality-inspired environment free from harsh clinical stress.',
      },
    },
    {
      number: '02',
      title: {
        ar: 'شفافية ووضوح تام',
        en: 'Clear Communication',
      },
      description: {
        ar: 'نشرح لك الحالة وخيارات العناية بوضوح قبل أي خطوة، لتكون شريكاً مطمئناً في القرار.',
        en: 'Every finding and option is explained clearly before any step begins.',
      },
    },
    {
      number: '03',
      title: {
        ar: 'تواصل سريع وتأكيد مرن',
        en: 'Responsive Coordination',
      },
      description: {
        ar: 'إمكانية إرسال طلب الموعد عبر واتساب أو الاتصال المباشر لتنسيق الوقت الأنسب لك.',
        en: 'Request your preferred date via WhatsApp or call directly to coordinate your visit.',
      },
    },
    {
      number: '04',
      title: {
        ar: 'موقع مركزي في شارع حدة',
        en: 'Central Hadda Street Location',
      },
      description: {
        ar: 'في جولة فلسطين مقابل المستشفى اليمني الألماني، الدور الثالث — عنوان واضح وسهل الوصول.',
        en: 'At Palestine Roundabout opposite the Yemeni-German Hospital, 3rd floor — easy to find.',
      },
    },
  ] as WhyPillar[],
};

export const GALLERY_CONTENT = {
  eyebrow: {
    ar: 'معرض الصور',
    en: 'Clinic Gallery',
  },
  title: {
    ar: 'جولة داخل مساحات العيادة',
    en: 'Inside Our Clinical Spaces',
  },
  subtitle: {
    ar: 'صور توضيحية أولية تعكس الطابع الهادئ والأنيق لمساحات العيادة إلى حين إضافة الصور الفوتوغرافية الحصرية للعيادة.',
    en: 'Preview visuals reflecting the calm interior direction of the clinic, ready to be updated with your own clinic photography.',
  },
  filters: [
    { id: 'all', label: { ar: 'الكل', en: 'All Spaces' } },
    { id: 'reception', label: { ar: 'الاستقبال', en: 'Reception' } },
    { id: 'treatment', label: { ar: 'غرف العلاج', en: 'Treatment Rooms' } },
    { id: 'equipment', label: { ar: 'الأجهزة', en: 'Equipment' } },
    { id: 'clinic', label: { ar: 'العيادة', en: 'Clinic' } },
  ] as Array<{ id: 'all' | 'reception' | 'treatment' | 'equipment' | 'clinic'; label: BilingualText }>,
  items: [
    {
      id: 'gal-reception',
      category: 'reception',
      image: '/src/assets/images/gallery_reception_lounge_1795882796536.jpg',
      title: { ar: 'منطقة الاستقبال والانتظار', en: 'Reception & Patient Lounge' },
      caption: {
        ar: 'صالة استقبال هادئة بألوان دافئة تمنحك شعوراً بالراحة فور وصولك.',
        en: 'A serene reception lounge in warm neutrals for a relaxed arrival.',
      },
    },
    {
      id: 'gal-treatment',
      category: 'treatment',
      image: '/src/assets/images/hero_dental_suite_1795882793817.jpg',
      title: { ar: 'غرفة العلاج الرئيسية', en: 'Primary Treatment Suite' },
      caption: {
        ar: 'تصميم يجمع بين الإضاءة الطبيعية الهادئة والخصوصية الكاملة أثناء الجلسة.',
        en: 'Thoughtfully designed treatment suite balancing natural light and patient privacy.',
      },
    },
    {
      id: 'gal-equipment',
      category: 'equipment',
      image: '/src/assets/images/service_oral_surgery_1795882796294.jpg',
      title: { ar: 'التجهيزات والوحدة العلاجية', en: 'Operatory & Clinical Equipment' },
      caption: {
        ar: 'بيئة مجهزة بعناية تلتزم بمعايير التعقيم والنظافة الطبية الدقيقة.',
        en: 'Clean, modern clinical equipment arranged under strict hygiene protocols.',
      },
    },
    {
      id: 'gal-consultation',
      category: 'clinic',
      image: '/src/assets/images/service_general_care_1795882794012.jpg',
      title: { ar: 'مساحة الاستشارة الطبية', en: 'Consultation & Care Space' },
      caption: {
        ar: 'حوار هادئ ومباشر لمناقشة خطة العناية والرد على استفسارات المريض.',
        en: 'A welcoming consultation setting for unhurried care discussions.',
      },
    },
    {
      id: 'gal-restorative',
      category: 'equipment',
      image: '/src/assets/images/service_restorative_craft_1795882794334.jpg',
      title: { ar: 'أدوات الدقة والترميم', en: 'Restorative Precision Tools' },
      caption: {
        ar: 'عناية فائقة بالتفاصيل والأدوات الدقيقة لنتائج طبيعية ومتناسقة.',
        en: 'Attention to clinical detail for natural-looking restorative outcomes.',
      },
    },
    {
      id: 'gal-implants',
      category: 'treatment',
      image: '/src/assets/images/service_implant_precision_1795882795996.jpg',
      title: { ar: 'نماذج وتخطيط الزراعة', en: 'Implant Planning & Care' },
      caption: {
        ar: 'استخدام نماذج توضيحية تساعد المريض على فهم خطوات العلاج بسهولة.',
        en: 'Clear visual models to help patients understand every restorative step.',
      },
    },
  ] as GalleryItem[],
};

export const REVIEWS_CONTENT = {
  eyebrow: {
    ar: 'آراء المرضى',
    en: 'Patient Rating',
  },
  title: {
    ar: 'ثقة مرضانا على Google',
    en: 'Patient Trust on Google',
  },
  ratingSummary: {
    ar: '5.0 من 5، بناءً على 3 مراجعات',
    en: '5.0 out of 5, based on 3 Google reviews',
  },
  verifiedNote: {
    ar: 'تقييم حقيقي مسجل على خرائط Google لعيادة الدكتور محمود رياض — نحرص على عرض البيانات الموثقة فقط دون أي إضافات غير مؤكدة.',
    en: 'Verified rating displayed from Google Maps for Dr. Mahmoud Riyadh Dental Clinic — only confirmed public data is shown.',
  },
  googleCta: {
    ar: 'عرض الموقع والتقييم على Google Maps',
    en: 'View Location & Rating on Google Maps',
  },
};

export const FAQ_CONTENT = {
  eyebrow: {
    ar: 'الأسئلة الشائعة',
    en: 'Frequently Asked Questions',
  },
  title: {
    ar: 'إجابات واضحة قبل زيارتك',
    en: 'Clear Answers Before Your Visit',
  },
  items: [
    {
      id: 'faq-booking',
      question: {
        ar: 'كيف يتم تأكيد حجز الموعد بعد إرسال النموذج؟',
        en: 'How is my appointment confirmed after submitting the form?',
      },
      answer: {
        ar: 'عند تعبئة النموذج وإرسال الرسالة عبر واتساب، يصل طلبكم مباشرة إلى فريق العيادة. لا يُعد الموعد مؤكداً إلا بعد تواصل العيادة معكم وتأكيد اليوم والوقت المناسبين.',
        en: 'Once you send your request via WhatsApp, our clinic team receives your details directly. Your appointment is only confirmed after the clinic reaches out to finalize the date and time with you.',
      },
    },
    {
      id: 'faq-location',
      question: {
        ar: 'أين تقع عيادة الدكتور محمود رياض بالتحديد؟',
        en: 'Where exactly is Dr. Mahmoud Riyadh Dental Clinic located?',
      },
      answer: {
        ar: 'تقع العيادة في صنعاء، شارع حدة، جولة فلسطين، مقابل المستشفى اليمني الألماني، في الدور الثالث. يمكنك استخدام زر "الحصول على الاتجاهات" للوصول مباشرة عبر خرائط Google.',
        en: 'The clinic is located in Sana\'a on Hadda Street, Palestine Roundabout, opposite the Yemeni-German Hospital, on the 3rd floor. Use the "Get Directions" button to navigate directly via Google Maps.',
      },
    },
    {
      id: 'faq-hours',
      question: {
        ar: 'ما هي ساعات العمل الرسمية في العيادة؟',
        en: 'What are the clinic\'s official working hours?',
      },
      answer: {
        ar: 'تُحدَّث ساعات العمل التفصيلية فور اعتمادها النهائي من العيادة. حالياً، يمكنك الاتصال مباشرة على الرقم 444 545 784 967+ أو مراسلتنا عبر واتساب للتنسيق ومعرفة الأوقات المتاحة.',
        en: 'Detailed working hours will be listed once formally confirmed by the clinic. In the meantime, please call +967 784 545 444 or message us on WhatsApp to confirm available times.',
      },
    },
    {
      id: 'faq-services',
      question: {
        ar: 'هل يمكنني الاستفسار عن الخدمة الأنسب لحالتي قبل الحضور؟',
        en: 'Can I inquire about the right treatment before coming in?',
      },
      answer: {
        ar: 'نعم بالتأكيد. يمكنك اختيار الخدمة الأقرب لطلبك أو كتابة ملاحظاتك في نموذج الحجز، وسيتم تأكيد الخطة العلاجية المناسبة بعد الفحص المباشر في العيادة.',
        en: 'Yes, of course. You can choose the closest service or describe your question in the booking notes, and the appropriate care plan will be confirmed following your in-clinic exam.',
      },
    },
  ] as FaqItem[],
};

export const BOOKING_CONTENT = {
  eyebrow: {
    ar: 'حجز موعد',
    en: 'Book Appointment',
  },
  title: {
    ar: 'احجز موعدك بسهولة عبر واتساب',
    en: 'Request Your Appointment via WhatsApp',
  },
  subtitle: {
    ar: 'أدخل بياناتك واختر التاريخ المناسب، وسنجهّز لك رسالة عربية جاهزة لإرسالها مباشرة إلى واتساب العيادة.',
    en: 'Enter your details and preferred date to prepare a direct Arabic WhatsApp request to the clinic.',
  },
  pendingNotice: {
    ar: 'تنبيه مهم: إرسال الطلب لا يعني تأكيد الموعد تلقائياً — يتم اعتماد الموعد النهائي بعد تواصل العيادة وتأكيد الموعد معكم.',
    en: 'Important: Sending a request does not automatically confirm an appointment — final confirmation is provided directly by the clinic.',
  },
  fields: {
    name: {
      label: { ar: 'الاسم الكامل', en: 'Full Name' },
      placeholder: { ar: 'مثال: محمد عبدالله', en: 'e.g. Mohammed Abdullah' },
    },
    phone: {
      label: { ar: 'رقم الهاتف', en: 'Phone Number' },
      placeholder: { ar: 'مثال: 771 234 567', en: 'e.g. +967 771 234 567' },
    },
    service: {
      label: { ar: 'الخدمة المطلوبة', en: 'Requested Service' },
      placeholder: { ar: 'اختر الخدمة المطلوبة', en: 'Select a service' },
    },
    date: {
      label: { ar: 'التاريخ المناسب', en: 'Preferred Date' },
    },
    notes: {
      label: { ar: 'رسالة إضافية (اختياري)', en: 'Additional Message (Optional)' },
      placeholder: {
        ar: 'اذكر الوقت المفضل أو أي تفاصيل تود مشاركتها مع العيادة...',
        en: 'Share your preferred time of day or any helpful notes...',
      },
    },
  },
  extraServiceOption: {
    id: 'general-consultation',
    ar: 'استشارة وفحص مبدئي (غير محدد)',
    en: 'Initial Consultation & Checkup',
  },
  submitButton: {
    ar: 'إرسال طلب الموعد عبر واتساب',
    en: 'Send Request via WhatsApp',
  },
  directCallPrefix: {
    ar: 'أو اتصل مباشرة بالعيادة:',
    en: 'Or call the clinic directly:',
  },
  readyState: {
    title: {
      ar: 'تم تجهيز طلب الموعد بنجاح',
      en: 'Your Appointment Request Is Ready',
    },
    subtitle: {
      ar: 'الحالة: بانتظار تأكيد العيادة. اضغط على الزر أدناه لفتح محادثة واتساب وإرسال البيانات الجاهزة.',
      en: 'Status: Pending clinic confirmation. Tap below to open WhatsApp and send your prepared Arabic message.',
    },
    openWhatsappBtn: {
      ar: 'فتح واتساب وإرسال الطلب الآن',
      en: 'Open WhatsApp & Send Request',
    },
    editBtn: {
      ar: 'تعديل البيانات',
      en: 'Edit Details',
    },
    previewLabel: {
      ar: 'معاينة الرسالة الجاهزة:',
      en: 'Prepared Message Preview:',
    },
  },
};

export const CONTACT_CONTENT = {
  eyebrow: {
    ar: 'تواصل معنا والموقع',
    en: 'Location & Contact',
  },
  title: {
    ar: 'زورونا في قلب شارع حدة، صنعاء',
    en: 'Visit Us on Hadda Street, Sana\'a',
  },
  addressLabel: {
    ar: 'العنوان الكامل',
    en: 'Full Address',
  },
  phoneLabel: {
    ar: 'الهاتف والاتصال المباشر',
    en: 'Direct Phone',
  },
  hoursLabel: {
    ar: 'ساعات العمل',
    en: 'Working Hours',
  },
  hoursNote: {
    ar: 'تُعرض ساعات العمل الرسمية فور تأكيدها من إدارة العيادة. للتنسيق الفوري ومعرفة المواعيد المتاحة، يرجى التواصل عبر الهاتف أو واتساب.',
    en: 'Official clinic hours will be published upon final confirmation. Please call or message via WhatsApp to coordinate available appointment slots.',
  },
  directionsBtn: {
    ar: 'الحصول على الاتجاهات',
    en: 'Get Directions',
  },
  whatsappBtn: {
    ar: 'تواصل عبر واتساب',
    en: 'Message on WhatsApp',
  },
  callBtn: {
    ar: 'اتصل الآن',
    en: 'Call Now',
  },
};

export function pickText(text: BilingualText, lang: Language): string {
  return text[lang];
}
