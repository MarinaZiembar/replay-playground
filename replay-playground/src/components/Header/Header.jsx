import Mascot from '../Mascot/Mascot';
import { useLanguage } from '../../i18n/LanguageContext';
import styles from './Header.module.css';

const LANGS = [
  { code: 'es', short: 'ES', name: 'Español' },
  { code: 'en', short: 'EN', name: 'English' },
];

export default function Header({ onOpenGuides, onOpenHelp, motionPaused, onToggleMotion }) {
  const { t, lang, setLang } = useLanguage();

  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        <Mascot mood="happy" legs="dangle" size={52} className={styles.logoMascot} />
        <div>
          <h1 className={styles.logo}>
            <span className={styles.re}>re</span>
            <span className={styles.play}>play</span>
          </h1>
          <p className={styles.tagline}>{t.header.tagline}</p>
        </div>
      </div>

      <nav className={styles.nav} aria-label={t.a11y.mainNav}>
        <button type="button" className={styles.pill} onClick={onOpenGuides} aria-haspopup="dialog">
          <span className={`${styles.dot} ${styles.dotOrange}`} aria-hidden="true" />
          {t.header.guides}
        </button>
        <button type="button" className={styles.pill} onClick={onOpenHelp} aria-haspopup="dialog">
          <span className={`${styles.dot} ${styles.dotPink}`} aria-hidden="true" />
          {t.header.help}
        </button>

        <button
          type="button"
          className={styles.iconButton}
          onClick={onToggleMotion}
          aria-pressed={motionPaused}
          title={t.a11y.motionOn}
        >
          <span className="visually-hidden">{t.a11y.motionOn}</span>
          {motionPaused ? (
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M8 5.5v13l10.5-6.5z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <rect x="6.5" y="5.5" width="4" height="13" rx="1.5" />
              <rect x="13.5" y="5.5" width="4" height="13" rx="1.5" />
            </svg>
          )}
        </button>

        <div className={styles.langSwitch} role="group" aria-label={t.a11y.languageGroup}>
          {LANGS.map((l) => (
            <button
              key={l.code}
              type="button"
              lang={l.code}
              className={styles.langOption}
              aria-pressed={lang === l.code}
              onClick={() => setLang(l.code)}
            >
              <span aria-hidden="true">{l.short}</span>
              <span className="visually-hidden">{l.name}</span>
            </button>
          ))}
        </div>
      </nav>
    </header>
  );
}
