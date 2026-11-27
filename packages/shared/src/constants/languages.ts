export enum SupportedLanguage {
  ENGLISH = 'en',
  HINDI = 'hi',
  PUNJABI = 'pa',
  BENGALI = 'bn',
  TAMIL = 'ta',
  TELUGU = 'te',
  MARATHI = 'mr',
  GUJARATI = 'gu'
}

export interface LanguageInfo {
  code: SupportedLanguage;
  name: string;
  nativeName: string;
  script: string;
  direction: 'ltr' | 'rtl';
}

export const SUPPORTED_LANGUAGES: Record<SupportedLanguage, LanguageInfo> = {
  [SupportedLanguage.ENGLISH]: {
    code: SupportedLanguage.ENGLISH,
    name: 'English',
    nativeName: 'English',
    script: 'Latin',
    direction: 'ltr'
  },
  [SupportedLanguage.HINDI]: {
    code: SupportedLanguage.HINDI,
    name: 'Hindi',
    nativeName: 'हिन्दी',
    script: 'Devanagari',
    direction: 'ltr'
  },
  [SupportedLanguage.PUNJABI]: {
    code: SupportedLanguage.PUNJABI,
    name: 'Punjabi',
    nativeName: 'ਪੰਜਾਬੀ',
    script: 'Gurmukhi',
    direction: 'ltr'
  },
  [SupportedLanguage.BENGALI]: {
    code: SupportedLanguage.BENGALI,
    name: 'Bengali',
    nativeName: 'বাংলা',
    script: 'Bengali',
    direction: 'ltr'
  },
  [SupportedLanguage.TAMIL]: {
    code: SupportedLanguage.TAMIL,
    name: 'Tamil',
    nativeName: 'தமிழ்',
    script: 'Tamil',
    direction: 'ltr'
  },
  [SupportedLanguage.TELUGU]: {
    code: SupportedLanguage.TELUGU,
    name: 'Telugu',
    nativeName: 'తెలుగు',
    script: 'Telugu',
    direction: 'ltr'
  },
  [SupportedLanguage.MARATHI]: {
    code: SupportedLanguage.MARATHI,
    name: 'Marathi',
    nativeName: 'मराठी',
    script: 'Devanagari',
    direction: 'ltr'
  },
  [SupportedLanguage.GUJARATI]: {
    code: SupportedLanguage.GUJARATI,
    name: 'Gujarati',
    nativeName: 'ગુજરાતી',
    script: 'Gujarati',
    direction: 'ltr'
  }
};

export const LANGUAGE_LIST = Object.values(SUPPORTED_LANGUAGES);
