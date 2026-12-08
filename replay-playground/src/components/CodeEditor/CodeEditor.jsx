import { useId, useRef } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import styles from './CodeEditor.module.css';

const INDENT = '  ';

/**
 * Editor de texto simple y accesible.
 * - Tab inserta una sangría (como en cualquier editor de código).
 * - Esc y después Tab, o Shift + Tab, mueven el foco fuera del editor
 *   para que nadie quede atrapado usando el teclado (WCAG 2.1.2).
 */
export default function CodeEditor({ id, language, label, value, onChange, placeholder, tone, style }) {
  const { t } = useLanguage();
  const hintId = useId();
  const escapedRef = useRef(false);
  const gutterRef = useRef(null);

  const lineCount = value.split('\n').length;

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      escapedRef.current = true;
      return;
    }

    if (event.key !== 'Tab') {
      escapedRef.current = false;
      return;
    }

    if (event.shiftKey || escapedRef.current) {
      escapedRef.current = false;
      return; // comportamiento normal: salir del editor
    }

    event.preventDefault();
    const el = event.currentTarget;
    // execCommand conserva el historial de deshacer (Ctrl/Cmd + Z).
    const inserted = document.execCommand?.('insertText', false, INDENT);
    if (!inserted) {
      el.setRangeText(INDENT, el.selectionStart, el.selectionEnd, 'end');
      onChange(el.value);
    }
  };

  const syncScroll = (event) => {
    if (gutterRef.current) gutterRef.current.scrollTop = event.currentTarget.scrollTop;
  };

  return (
    <section className={`${styles.panel} ${styles[tone]}`} style={style} aria-labelledby={`${id}-label`}>
      <div className={styles.bar}>
        <label id={`${id}-label`} htmlFor={id} className={styles.chip}>
          {label}
        </label>
        <span className={styles.meta} aria-hidden="true">
          {t.editor.lines(lineCount)}
        </span>
      </div>

      <div className={styles.surface}>
        <div ref={gutterRef} className={styles.gutter} aria-hidden="true">
          {Array.from({ length: lineCount }, (_, i) => (
            <span key={i}>{i + 1}</span>
          ))}
        </div>
        <textarea
          id={id}
          className={styles.textarea}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          onScroll={syncScroll}
          placeholder={placeholder}
          aria-describedby={hintId}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          wrap="off"
          data-language={language}
        />
      </div>

      <p id={hintId} className={styles.hint}>
        {t.editor.hint}
      </p>
    </section>
  );
}
