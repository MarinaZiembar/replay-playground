import Dialog from '../Dialog/Dialog';
import { GUIDES } from '../../i18n/translations';
import { useLanguage } from '../../i18n/LanguageContext';
import styles from './GuidesDialog.module.css';

export default function GuidesDialog({ open, onClose }) {
  const { t, lang } = useLanguage();

  return (
    <Dialog open={open} onClose={onClose} title={t.guides.title} subtitle={t.guides.subtitle}>
      <ul className={styles.list}>
        {GUIDES.map((guide) => {
          const name = t.guides.items[guide.id];
          const badge = (
            <span className={`${styles.badge} ${styles[guide.color]}`} aria-hidden="true">
              {guide.glyph}
            </span>
          );

          return (
            <li key={guide.id}>
              {guide.link ? (
                <a className={styles.item} href={guide.link} target="_blank" rel="noopener noreferrer">
                  {badge}
                  <span className={styles.name}>{name}</span>
                  <span className={styles.arrow} aria-hidden="true">
                    ↗
                  </span>
                  <span className="visually-hidden">
                    {lang === 'en' ? '(Spanish) ' : ''}
                    {t.a11y.newTab}
                  </span>
                </a>
              ) : (
                <div className={`${styles.item} ${styles.disabled}`}>
                  {badge}
                  <span className={styles.name}>{name}</span>
                  <span className={styles.soon}>{t.guides.soon}</span>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </Dialog>
  );
}
