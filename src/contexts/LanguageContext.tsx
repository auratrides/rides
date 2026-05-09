import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'ur' | 'ar' | 'fr' | 'bn';
type Direction = 'ltr' | 'rtl';

interface LanguageContextType {
  language: Language;
  direction: Direction;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    tagline: "Safe Rides & Deliveries — For Women, By Women. Everywhere.(Coming Soon)",
    getTheApp: "Get the App",
    becomeCaptain: "Become a Captain",
    downloadApp: "Download App",
    home: "Home",
    markets: "Global Markets",
    services: "Services",
    safety: "Safety",
    drive: "Drive with Us",
    about: "About Us",
    contact: "Contact",
    heroTitle: "Safe Rides & Deliveries For Women, By Women (Coming Soon)",
    heroSubtitle: "The world's first women-only ride-hailing and delivery platform. Born in Pakistan. Built for the world.",
    howItWorks: "How It Works",
    whyAuratRides: "Why AuratRides",
    femaleDrivers: "100% Female Drivers",
    countries: "5+ Countries",
    sos: "24/7 SOS",
    gps: "Live GPS"
  },
  ur: {
    tagline: "محفوظ سفر اور ڈیلیوری — عورتوں کے لیے، عورتوں کی طرف سے۔ ہر جگہ۔",
    getTheApp: "ایپ ڈاؤن لوڈ کریں",
    becomeCaptain: "کپتان بنیں",
    downloadApp: "ایپ ڈاؤن لوڈ کریں",
    home: "ہوم",
    markets: "گلوبل مارکیٹس",
    services: "خدمات",
    safety: "حفاظت",
    drive: "ہمارے ساتھ گاڑی چلائیں",
    about: "ہمارے بارے میں",
    contact: "رابطہ کریں",
    heroTitle: "عورتوں کے لیے محفوظ سفر اور ڈیلیوری",
    heroSubtitle: "دنیا کی پہلی خواتین صرف رائیڈ-ہیلنگ اور ڈیلیوری پلیٹ فارم۔ پاکستان میں پیدا ہوئی۔ دنیا کے لیے بنائی گئی۔",
    howItWorks: "یہ کیسے کام کرتا ہے",
    whyAuratRides: "اوراٹ رائیڈز کیوں",
    femaleDrivers: "100% خواتین ڈرائیورز",
    countries: "5+ ممالک",
    sos: "24/7 ایمرجنسی",
    gps: "لائیو GPS"
  },
  ar: {
    tagline: "رحلات آمنة وتوصيلات — للنساء، من قبل النساء. في كل مكان.",
    getTheApp: "حمّل التطبيق",
    becomeCaptain: "كن قائدة",
    downloadApp: "تحميل التطبيق",
    home: "الرئيسية",
    markets: "الأسواق العالمية",
    services: "الخدمات",
    safety: "السلامة",
    drive: "قيادة معنا",
    about: "من نحن",
    contact: "اتصل بنا",
    heroTitle: "رحلات آمنة للنساء، من قبل النساء",
    heroSubtitle: "أول منصة لاستدعاء السيارات والتوصيل للنساء فقط في العالم. ولدت في باكستان. بُنيت للعالم.",
    howItWorks: "كيف يعمل",
    whyAuratRides: "لماذا أورات رايدز",
    femaleDrivers: "100% سائقات إناث",
    countries: "5+ دول",
    sos: "طوارئ 24/7",
    gps: "متابعة مباشرة"
  },
  fr: {
    tagline: "Trajets sécurisés — Pour les femmes, par les femmes. Partout.",
    getTheApp: "Télécharger l'App",
    becomeCaptain: "Devenir Capitaine",
    downloadApp: "Télécharger l'App",
    home: "Accueil",
    markets: "Marchés Mondiaux",
    services: "Services",
    safety: "Sécurité",
    drive: "Conduire avec nous",
    about: "À propos",
    contact: "Contact",
    heroTitle: "Trajets sécurisés pour les femmes, par les femmes",
    heroSubtitle: "La première plateforme de VTC et de livraison réservée aux femmes. Née au Pakistan. Construite pour le monde.",
    howItWorks: "Comment ça marche",
    whyAuratRides: "Pourquoi AuratRides",
    femaleDrivers: "100% Chauffeuses",
    countries: "5+ Pays",
    sos: "Urgence 24/7",
    gps: "GPS en direct"
  },
  bn: {
    tagline: "নিরাপদ ভ্রমণ ও ডেলিভারি — নারীদের জন্য, নারীদের দ্বারা। সর্বত্র।",
    getTheApp: "অ্যাপ ডাউনলোড করুন",
    becomeCaptain: "ক্যাপ্টেন হন",
    downloadApp: "অ্যাপ ডাউনলোড করুন",
    home: "হোম",
    markets: "গ্লোবাল মার্কেট",
    services: "সেবাসমূহ",
    safety: "নিরাপত্তা",
    drive: "আমাদের সাথে চালান",
    about: "আমাদের সম্পর্কে",
    contact: "যোগাযোগ",
    heroTitle: "নারীদের জন্য নিরাপদ ভ্রমণ",
    heroSubtitle: "বিশ্বের প্রথম নারী-শুধুমাত্র রাইড-হেইলিং এবং ডেলিভারি প্ল্যাটফর্ম। পাকিস্তানে জন্ম। বিশ্বের জন্য নির্মিত॔",
    howItWorks: "কিভাবে কাজ করে",
    whyAuratRides: "কেন অরাতরাইডস",
    femaleDrivers: "100% মহিলা ড্রাইভার",
    countries: "5+ দেশ",
    sos: "24/7 জরুরি",
    gps: "লাইভ GPS"
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');

  const direction: Direction = (language === 'ur' || language === 'ar') ? 'rtl' : 'ltr';

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[Language]] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, direction, setLanguage, t }}>
      <div dir={direction}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
