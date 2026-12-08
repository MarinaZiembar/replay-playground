import styles from './Mascot.module.css';

/**
 * Aster: la mascota asterisco de Replay.
 * Cinco brazos redondeados (un asterisco tipográfico) con ojitos y patas.
 *
 * mood: happy | curious | surprised | sleepy | meh | wink
 * legs: stand | walk | dangle | sit
 */
const CX = 60;
const CY = 50;
const ARM = 35;
const ARM_ANGLES = [-90, -18, 54, 126, 198];

const arms = ARM_ANGLES.map((deg) => {
  const rad = (deg * Math.PI) / 180;
  return {
    x: +(CX + ARM * Math.cos(rad)).toFixed(2),
    y: +(CY + ARM * Math.sin(rad)).toFixed(2),
  };
});

const EYE_L = { x: 50, y: 48 };
const EYE_R = { x: 70, y: 48 };

function HappyEye({ x, y }) {
  return <path d={`M${x - 6} ${y + 2} Q${x} ${y - 6} ${x + 6} ${y + 2}`} className={styles.line} />;
}

function OpenEye({ x, y, r = 6.5, pupil = 3, look }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} className={styles.white} />
      <circle
        cx={x}
        cy={y}
        r={pupil}
        className={styles.pupil}
        style={{ transform: `translate(${look.x * (r - pupil - 0.8)}px, ${look.y * (r - pupil - 0.8)}px)` }}
      />
    </g>
  );
}

function Eyes({ mood, look }) {
  switch (mood) {
    case 'happy':
      return (
        <g>
          <HappyEye {...EYE_L} />
          <HappyEye {...EYE_R} />
        </g>
      );
    case 'sleepy':
      return (
        <g>
          <path d={`M44 47 Q50 53 56 47`} className={styles.line} />
          <path d={`M64 47 Q70 53 76 47`} className={styles.line} />
          <ellipse cx="60" cy="61" rx="2.2" ry="1.6" className={styles.mouth} />
        </g>
      );
    case 'surprised':
      return (
        <g className={styles.blink}>
          <OpenEye {...EYE_L} r={7.5} pupil={2.4} look={look} />
          <OpenEye {...EYE_R} r={7.5} pupil={2.4} look={look} />
          <ellipse cx="60" cy="62.5" rx="2.6" ry="3.6" className={styles.mouth} />
        </g>
      );
    case 'meh':
      return (
        <g className={styles.blink}>
          <OpenEye {...EYE_L} look={{ x: 0, y: 0.6 }} />
          <OpenEye {...EYE_R} look={{ x: 0, y: 0.6 }} />
          <rect x="42.5" y="40" width="15" height="7.5" className={styles.lid} />
          <rect x="62.5" y="40" width="15" height="7.5" className={styles.lid} />
        </g>
      );
    case 'wink':
      return (
        <g>
          <HappyEye {...EYE_L} />
          <OpenEye {...EYE_R} look={look} />
        </g>
      );
    case 'curious':
    default:
      return (
        <g className={styles.blink}>
          <OpenEye {...EYE_L} look={look} />
          <OpenEye {...EYE_R} look={look} />
        </g>
      );
  }
}

const LEGS = {
  stand: ['M54 72 L53 101 L46 101', 'M66 72 L67 101 L74 101'],
  walk: ['M54 72 L53 101 L46 101', 'M66 72 L67 101 L74 101'],
  dangle: ['M54 74 C46 84 60 88 52 98 L46 101', 'M66 74 C74 84 60 88 68 98 L74 101'],
  sit: ['M53 74 L36 97 L30 97', 'M67 74 L84 97 L90 97'],
};

export default function Mascot({
  mood = 'happy',
  legs = 'stand',
  look = { x: 0, y: 0 },
  size = 96,
  spinning = false,
  label,
  className = '',
}) {
  const [left, right] = LEGS[legs] ?? LEGS.stand;
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true, focusable: 'false' };

  return (
    <svg
      viewBox="0 0 120 110"
      width={size}
      height={(size * 110) / 120}
      className={`${styles.mascot} ${className}`}
      data-mood={mood}
      {...a11y}
    >
      <g className={styles.bob}>
        <g className={`${styles.legs} ${legs === 'walk' ? styles.walk : ''}`}>
          <path d={left} className={`${styles.leg} ${styles.legLeft}`} />
          <path d={right} className={`${styles.leg} ${styles.legRight}`} />
        </g>
        <g className={`${styles.body} ${spinning ? styles.spin : ''}`}>
          {arms.map((p, i) => (
            <line key={i} x1={CX} y1={CY} x2={p.x} y2={p.y} className={styles.arm} />
          ))}
          <circle cx={CX} cy={CY} r={17} className={styles.hub} />
        </g>
        <Eyes mood={mood} look={look} />
      </g>
      {mood === 'sleepy' && (
        <g className={styles.zzz}>
          <text x="96" y="22">z</text>
          <text x="104" y="12" className={styles.zSmall}>z</text>
        </g>
      )}
    </svg>
  );
}
