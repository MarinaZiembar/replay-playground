import Dialog from '../Dialog/Dialog';
import { GUIDES } from '../../i18n/translations';
import { useLanguage } from '../../i18n/LanguageContext';
import styles from './GuidesDialog.module.css';

export default function GuidesDialog({ open, onClose }) {
  const { t } = useLanguage();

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
              {guide.file ? (
                <a className={styles.item} href={guide.file} download>
                  {badge}
                  <span className={styles.name}>
                    {name}
                    <span className={styles.fileInfo}>{t.guides.fileInfo(guide.size)}</span>
                  </span>
                  <span className={styles.download}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                      <path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" />
                    </svg>
                    <span className={styles.downloadLabel}>{t.guides.download}</span>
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
