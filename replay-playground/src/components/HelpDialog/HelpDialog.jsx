import Dialog from '../Dialog/Dialog';
import { useLanguage } from '../../i18n/LanguageContext';
import styles from './HelpDialog.module.css';

export default function HelpDialog({ open, onClose }) {
  const { t } = useLanguage();

  return (
    <Dialog open={open} onClose={onClose} title={t.help.title} tone="magenta">
      <div className={styles.list}>
        {t.help.items.map((item, i) => (
          <details key={item.q} className={styles.item} open={i === 0}>
            <summary className={styles.question}>
              <span className={styles.marker} aria-hidden="true">
                *
              </span>
              {item.q}
            </summary>
            <p className={styles.answer}>{item.a}</p>
          </details>
        ))}
      </div>
    </Dialog>
  );
}
