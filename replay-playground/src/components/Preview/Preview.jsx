import { useLanguage } from '../../i18n/LanguageContext';
import styles from './Preview.module.css';

export default function Preview({ srcDoc, updating, style }) {
  const { t } = useLanguage();

  return (
    <section className={styles.panel} style={style} aria-labelledby="preview-label">
      <div className={styles.bar}>
        <span className={styles.dots} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <h2 id="preview-label" className={styles.chip}>
          {t.editor.preview}
        </h2>
        <span className={`${styles.live} ${updating ? styles.updating : ''}`} aria-hidden="true">
          <svg viewBox="0 0 120 110">
            <g>
              {[-90, -18, 54, 126, 198].map((deg) => {
                const r = (deg * Math.PI) / 180;
                return <line key={deg} x1="60" y1="55" x2={60 + 36 * Math.cos(r)} y2={55 + 36 * Math.sin(r)} />;
              })}
            </g>
          </svg>
        </span>
      </div>
      <div className={styles.frameWrap}>
        {/* sandbox vacío: el HTML del usuario no puede ejecutar scripts ni salir del iframe */}
        <iframe className={styles.frame} title={t.editor.previewTitle} srcDoc={srcDoc} sandbox="" />
      </div>
    </section>
  );
}
