import { I18n } from 'i18n-js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Localization from 'expo-localization';

import en from './en.json';
import hi from './hi.json';

const i18n = new I18n({
  en,
  hi,
});

i18n.defaultLocale = 'en';
i18n.locale = 'en';
i18n.enableFallback = true;

// Helper to init language from storage
export const initAppLanguage = async () => {
  try {
    const savedLanguage = await AsyncStorage.getItem('appLanguage');
    if (savedLanguage) {
      i18n.locale = savedLanguage;
    } else {
      const deviceLang = Localization.locale ? Localization.locale.split('-')[0] : 'en';
      i18n.locale = ['hi', 'en'].includes(deviceLang) ? deviceLang : 'en';
    }
  } catch (error) {
    console.error("Language initialization failed", error);
  }
};

export const changeLanguage = async (locale) => {
  i18n.locale = locale;
  try {
    await AsyncStorage.setItem('appLanguage', locale);
  } catch (error) {
    console.error("Language switch failed", error);
  }
};

export default i18n;
