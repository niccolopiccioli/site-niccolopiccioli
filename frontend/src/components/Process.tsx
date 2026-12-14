import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useTranslation } from '../context/LanguageContext';
import { EASE, fadeRise, popIn, staggerParent, viewportOnce } from '../motion/shared';
import SplitText from '../motion/SplitText';
import { ProcessStrings } from '../types';

/** Metodo di lavoro: quattro passi su una linea che si riempie quando entra in vista. */
const Process: React.FC = () => {
  const { t } = useTranslation();
  const reduce = useReducedMotion();
  const p = t('process') as ProcessStrings;

  const reveal = {
    initial: reduce ? false : 'hidden',
    whileInView: 'show',
    viewport: viewportOnce,
  } as const;

  return (
    <section id="process" className="section band-ink">
      <div className="container">
        <motion.div className="section-head" variants={staggerParent(0.08)} {...reveal}>
          <motion.span className="px-badge" variants={popIn}>{p.kicker}</motion.span>
          <SplitText parts={[{ text: p.titleMuted, className: 'muted-lead' }, { text: p.title }]} />
          <motion.p className="section-lead" variants={fadeRise}>{p.lead}</motion.p>
        </motion.div>

        <motion.ol className="process-steps" variants={staggerParent(0.12)} {...reveal}>
          <span className="process-rail" aria-hidden="true">
            <motion.span
              className="process-fill"
              variants={{
                hidden: { scaleX: 0 },
                show: { scaleX: 1, transition: { duration: 0.8, ease: EASE, delay: 0.2 } },
              }}
            />
          </span>
          {p.steps.map((step, i) => (
            <motion.li key={step.title} className="process-step" variants={fadeRise}>
              <motion.span className="process-num mono" variants={popIn}>
                {String(i + 1).padStart(2, '0')}
              </motion.span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
};

export default Process;
