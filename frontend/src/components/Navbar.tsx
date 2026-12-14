import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FiGlobe } from 'react-icons/fi';
import { useTranslation } from '../context/LanguageContext';
import { useActiveSection, SECTIONS } from '../hooks/useActiveSection';
import { scrollToSection } from '../utils/scroll';
import { EASE } from '../motion/shared';

const LINKS = SECTIONS.filter((s) => s.id !== 'hero');

const Navbar: React.FC = () => {
  const active = useActiveSection();
  const { lang, setLang, t } = useTranslation();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);

  // Chiudi il pannello mobile con Esc o se la finestra diventa larga
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    const mq = window.matchMedia('(min-width: 960px)');
    const onMq = () => { if (mq.matches) setOpen(false); };
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => {
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <header>
      <nav className="navbar" aria-label="Main">
        <div className="navbar-inner">
          <a href="#hero" className="nav-cell nav-logo" onClick={go('hero')} aria-label="Niccolò Piccioli — home">
            <span className="np-mark" aria-hidden="true">NP</span>
            <span className="nav-logo-text">Niccolò Piccioli</span>
          </a>

          <ul className="nav-links">
            {LINKS.map(({ id, key }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={`nav-cell${active === id ? ' active' : ''}`}
                  aria-current={active === id ? 'true' : undefined}
                  onClick={go(id)}
                >
                  {t(`nav.${key}`) as string}
                </a>
              </li>
            ))}
          </ul>

          <span className="nav-spacer" />

          <div className="nav-cell nav-lang" role="group" aria-label={t('nav.language') as string}>
            <FiGlobe size={14} aria-hidden="true" />
            <button type="button" aria-pressed={lang === 'it'} onClick={() => setLang('it')}>IT</button>
            <span className="sep" aria-hidden="true">/</span>
            <button type="button" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
          </div>

          <button
            type="button"
            className="nav-cell nav-menu-btn"
            aria-expanded={open}
            aria-controls="nav-panel"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? '✕' : (t('nav.menu') as string)}
          </button>

          <a href="#contact" className="nav-cell nav-cta" onClick={go('contact')}>
            {t('nav.cta') as string}
          </a>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="nav-panel"
            className="nav-panel"
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EASE }}
          >
            <ul>
              {LINKS.map(({ id, key }, i) => (
                <li key={id}>
                  <a href={`#${id}`} className={active === id ? 'active' : ''} onClick={go(id)}>
                    {t(`nav.${key}`) as string}
                    <span>{String(i + 1).padStart(2, '0')}</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
