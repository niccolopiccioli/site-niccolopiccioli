import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowDown, FiArrowRight } from 'react-icons/fi';
import { useTranslation } from '../context/LanguageContext';
import { scrollToSection } from '../utils/scroll';
import { fadeOnly, fadeRise, popIn, staggerParent } from '../motion/shared';
import SplitText from '../motion/SplitText';
import Magnetic from '../motion/Magnetic';
import PixelArt from '../pixel/PixelArt';
import { PALETTE, SPARKLE } from '../pixel/sprites';
import HeroArt from './HeroArt';

const Hero: React.FC = () => {
  const { t } = useTranslation();
  const reduce = useReducedMotion();

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToSection(id);
  };

  return (
    <section id="hero" className="hero">
      <div className="container hero-grid">
        <motion.div
          className="hero-copy"
          variants={staggerParent(0.08, 0.05)}
          initial={reduce ? false : 'hidden'}
          animate="show"
        >
          <motion.span className="px-badge" variants={popIn}>
            {t('hero.kicker') as string}
          </motion.span>
          <SplitText as="h1" parts={t('hero.title') as string} stagger={0.07} />
          <motion.p className="hero-lead" variants={fadeRise}>
            {t('hero.lead') as string}
          </motion.p>
          <motion.div className="hero-cta" variants={fadeRise}>
            <Magnetic>
              <a href="#contact" className="btn-primary" onClick={go('contact')}>
                {t('hero.ctaContact') as string}
                <FiArrowRight size={16} aria-hidden="true" className="nudge-right" />
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#projects" className="btn-pixel" onClick={go('projects')}>
                <FiArrowDown size={16} aria-hidden="true" className="nudge-down" />
                {t('hero.ctaProjects') as string}
              </a>
            </Magnetic>
          </motion.div>
          <motion.p className="hero-avail mono" variants={fadeRise}>
            <span className="live-dot" aria-hidden="true" />
            {t('hero.badge') as string}
          </motion.p>
        </motion.div>

        <motion.div
          className="hero-visual"
          variants={staggerParent(0.14, 0.3)}
          initial={reduce ? false : 'hidden'}
          animate="show"
        >
          <motion.div className="hero-sparkles" aria-hidden="true" variants={fadeOnly}>
            <PixelArt grid={SPARKLE} palette={PALETTE} className="sparkle s1" />
            <PixelArt grid={SPARKLE} palette={PALETTE} className="sparkle s2" />
            <PixelArt grid={SPARKLE} palette={PALETTE} className="sparkle s3" />
          </motion.div>
          <HeroArt />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
