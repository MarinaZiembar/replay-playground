import styles from './FloatingAsterisks.module.css';

/**
 * Asteriscos decorativos (sin carita) que giran o flotan en el fondo de los banners.
 * Las posiciones son fijas para que el diseño sea siempre el mismo.
 */
const LAYOUTS = {
  stage: [
    { x: 4, y: 70, size: 54, motion: 'spin', duration: 22 },
    { x: 17, y: -18, size: 38, motion: 'float', duration: 7 },
    { x: 36, y: 62, size: 70, motion: 'spin', duration: 30, reverse: true },
    { x: 52, y: -10, size: 30, motion: 'float', duration: 6, delay: 1.2 },
    { x: 61, y: 46, size: 44, motion: 'spin', duration: 18 },
    { x: 74, y: -26, size: 64, motion: 'float', duration: 9, delay: 0.6 },
    { x: 88, y: 58, size: 52, motion: 'spin', duration: 26, reverse: true },
    { x: 96, y: -8, size: 34, motion: 'float', duration: 8, delay: 2 },
  ],
  footer: [
    { x: 6, y: 10, size: 46, motion: 'float', duration: 8 },
    { x: 15, y: 62, size: 30, motion: 'spin', duration: 16 },
    { x: 27, y: -14, size: 62, motion: 'spin', duration: 28, reverse: true },
    { x: 39, y: 70, size: 40, motion: 'float', duration: 7, delay: 1 },
    { x: 50, y: 4, size: 34, motion: 'spin', duration: 20 },
    { x: 62, y: 60, size: 58, motion: 'float', duration: 9, delay: 0.4 },
    { x: 74, y: -10, size: 40, motion: 'spin', duration: 22, reverse: true },
    { x: 86, y: 54, size: 66, motion: 'spin', duration: 32 },
    { x: 95, y: 0, size: 32, motion: 'float', duration: 6, delay: 1.6 },
  ],
};

const ARMS = [-90, -18, 54, 126, 198].map((deg) => {
  const r = (deg * Math.PI) / 180;
  return [+(36 * Math.cos(r)).toFixed(2), +(36 * Math.sin(r)).toFixed(2)];
});

export default function FloatingAsterisks({ layout = 'stage', tone = 'sky' }) {
  return (
    <div className={`${styles.layer} ${styles[tone]}`} aria-hidden="true">
      {LAYOUTS[layout].map((a, i) => (
        <span
          key={i}
          className={`${styles.item} ${styles[a.motion]} ${a.reverse ? styles.reverse : ''}`}
          style={{
            left: `${a.x}%`,
            top: `${a.y}%`,
            width: a.size,
            height: a.size,
            '--duration': `${a.duration}s`,
            '--delay': `${a.delay ?? 0}s`,
          }}
        >
          <svg viewBox="-50 -50 100 100" focusable="false">
            {ARMS.map(([x, y], j) => (
              <line key={j} x1="0" y1="0" x2={x} y2={y} />
            ))}
          </svg>
        </span>
      ))}
    </div>
  );
}
