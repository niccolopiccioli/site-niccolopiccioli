import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { FiZap, FiTarget, FiRefreshCw } from 'react-icons/fi';
import { useTranslation } from '../context/LanguageContext';
import { fadeRise, popIn, staggerParent, trackSpot, viewportOnce } from '../motion/shared';
import SplitText from '../motion/SplitText';
import PixelArt from '../pixel/PixelArt';
import { DESK_GRID, PALETTE } from '../pixel/sprites';
import { AboutStrings } from '../types';

const PRINCIPLE_ICONS = [FiZap, FiTarget, FiRefreshCw];
const PRINCIPLE_VARIANTS = ['v-light', 'v-blue', 'v-ink'];

/** Conta da 0 al valore quando le statistiche entrano in vista. */
function useCountUp(root: React.RefObject<HTMLElement>, reduce: boolean | null) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const nums = Array.from(el.querySelectorAll<HTMLElement>('[data-count]'));
    if (reduce) {
      nums.forEach((n) => { n.textContent = n.dataset.count || '0'; });
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / 1200, 1);
        const e = 1 - Math.pow(1 - p, 4);
        nums.forEach((n) => { n.textContent = String(Math.round(Number(n.dataset.count || '0') * e)); });
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [root, reduce]);
}

const About: React.FC = () => {
  const { t } = useTranslation();
  const reduce = useReducedMotion();
  const about = t('about') as AboutStrings;
  const statsRef = useRef<HTMLDivElement>(null);
  const artRef = useRef<HTMLDivElement>(null);
  // la parola fantasma scivola di lato mentre la sezione scorre
  const { scrollYProgress } = useScroll({ target: artRef, offset: ['start end', 'end start'] });
  const ghostX = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [90, -90]);
  useCountUp(statsRef, reduce);

  const reveal = {
    initial: reduce ? false : 'hidden',
    whileInView: 'show',
    viewport: viewportOnce,
  } as const;

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-grid">
          <motion.div className="about-copy" variants={staggerParent(0.08)} {...reveal}>
            <motion.span className="px-badge" variants={popIn}>{about.kicker}</motion.span>
            <SplitText parts={[{ text: about.titleMuted, className: 'muted-lead' }, { text: about.title }]} />
            <motion.p className="section-lead" variants={fadeRise}>{about.lead}</motion.p>
            <motion.div className="about-body" variants={fadeRise}>
              <p>{about.p1}</p>
              <p>{about.p2}</p>
              <p>{about.p3}</p>
            </motion.div>
          </motion.div>

          <motion.div className="about-art" ref={artRef} variants={fadeRise} {...reveal}>
            <motion.span className="ghost-word" aria-hidden="true" style={{ x: ghostX }}>PICCIOLI</motion.span>
            <PixelArt grid={DESK_GRID} palette={PALETTE} />
          </motion.div>
        </div>

        <motion.div className="stats-grid" ref={statsRef} variants={staggerParent(0.08)} {...reveal}>
          {about.stats.map((s) => {
            const m = s.num.match(/^(\d+)(.*)$/);
            return (
              <motion.div key={s.label} className="stat px-frame v-light" variants={fadeRise}>
                <div className="stat-num">
                  {m ? <><span data-count={m[1]}>{reduce ? m[1] : '0'}</span>{m[2]}</> : s.num}
                </div>
                <div className="stat-label mono">{s.label}</div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div className="principles" variants={staggerParent(0.08)} {...reveal}>
          {about.principles.map((p, i) => {
            const Icon = PRINCIPLE_ICONS[i % PRINCIPLE_ICONS.length];
            return (
              <motion.article
                key={p.title}
                className={`principle px-frame has-spot ${PRINCIPLE_VARIANTS[i % PRINCIPLE_VARIANTS.length]}`}
                variants={fadeRise}
                onPointerMove={trackSpot}
              >
                <span className="spot" aria-hidden="true" />
                <div className="card-top">
                  <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                  <motion.span className="card-icon" variants={popIn}><Icon size={18} aria-hidden="true" /></motion.span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
