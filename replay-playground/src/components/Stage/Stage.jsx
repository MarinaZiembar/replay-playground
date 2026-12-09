import { useState } from 'react';
import Mascot from '../Mascot/Mascot';
import FloatingAsterisks from '../FloatingAsterisks/FloatingAsterisks';
import { useLanguage } from '../../i18n/LanguageContext';
import styles from './Stage.module.css';

/**
 * Franja principal: Aster con su globo de diálogo y las acciones del código.
 */
export default function Stage({ mascot, onPoke, onExample, onClear, onDownload, onUndo }) {
  const { t } = useLanguage();
  const [spinning, setSpinning] = useState(false);

  const poke = () => {
    setSpinning(true);
    onPoke();
    setTimeout(() => setSpinning(false), 800);
  };

  return (
    <section className={styles.stage} aria-labelledby="stage-title">
      <FloatingAsterisks layout="stage" tone="sky" />
      <h2 id="stage-title" className="visually-hidden">
        {t.mascot.name}
      </h2>

      <div className={styles.mascotArea}>
        <button type="button" className={styles.mascotButton} onClick={poke} tabIndex={-1} aria-hidden="true">
          <Mascot mood={mascot.mood} legs={mascot.legs} look={mascot.look} size={80} spinning={spinning} />
        </button>

        <div className={styles.bubble}>
          <p role="status" className={styles.message}>
            <span key={mascot.message} className={styles.pop}>
              <span className={styles.speaker}>{t.mascot.name}:</span> {mascot.message}
            </span>
          </p>
          {mascot.canUndo && (
            <button type="button" className={styles.undo} onClick={onUndo}>
              {t.toolbar.undo}
            </button>
          )}
        </div>
      </div>

      <div className={styles.actions} role="toolbar" aria-label={t.toolbar.label}>
        <button type="button" className={styles.action} onClick={onExample}>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" />
          </svg>
          {t.toolbar.example}
        </button>
        <button type="button" className={styles.action} onClick={onClear}>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M5 7h14M10 7V4.5h4V7M7 7l1 13h8l1-13" />
          </svg>
          {t.toolbar.clear}
        </button>
        <button type="button" className={`${styles.action} ${styles.primary}`} onClick={onDownload}>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" />
          </svg>
          {t.toolbar.download}
        </button>
      </div>
    </section>
  );
}
