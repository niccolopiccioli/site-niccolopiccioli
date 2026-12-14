import type React from 'react';
import type { Variants } from 'framer-motion';

/** Easing Apple-like condiviso. Durate sempre < 0.8s, solo transform/opacity. */
export const EASE = [0.22, 1, 0.36, 1] as const;

/** Ingresso sezione: dissolvenza + leggero rise. */
export const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

/** Solo dissolvenza (per sezioni che contengono sticky: niente transform). */
export const fadeOnly: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6, ease: EASE } },
};

/** Contenitore che scagliona i figli. */
export const staggerParent = (stagger = 0.08, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

/** Figlio standard: fade + rise corto. */
export const fadeRise: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

/** Viewport di default: anima una sola volta, un filo prima di entrare. */
export const viewportOnce = { once: true, margin: '-60px' } as const;

/** Parola di un titolo: sale da sotto una maschera. */
export const wordRise: Variants = {
  hidden: { y: '110%' },
  show: { y: '0%', transition: { duration: 0.7, ease: EASE } },
};

/** Pop corto per badge e numeri (leggero overshoot). */
export const popIn: Variants = {
  hidden: { opacity: 0, scale: 0.4 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: [0.34, 1.56, 0.64, 1] } },
};

/** Spotlight delle card: salva la posizione del puntatore in --mx/--my. */
export function trackSpot(e: React.PointerEvent<HTMLElement>) {
  if (e.pointerType !== 'mouse') return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
}
