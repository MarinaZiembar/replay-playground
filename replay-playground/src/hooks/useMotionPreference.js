import { useEffect, useState } from 'react';
import { readStorage, writeStorage } from '../lib/storage';

/**
 * Las animaciones se pueden pausar a mano (WCAG 2.2.2) y además
 * se respetan las preferencias del sistema (prefers-reduced-motion).
 */
export function useMotionPreference() {
  const [paused, setPaused] = useState(() => {
    const saved = readStorage('replay:motion-paused', null);
    if (saved !== null) return saved;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  });

  useEffect(() => {
    document.documentElement.dataset.motion = paused ? 'off' : 'on';
    writeStorage('replay:motion-paused', paused);
  }, [paused]);

  return [paused, setPaused];
}
