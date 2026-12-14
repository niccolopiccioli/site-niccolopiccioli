import React from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import type { IconType } from 'react-icons';
import { FiCode, FiServer, FiDatabase, FiCreditCard, FiCloud, FiCpu } from 'react-icons/fi';
import { useTranslation } from '../context/LanguageContext';
import { EASE, fadeRise, popIn, staggerParent, trackSpot, viewportOnce } from '../motion/shared';
import SplitText from '../motion/SplitText';
import { Skill } from '../types';

const ICONS: IconType[] = [FiCode, FiServer, FiDatabase, FiCreditCard, FiCloud, FiCpu];
const VARIANTS = ['v-light', 'v-blue', 'v-ink', 'v-light', 'v-blue', 'v-ink'];

/** I blocchi del livello si accendono uno dopo l'altro. */
const meterBlock: Variants = {
  hidden: { opacity: 0.2, scaleY: 0.3 },
  show: (b: number) => ({ opacity: 1, scaleY: 1, transition: { duration: 0.35, ease: EASE, delay: 0.3 + b * 0.05 } }),
};

const Skills: React.FC = () => {
  const { t } = useTranslation();
  const reduce = useReducedMotion();
  const list = t('skills.list') as Skill[];

  const reveal = {
    initial: reduce ? false : 'hidden',
    whileInView: 'show',
    viewport: viewportOnce,
  } as const;

  return (
    <section id="skills" className="section band-sand">
      <div className="container">
        <motion.div className="section-head" variants={staggerParent(0.08)} {...reveal}>
          <motion.span className="px-badge" variants={popIn}>{t('skills.kicker') as string}</motion.span>
          <SplitText parts={t('skills.title') as string} />
          <motion.p className="section-lead" variants={fadeRise}>{t('skills.lead') as string}</motion.p>
        </motion.div>

        <motion.div className="skills-grid" variants={staggerParent(0.07)} {...reveal}>
          {list.map((skill, i) => {
            const Icon = ICONS[i % ICONS.length];
            const blocks = Math.round(skill.level / 10);
            return (
              <motion.article
                key={skill.title}
                className={`skill-card px-frame has-spot ${VARIANTS[i % VARIANTS.length]}`}
                variants={fadeRise}
                onPointerMove={trackSpot}
              >
                <span className="spot" aria-hidden="true" />
                <div className="card-top">
                  <span className="mono">{String(i + 1).padStart(2, '0')} · {skill.levelLabel}</span>
                  <motion.span className="card-icon" variants={popIn}><Icon size={18} aria-hidden="true" /></motion.span>
                </div>
                <h3>{skill.title}</h3>
                <ul className="tag-list">
                  {skill.items.split(', ').map((item) => (
                    <li key={item} className="tag">{item}</li>
                  ))}
                </ul>
                <div className="px-meter" role="img" aria-label={`${skill.title}: ${skill.levelLabel}, ${skill.level}%`}>
                  {Array.from({ length: 10 }, (_, b) => (
                    b < blocks
                      ? <motion.i key={b} className="on" custom={b} variants={meterBlock} />
                      : <i key={b} />
                  ))}
                  <span className="mono" aria-hidden="true">{skill.level}%</span>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
