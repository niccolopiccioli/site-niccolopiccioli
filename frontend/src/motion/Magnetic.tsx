import React from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/** Il contenuto segue un po' il mouse e torna al centro con una molla. */
const Magnetic: React.FC<{ children: React.ReactNode; strength?: number }> = ({ children, strength = 0.28 }) => {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.5 });

  if (reduce) return <>{children}</>;

  const move = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => { x.set(0); y.set(0); };

  return (
    <motion.span className="magnetic" style={{ x: sx, y: sy }} onPointerMove={move} onPointerLeave={reset}>
      {children}
    </motion.span>
  );
};

export default Magnetic;
