import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from '../locales/en.json';
import az from '../locales/az.json';
import ru from '../locales/ru.json';

export const defaultNamespace = 'default';

export const resources = {
  'az-AZ': {
    [defaultNamespace]: az,
  },
  'en-US': {
    [defaultNamespace]: en,
  },
  'ru-RU': {
    [defaultNamespace]: ru,
  },
};

i18n.use(initReactI18next).init({
  defaultNS: defaultNamespace,
  ns: [defaultNamespace],
  resources,
  lng: 'az-AZ',
  fallbackLng: 'az-AZ',
  interpolation: {
    escapeValue: false,
  },
});


if (typeof window !== 'undefined') {
  const savedLanguage = localStorage.getItem('lng');
  if (savedLanguage) {
    i18n.changeLanguage(savedLanguage);
  }
}

export const onLanguageChange = (lng: string) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('lng', lng);
    i18n.changeLanguage(lng);
  }
};

export { i18n };
