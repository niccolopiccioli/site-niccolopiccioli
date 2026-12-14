import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowRight, FiPlus } from 'react-icons/fi';
import { useTranslation } from '../context/LanguageContext';
import { scrollToSection } from '../utils/scroll';
import { fadeRise, popIn, staggerParent, viewportOnce } from '../motion/shared';
import SplitText from '../motion/SplitText';
import { FaqStrings } from '../types';

/** Domande frequenti: <details> nativi (tastiera e screen reader senza JS). */
const Faq: React.FC = () => {
  const { t } = useTranslation();
  const reduce = useReducedMotion();
  const f = t('faq') as FaqStrings;

  const reveal = {
    initial: reduce ? false : 'hidden',
    whileInView: 'show',
    viewport: viewportOnce,
  } as const;

  return (
    <section id="faq" className="section band-blue">
      <div className="container faq-grid">
        <motion.div className="faq-head" variants={staggerParent(0.08)} {...reveal}>
          <motion.span className="px-badge" variants={popIn}>{f.kicker}</motion.span>
          <SplitText parts={f.title} />
          <motion.p className="section-lead" variants={fadeRise}>{f.lead}</motion.p>
          <motion.div className="faq-more" variants={fadeRise}>
            <p>{f.more}</p>
            <a
              href="#contact"
              className="btn-primary btn-sm"
              onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}
            >
              {f.moreCta}
              <FiArrowRight size={15} aria-hidden="true" className="nudge-right" />
            </a>
          </motion.div>
        </motion.div>

        <motion.div className="faq-list" variants={staggerParent(0.06)} {...reveal}>
          {f.items.map((item, i) => (
            <motion.details key={item.q} className="faq-item" variants={fadeRise} open={i === 0}>
              <summary>
                <span>{item.q}</span>
                <FiPlus size={20} aria-hidden="true" className="faq-icon" />
              </summary>
              <p>{item.a}</p>
            </motion.details>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Faq;
