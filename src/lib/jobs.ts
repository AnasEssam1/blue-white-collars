export type Job = {
  id: string;
  name: string;
  category: "production" | "transport" | "logistics" | "sales_service" | "security_cleaning" | "technical" | "construction";
  specialties: string[];
};

export const JOBS: Job[] = [
  // الإنتاج
  { id: "packing", name: "عامل تعبئة وإنتاج وتغليف", category: "production", specialties: ["تعبئة يدوية", "تشغيل خط إنتاج", "تغليف وتعليب"] },
  { id: "tailor", name: "خياط وصنايعي تفصيل", category: "production", specialties: ["ماكينة خياطة", "تفصيل ملابس", "تشطيب وكي"] },

  // اللوجستيات والنقل
  { id: "warehouse", name: "عامل مخازن", category: "logistics", specialties: ["استلام وتخزين", "جرد", "تنظيم رفوف"] },
  { id: "forklift", name: "مشغل كلارك (رافعة شوكية)", category: "logistics", specialties: ["كلارك كهربائي", "كلارك ديزل"] },
  { id: "loader", name: "عامل تحميل وتنزيل", category: "logistics", specialties: ["تحميل شاحنات", "تنزيل وترتيب"] },
  { id: "delivery_rider", name: "طيار دليفري", category: "transport", specialties: ["موتوسيكل", "عربية صغيرة"] },
  { id: "pro_driver", name: "سائق رخصة مهنية", category: "transport", specialties: ["نقل ثقيل", "نقل خفيف"] },
  { id: "distributor", name: "مندوب توزيع وتحصيل", category: "transport", specialties: ["توزيع بضاعة", "تحصيل نقدي"] },

  // المبيعات والضيافة
  { id: "cashier", name: "كاشير", category: "sales_service", specialties: ["كاشير مطعم", "كاشير محل وسوبر ماركت"] },
  { id: "sales", name: "بائع ومساعد مبيعات", category: "sales_service", specialties: ["بائع محل", "مساعد مبيعات ميداني"] },
  { id: "chef", name: "شيف ومساعد مطبخ", category: "sales_service", specialties: ["شيف", "مساعد مطبخ وتحضير"] },
  { id: "waiter", name: "ويتر", category: "sales_service", specialties: ["مطعم", "كافيه", "فنادق"] },
  { id: "barista", name: "باريستا", category: "sales_service", specialties: ["قهوة مختصة", "مشروبات باردة"] },
  { id: "buffet", name: "عامل بوفيه وخدمات معاونة", category: "sales_service", specialties: ["بوفيه", "خدمات معاونة في مدارس ومكاتب"] },

  // الأمن والنظافة
  { id: "security", name: "فرد أمن وحراسة", category: "security_cleaning", specialties: ["حراسة منشآت", "أمن مدخل وتفتيش"] },
  { id: "cleaner", name: "عامل نظافة", category: "security_cleaning", specialties: ["نظافة مباني", "نظافة مصانع ومستشفيات"] },
  { id: "gardener", name: "جنايني", category: "security_cleaning", specialties: ["تنسيق حدائق", "ري وتقليم الأشجار"] },

  // الصيانة والفنيين
  { id: "maintenance", name: "فني صيانة", category: "technical", specialties: ["كهرباء صناعية", "ميكانيكا صناعية"] },
  { id: "electrician", name: "كهربائي", category: "technical", specialties: ["تمديدات مباني", "تركيبات صناعية"] },
  { id: "plumber", name: "سباك", category: "technical", specialties: ["تمديدات مياه", "صرف صحي"] },
  { id: "hvac", name: "فني تكييف وتبريد", category: "technical", specialties: ["تركيب تكييف", "صيانة تبريد"] },

  // الإنشاءات
  { id: "builder", name: "عامل بناء", category: "construction", specialties: ["مباني", "محارة وبياض", "بلاط"] },
  { id: "formwork", name: "نجار مسلح (شدات)", category: "construction", specialties: ["شدات خشب", "تركيب أبواب خشب"] },
  { id: "blacksmith", name: "حداد", category: "construction", specialties: ["حداد مسلح", "أبواب وشبابيك حديد"] },
  { id: "painter", name: "نقاش", category: "construction", specialties: ["دهانات", "تشطيبات وديكور"] },
];