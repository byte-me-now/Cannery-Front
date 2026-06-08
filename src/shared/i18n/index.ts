import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./locales/en.json";
import ru from "./locales/ru.json";
import uk from "./locales/uk.json";

const getInitialLanguage = () => {
  const saved = localStorage.getItem("cfb-locale");

  if (saved == "uk" || saved == "ru" || saved == "en") {
    return saved;
  }

  const browserLang = navigator.language.slice(0, 2);
  if (["uk", "ru", "en"].includes(browserLang)) {
    return browserLang;
  }

  return "uk";
};

i18n.use(initReactI18next).init({
  resources: {
    uk: { translation: uk },
    en: { translation: en },
    ru: { translation: ru },
  },
  lng: getInitialLanguage(),
  fallbackLng: "uk",
});

export default i18n;
