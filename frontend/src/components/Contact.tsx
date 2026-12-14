import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { FiArrowRight, FiGithub, FiLinkedin } from 'react-icons/fi';
import { useTranslation } from '../context/LanguageContext';
import { EASE, fadeRise, popIn, staggerParent, viewportOnce } from '../motion/shared';
import SplitText from '../motion/SplitText';
import PixelArt from '../pixel/PixelArt';
import { PALETTE, SPARKLE } from '../pixel/sprites';

emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '');

type Status = { kind: 'sending' | 'success' | 'error'; text: string } | null;

const Contact: React.FC = () => {
  const { t } = useTranslation();
  const reduce = useReducedMotion();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<Status>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus({ kind: 'error', text: t('contact.configError') as string });
      return;
    }

    setStatus({ kind: 'sending', text: t('contact.sending') as string });
    try {
      const response = await emailjs.send(
        serviceId,
        templateId,
        {
          name: formData.name,
          from_name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        publicKey
      );

      if (response.status === 200) {
        setStatus({ kind: 'success', text: t('contact.success') as string });
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw response;
      }
    } catch {
      setStatus({ kind: 'error', text: t('contact.error') as string });
    }
  };

  const reveal = {
    initial: reduce ? false : 'hidden',
    whileInView: 'show',
    viewport: viewportOnce,
  } as const;

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <motion.div className="section-head" variants={staggerParent(0.08)} {...reveal}>
          <motion.span className="px-badge" variants={popIn}>{t('contact.kicker') as string}</motion.span>
          <motion.div className="contact-head" variants={staggerParent(0)}>
            <PixelArt grid={SPARKLE} palette={PALETTE} className="sparkle s1" />
            <PixelArt grid={SPARKLE} palette={PALETTE} className="sparkle s2" />
            <PixelArt grid={SPARKLE} palette={PALETTE} className="sparkle s3" />
            <SplitText parts={t('contact.title') as string} />
          </motion.div>
          <motion.p className="section-lead" variants={fadeRise}>{t('contact.lead') as string}</motion.p>
          <motion.p className="contact-avail mono" variants={fadeRise}>
            <span className="live-dot" aria-hidden="true" />
            {t('contact.availability') as string}
          </motion.p>
        </motion.div>

        <motion.div className="contact-card px-frame v-light" variants={fadeRise} {...reveal}>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div>
                <label className="form-label mono" htmlFor="contact-name">{t('contact.nameLabel') as string}</label>
                <div className="px-input">
                  <div className="px-input-box">
                    <input
                      id="contact-name"
                      type="text"
                      placeholder={t('contact.namePlaceholder') as string}
                      required
                      autoComplete="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                </div>
              </div>
              <div>
                <label className="form-label mono" htmlFor="contact-email">{t('contact.emailLabel') as string}</label>
                <div className="px-input">
                  <div className="px-input-box">
                    <input
                      id="contact-email"
                      type="email"
                      placeholder={t('contact.emailPlaceholder') as string}
                      required
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div>
              <label className="form-label mono" htmlFor="contact-message">{t('contact.messageLabel') as string}</label>
              <div className="px-input">
                <div className="px-input-box multiline">
                  <textarea
                    id="contact-message"
                    placeholder={t('contact.messagePlaceholder') as string}
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>
              </div>
            </div>
            <button type="submit" className="btn-primary contact-submit" disabled={status?.kind === 'sending'}>
              {t('contact.sendBtn') as string}
              <FiArrowRight size={16} aria-hidden="true" className="nudge-right" />
            </button>
            <div role="status" aria-live="polite">
              <AnimatePresence mode="wait">
                {status && (
                  <motion.p
                    key={status.kind + status.text}
                    className={`form-status px ${status.kind}`}
                    initial={reduce ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.3, ease: EASE }}
                  >
                    {status.kind === 'success' ? '✓ ' : ''}
                    {status.text}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>
        </motion.div>

        <p className="contact-alt">
          {t('contact.alt') as string}{' '}
          <a href="mailto:niccolopiccioli68@gmail.com">niccolopiccioli68@gmail.com</a>
        </p>
        <div className="socials">
          <a className="chip" href="https://github.com/niccolopiccioli" target="_blank" rel="noopener noreferrer">
            <FiGithub aria-hidden="true" /> GitHub
          </a>
          <a className="chip" href="https://linkedin.com/in/niccolopiccioli" target="_blank" rel="noopener noreferrer">
            <FiLinkedin aria-hidden="true" /> LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
