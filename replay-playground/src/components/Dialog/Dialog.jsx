import { useEffect, useId, useRef } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import styles from './Dialog.module.css';

/**
 * Modal accesible sobre <dialog> nativo: atrapa el foco, cierra con Esc,
 * hace inerte el resto de la página y devuelve el foco al botón que lo abrió.
 */
export default function Dialog({ open, onClose, title, subtitle, tone = 'lavender', children }) {
  const ref = useRef(null);
  const returnFocusRef = useRef(null);
  const titleId = useId();
  const subtitleId = useId();
  const { t } = useLanguage();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      returnFocusRef.current = document.activeElement;
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleClose = () => {
    onClose();
    const target = returnFocusRef.current;
    if (target && typeof target.focus === 'function') {
      requestAnimationFrame(() => target.focus());
    }
  };

  // Click en el fondo (fuera de la tarjeta) cierra el modal.
  const handleClick = (event) => {
    if (event.target === ref.current) ref.current.close();
  };

  return (
    <dialog
      ref={ref}
      className={`${styles.dialog} ${styles[tone]}`}
      aria-labelledby={titleId}
      aria-describedby={subtitle ? subtitleId : undefined}
      onClose={handleClose}
      onClick={handleClick}
    >
      <div className={styles.card}>
        <header className={styles.header}>
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
          <button type="button" className={styles.close} onClick={() => ref.current.close()}>
            <span aria-hidden="true">×</span>
            <span className="visually-hidden">{t.a11y.close}</span>
          </button>
        </header>
        {subtitle && (
          <p id={subtitleId} className={styles.subtitle}>
            {subtitle}
          </p>
        )}
        <div className={styles.body}>{children}</div>
      </div>
    </dialog>
  );
}
