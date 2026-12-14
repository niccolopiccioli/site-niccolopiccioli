import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { useTranslation } from '../context/LanguageContext';
import { fadeOnly, fadeRise, popIn, staggerParent, viewportOnce } from '../motion/shared';
import SplitText from '../motion/SplitText';
import PixelArt from '../pixel/PixelArt';
import { PALETTE, ROCKET_GRID } from '../pixel/sprites';
import { ExperienceItem } from '../types';

const Experience: React.FC = () => {
  const { t } = useTranslation();
  const reduce = useReducedMotion();
  const items = t('experience.items') as ExperienceItem[];
  const stepsRef = useRef<HTMLDivElement>(null);
  // la linea del percorso si riempie seguendo lo scroll
  const { scrollYProgress } = useScroll({ target: stepsRef, offset: ['start 0.75', 'end 0.55'] });
  const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  const reveal = {
    initial: reduce ? false : 'hidden',
    whileInView: 'show',
    viewport: viewportOnce,
  } as const;

  return (
    <section id="experience" className="section">
      <div className="container exp-grid">
        {/* Colonna sticky: niente transform sugli antenati, solo opacità */}
        <motion.div className="exp-aside" variants={fadeOnly} {...reveal}>
          <div className="section-head">
            <span className="px-badge">{t('experience.kicker') as string}</span>
            <SplitText parts={t('experience.title') as string} />
            <p className="section-lead">{t('experience.lead') as string}</p>
          </div>
          <div className="exp-art">
            <div className={reduce ? undefined : 'exp-art-float'}>
              <PixelArt grid={ROCKET_GRID} palette={PALETTE} />
            </div>
          </div>
        </motion.div>

        <div className="steps-wrap" ref={stepsRef}>
        <span className="steps-rail" aria-hidden="true">
          <motion.span className="steps-fill" style={{ scaleY: reduce ? 1 : fill }} />
        </span>
        <motion.ol className="steps" variants={staggerParent(0.1)} {...reveal}>
          {items.map((item, i) => (
            <motion.li key={`${item.date}-${item.title}`} className="step" variants={fadeRise}>
              <div className="step-head">
                <motion.span className="num-pill" variants={popIn}>{String(i + 1).padStart(2, '0')}</motion.span>
                <span className="mono">{item.date}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              {item.tag && <span className="tag">{item.tag}</span>}
            </motion.li>
          ))}
        </motion.ol>
        </div>
      </div>
    </section>
  );
};

export default Experience;
