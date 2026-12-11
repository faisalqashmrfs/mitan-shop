import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import translationEN from './locales/en/translation.json';
import translationAR from './locales/ar/translation.json';

const resources = {
  en: { translation: translationEN },
  ar: { translation: translationAR }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    detection: {
      order: ['path', 'navigator', 'localStorage'],
      lookupFromPathIndex: 0
    },
    interpolation: {
      escapeValue: false
    }
  });

// 1. تصحيح فوري عند بدء التشغيل لأول مرة:
// نقرأ اللغة التي استقرت عليها المكتبة فوراً ونطبق الاتجاه بناءً عليها
const currentResolvedLang = i18n.language || 'en';
document.documentElement.dir = currentResolvedLang.startsWith('ar') ? 'rtl' : 'ltr';
document.documentElement.lang = currentResolvedLang;

// 2. الاستماع لأي تغييرات تحدث لاحقاً عندما يضغط المستخدم على زر التبديل:
i18n.on('languageChanged', (lng) => {
  document.documentElement.dir = lng.startsWith('ar') ? 'rtl' : 'ltr';
  document.documentElement.lang = lng;
});

export default i18n;