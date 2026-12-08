import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { translations } from './translations';
import { readStorage, writeStorage } from '../lib/storage';

const LanguageContext = createContext(null);

function detectLanguage() {
  const saved = readStorage('replay:lang', null);
  if (saved && translations[saved]) return saved;
  const browser = (navigator.language || 'es').slice(0, 2);
  return browser === 'en' ? 'en' : 'es';
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(detectLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = translations[lang].meta.title;
    writeStorage('replay:lang', lang);
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, t: translations[lang] }), [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage debe usarse dentro de <LanguageProvider>');
  return ctx;
}
