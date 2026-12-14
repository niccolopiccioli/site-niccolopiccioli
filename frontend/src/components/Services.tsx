import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { IconType } from 'react-icons';
import { FiArrowRight, FiBookOpen, FiClock, FiLink, FiMail, FiUsers, FiZap } from 'react-icons/fi';
import { useTranslation } from '../context/LanguageContext';
import { scrollToSection } from '../utils/scroll';
import { fadeRise, popIn, staggerParent, trackSpot, viewportOnce } from '../motion/shared';
import SplitText from '../motion/SplitText';
import Magnetic from '../motion/Magnetic';
import { ServicesStrings } from '../types';

const EMAIL = 'niccolopiccioli68@gmail.com';
const PLAN_VARIANTS = ['v-light', 'v-blue', 'v-ink'];
const PLAN_SHOTS = ['/services/small.webp', '/services/medium.webp', '/services/large.webp'];
const CUSTOM_ICONS: IconType[] = [FiZap, FiLink, FiBookOpen, FiUsers];

/** Servizi: tre misure pronte (Small, Medium, Large) + personalizzazione su misura. */
const Services: React.FC = () => {
  const { t } = useTranslation();
  const reduce = useReducedMotion();
  const s = t('services') as ServicesStrings;

  const reveal = {
    initial: reduce ? false : 'hidden',
    whileInView: 'show',
    viewport: viewportOnce,
  } as const;

  const toContact = (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToSection('contact');
  };

  return (
    <section id="services" className="section band-sand">
      <div className="container">
        <motion.div className="section-head" variants={staggerParent(0.08)} {...reveal}>
          <motion.span className="px-badge" variants={popIn}>{s.kicker}</motion.span>
          <SplitText parts={[{ text: s.titleMuted, className: 'muted-lead' }, { text: s.title }]} />
          <motion.p className="section-lead" variants={fadeRise}>{s.lead}</motion.p>
        </motion.div>

        <motion.div className="plans-grid" variants={staggerParent(0.1)} {...reveal}>
          {s.plans.map((plan, i) => (
            <motion.article
              key={plan.name}
              className={`plan-card px-frame has-spot ${PLAN_VARIANTS[i % PLAN_VARIANTS.length]}`}
              variants={fadeRise}
              onPointerMove={trackSpot}
            >
              <span className="spot" aria-hidden="true" />
              <div className="plan-top">
                <span className="mono">{plan.size}</span>
                <motion.span className="plan-time mono" variants={popIn}>
                  <FiClock size={13} aria-hidden="true" />
                  {plan.time}
                </motion.span>
              </div>
              <h3 className="plan-name">{plan.name}</h3>
              <p className="plan-tagline">{plan.tagline}</p>

              <figure className="plan-example">
                <span className="preview" aria-hidden="true">
                  <span className="preview-bar"><i /><i /><i /></span>
                  <span className="preview-shot">
                    <img src={PLAN_SHOTS[i]} alt="" width={960} height={600} loading="lazy" decoding="async" />
                  </span>
                </span>
                <figcaption>{plan.example}</figcaption>
              </figure>

              <div className="plan-block">
                <p className="plan-label mono">{s.idealLabel}</p>
                <p>{plan.ideal}</p>
              </div>
              <div className="plan-block">
                <p className="plan-label mono">{plan.includesLabel}</p>
                <ul className="plan-list">
                  {plan.includes.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
              <div className="plan-cta">
                <a href="#contact" className="btn-primary btn-sm" onClick={toContact}>
                  {s.cta}
                  <FiArrowRight size={15} aria-hidden="true" className="nudge-right" />
                </a>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <motion.div className="custom-card px-frame v-ink" variants={fadeRise} {...reveal}>
          <div className="custom-copy">
            <span className="px-badge on-ink">{s.custom.kicker}</span>
            <h3>{s.custom.title}</h3>
            <p className="custom-question">{s.custom.question}</p>
            <p className="plan-label mono">{s.custom.examplesLabel}</p>
            <ul className="custom-list">
              {s.custom.examples.map((ex, i) => {
                const Icon = CUSTOM_ICONS[i % CUSTOM_ICONS.length];
                return (
                  <li key={ex}>
                    <Icon size={17} aria-hidden="true" />
                    {ex}
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="custom-talk px-frame v-light">
            <p className="custom-talk-title">{s.custom.talk}</p>
            <p className="plan-label mono">{s.custom.emailLabel}</p>
            <a className="custom-mail" href={`mailto:${EMAIL}`}>
              <FiMail size={16} aria-hidden="true" />
              {/* se non ci sta, va a capo dopo la @ e non a metà parola */}
              <span>{EMAIL.split('@')[0]}@<wbr />{EMAIL.split('@')[1]}</span>
            </a>
            <Magnetic>
              <a href="#contact" className="btn-primary" onClick={toContact}>
                {s.custom.cta}
                <FiArrowRight size={16} aria-hidden="true" className="nudge-right" />
              </a>
            </Magnetic>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Services;
