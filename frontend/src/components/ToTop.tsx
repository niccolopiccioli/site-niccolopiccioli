import React, { useState, useEffect } from 'react';
import { FiArrowUp } from 'react-icons/fi';
import { useTranslation } from '../context/LanguageContext';
import { scrollToSection } from '../utils/scroll';

const ToTop: React.FC = () => {
  const { t } = useTranslation();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      className={`to-top${show ? ' show' : ''}`}
      aria-label={t('footer.toTop') as string}
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      onClick={() => scrollToSection('hero')}
    >
      <FiArrowUp size={18} />
    </button>
  );
};

export default ToTop;
