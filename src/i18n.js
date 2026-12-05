import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        about: "About me",
        projects: "My projects",
        thoughts: "My thoughts",
        contact: "Contact",
      },
    },
    jp: {
      translation: {
        about: "自己紹介",
        projects: "私のプロジェクト",
        thoughts: "私の考え",
        contact: "お問い合わせ",
      },
    },
  },
  lng: "en",
  fallbackLng: "en",
});

export default i18n;