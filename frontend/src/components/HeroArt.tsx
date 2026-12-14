import React, { useEffect } from 'react';
import {
  motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform,
  type MotionValue, type Variants,
} from 'framer-motion';
import PixelArt from '../pixel/PixelArt';
import {
  HERO_BADGE_GRID, HERO_BASE_GRID, HERO_BURST_GRID, HERO_CURSOR_GRID, HERO_PHONE_GRID, PALETTE,
} from '../pixel/sprites';
import { EASE } from '../motion/shared';

/* Ingressi dei livelli: li orchestra la stagger di .hero-visual (Hero.tsx). */
const enterBase: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: EASE } },
};
const enterPhone: Variants = {
  hidden: { opacity: 0, x: 48 },
  show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE } },
};
const enterBadge: Variants = {
  hidden: { opacity: 0, scale: 0.2, rotate: -20 },
  show: { opacity: 1, scale: 1, rotate: 0, transition: { duration: 0.55, ease: [0.34, 1.56, 0.64, 1] } },
};
const enterCursor: Variants = {
  hidden: { opacity: 0, x: 40, y: 40 },
  show: { opacity: 1, x: 0, y: 0, transition: { duration: 0.7, ease: EASE } },
};

/** Spostamento di un livello in base al mouse: più "depth" = più vicino. */
function useDepth(mx: MotionValue<number>, my: MotionValue<number>, depth: number) {
  return {
    x: useTransform(mx, (v) => v * depth),
    y: useTransform(my, (v) => v * depth),
  };
}

/**
 * Illustrazione pixel della hero: browser con mini-sito, smartphone, badge
 * "deploy ok" e cursore che clicca. I livelli hanno la stessa griglia, quindi
 * si sovrappongono esatti. Parallax col mouse (solo desktop) e con lo scroll.
 */
const HeroArt: React.FC = () => {
  const reduce = useReducedMotion();

  // mouse normalizzato -0.5..0.5 rispetto alla finestra, con molla
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 90, damping: 16, mass: 0.6 });
  const my = useSpring(rawY, { stiffness: 90, damping: 16, mass: 0.6 });

  useEffect(() => {
    if (reduce || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX / window.innerWidth - 0.5);
      rawY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [reduce, rawX, rawY]);

  const ghost = useDepth(mx, my, -30);
  const base = useDepth(mx, my, 14);
  const phone = useDepth(mx, my, 34);
  const badge = useDepth(mx, my, 52);
  const cursor = useDepth(mx, my, 24);

  // scroll: la scena sale più lenta della pagina, la parola scivola di lato
  const { scrollY } = useScroll();
  const stackY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 70]);
  const ghostX = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -140]);

  return (
    <div className="hero-art" aria-hidden="true">
      <motion.span className="ghost-word" style={{ x: ghostX }}>
        <motion.span className="ghost-inner" style={ghost}>NICCOLÒ</motion.span>
      </motion.span>

      <motion.div className="art-stack" style={{ y: stackY }}>
        <motion.div style={base}>
          <motion.div variants={enterBase}>
            <PixelArt grid={HERO_BASE_GRID} palette={PALETTE} />
          </motion.div>
        </motion.div>

        <motion.div className="layer" style={cursor}>
          <motion.div variants={enterCursor}>
            <PixelArt grid={HERO_BURST_GRID} palette={PALETTE} className={reduce ? 'burst-static' : 'click-burst'} />
            <PixelArt grid={HERO_CURSOR_GRID} palette={PALETTE} className={reduce ? undefined : 'click-cursor'} />
          </motion.div>
        </motion.div>

        <motion.div className="layer" style={phone}>
          <motion.div variants={enterPhone}>
            <PixelArt grid={HERO_PHONE_GRID} palette={PALETTE} className={reduce ? undefined : 'float-a'} />
          </motion.div>
        </motion.div>

        <motion.div className="layer" style={badge}>
          <motion.div variants={enterBadge} className="badge-origin">
            <PixelArt grid={HERO_BADGE_GRID} palette={PALETTE} className={reduce ? undefined : 'float-b'} />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default HeroArt;
