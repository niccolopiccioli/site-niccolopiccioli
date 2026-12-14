import React from 'react';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { useTranslation } from '../context/LanguageContext';
import { SECTIONS } from '../hooks/useActiveSection';
import { scrollToSection } from '../utils/scroll';
import PixelArt from '../pixel/PixelArt';
import { LANDSCAPE_GRID, LANDSCAPE_PALETTE } from '../pixel/sprites';

const Footer: React.FC = () => {
  const { t } = useTranslation();

  return (
    <footer className="site-footer">
      <div className="landscape" aria-hidden="true">
        <PixelArt grid={LANDSCAPE_GRID} palette={LANDSCAPE_PALETTE} preserveAspectRatio="xMidYMax slice" />
      </div>
      <div className="footer-body">
        <div className="container">
          <div className="footer-grid">
            <div>
              <span className="footer-brand">
                <span className="np-mark" aria-hidden="true">NP</span>
                Niccolò Piccioli
              </span>
              <p className="footer-tag">{t('hero.lead') as string}</p>
            </div>
            <nav className="footer-col" aria-labelledby="footer-sections">
              <h2 id="footer-sections">{t('footer.sections') as string}</h2>
              <ul>
                {SECTIONS.filter((s) => s.id !== 'hero').map(({ id, key }) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      onClick={(e) => { e.preventDefault(); scrollToSection(id); }}
                    >
                      {t(`nav.${key}`) as string}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="footer-col">
              <h2>{t('footer.elsewhere') as string}</h2>
              <ul>
                <li>
                  <a href="https://github.com/niccolopiccioli" target="_blank" rel="noopener noreferrer">
                    <FiGithub size={15} aria-hidden="true" /> GitHub
                  </a>
                </li>
                <li>
                  <a href="https://linkedin.com/in/niccolopiccioli" target="_blank" rel="noopener noreferrer">
                    <FiLinkedin size={15} aria-hidden="true" /> LinkedIn
                  </a>
                </li>
                <li>
                  <a href="mailto:niccolopiccioli68@gmail.com">
                    <FiMail size={15} aria-hidden="true" /> niccolopiccioli68@gmail.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <p className="footer-copy">{t('footer.copy') as string}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
