import styles from './Waves.module.css';

/**
 * Cintas onduladas decorativas, como en el branding de referencia.
 * El trazo es periódico (cada 600 unidades) para poder desplazarlo en loop.
 */
function ribbon(y, amp) {
  let d = `M-600 ${y}`;
  for (let x = -600; x < 2400; x += 600) {
    d += ` C${x + 100} ${y - amp} ${x + 200} ${y - amp} ${x + 300} ${y}`;
    d += ` C${x + 400} ${y + amp} ${x + 500} ${y + amp} ${x + 600} ${y}`;
  }
  return d;
}

export default function Waves({ tone = 'lavender', className = '' }) {
  return (
    <svg
      className={`${styles.waves} ${styles[tone]} ${className}`}
      viewBox="0 0 1200 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <g className={styles.drift}>
        <path d={ribbon(70, 90)} />
      </g>
      <g className={`${styles.drift} ${styles.slow}`}>
        <path d={ribbon(250, 110)} />
      </g>
    </svg>
  );
}
