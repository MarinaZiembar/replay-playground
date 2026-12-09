import Mascot from '../Mascot/Mascot';
import FloatingAsterisks from '../FloatingAsterisks/FloatingAsterisks';
import { SOCIAL } from '../../i18n/translations';
import { useLanguage } from '../../i18n/LanguageContext';
import styles from './Footer.module.css';

const PARADE = [
  { mood: 'happy', legs: 'dangle' },
  { mood: 'meh', legs: 'stand' },
  { mood: 'curious', legs: 'walk' },
  { mood: 'wink', legs: 'stand' },
  { mood: 'sleepy', legs: 'sit' },
];

const ICONS = {
  github: (
    <path d="M12 2.5a9.5 9.5 0 0 0-3 18.52c.47.09.65-.2.65-.46v-1.6c-2.64.57-3.2-1.27-3.2-1.27-.43-1.1-1.06-1.39-1.06-1.39-.86-.59.07-.58.07-.58.95.07 1.45.98 1.45.98.85 1.45 2.22 1.03 2.76.79.09-.61.33-1.03.6-1.27-2.1-.24-4.32-1.05-4.32-4.69 0-1.04.37-1.88.98-2.55-.1-.24-.42-1.2.1-2.5 0 0 .8-.26 2.6.97a9 9 0 0 1 4.74 0c1.8-1.23 2.6-.97 2.6-.97.52 1.3.2 2.26.1 2.5.6.67.97 1.51.97 2.55 0 3.65-2.22 4.45-4.34 4.68.34.3.65.88.65 1.77v2.63c0 .26.17.56.66.46A9.5 9.5 0 0 0 12 2.5Z" />
  ),
  linkedin: (
    <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3.25a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 13.4c0-3.1-1.66-4.55-3.87-4.55a3.34 3.34 0 0 0-3.03 1.67V8.5h-3.38V20h3.38v-5.7c0-1.5.28-2.95 2.14-2.95 1.83 0 1.85 1.72 1.85 3.05V20H21v-6.6h-.56Z" />
  ),
};

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.parade} aria-hidden="true">
        <FloatingAsterisks layout="footer" tone="yellow" />
        {PARADE.map((m, i) => (
          <div key={m.mood} className={styles.friend} style={{ '--i': i }}>
            <Mascot mood={m.mood} legs={m.legs} size={84} look={{ x: i % 2 ? -0.6 : 0.6, y: 0 }} />
          </div>
        ))}
      </div>

      <div className={styles.bottom}>
        <p className={styles.credits}>
          <span className={styles.brand}>
            re<b>play</b>
          </span>{' '}
          © 2022–{year}. {t.footer.rights} {t.footer.madeBy}{' '}
          <a href="https://marina-ziembar.vercel.app" target="_blank" rel="noopener noreferrer">
            Mar!na
            <span className="visually-hidden"> {t.a11y.newTab}</span>
          </a>
          .
        </p>
        <ul className={styles.social} aria-label={t.footer.social}>
          {SOCIAL.map((s) => (
            <li key={s.id}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className={styles.sticker}>
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  {ICONS[s.id]}
                </svg>
                <span className="visually-hidden">
                  {s.label} {t.a11y.newTab}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
