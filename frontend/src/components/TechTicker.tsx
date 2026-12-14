import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { IconType } from 'react-icons';
import {
  SiReact, SiNextdotjs, SiTypescript, SiSupabase, SiStripe, SiTailwindcss,
  SiReactquery, SiPostgresql, SiVercel, SiFirebase, SiGreensock, SiSocketdotio,
} from 'react-icons/si';
import { FiCode } from 'react-icons/fi';
import { useTranslation } from '../context/LanguageContext';
import { fadeOnly, viewportOnce } from '../motion/shared';

const ICONS: Record<string, IconType> = {
  'React': SiReact,
  'Next.js': SiNextdotjs,
  'TypeScript': SiTypescript,
  'Supabase': SiSupabase,
  'Stripe': SiStripe,
  'Tailwind CSS': SiTailwindcss,
  'TanStack Start': SiReactquery,
  'PostgreSQL': SiPostgresql,
  'Vercel': SiVercel,
  'Firebase': SiFirebase,
  'GSAP': SiGreensock,
  'Realtime': SiSocketdotio,
};

/** Fascia "stack": due nastri di chip che scorrono in versi opposti (pausa al passaggio del mouse). */
const TechTicker: React.FC = () => {
  const { t } = useTranslation();
  const reduce = useReducedMotion();
  const items = t('ticker') as string[];
  const rows = [items, [...items].reverse()];

  const chips = (list: string[]) =>
    list.map((item) => {
      const Icon = ICONS[item] ?? FiCode;
      return (
        <li key={item} className="chip">
          <Icon aria-hidden="true" />
          {item}
        </li>
      );
    });

  return (
    <motion.section
      id="stack"
      className="stack-band"
      aria-labelledby="stack-label"
      variants={fadeOnly}
      initial={reduce ? false : 'hidden'}
      whileInView="show"
      viewport={viewportOnce}
    >
      <hr className="dash-sep" />
      <div className="container stack-inner">
        <span id="stack-label" className="px-badge soft">{t('stackLabel') as string}</span>
      </div>
      <div className="marquee-wrap">
        {rows.map((row, r) => (
          <div key={r} className={`marquee${r === 1 ? ' reverse' : ''}`} aria-hidden={r === 1 || undefined}>
            {/* solo la prima copia della prima riga è letta dagli screen reader */}
            <ul className="marquee-track" aria-hidden={r === 1 || undefined}>{chips(row)}</ul>
            <ul className="marquee-track" aria-hidden="true">{chips(row)}</ul>
            <ul className="marquee-track" aria-hidden="true">{chips(row)}</ul>
          </div>
        ))}
      </div>
      <hr className="dash-sep" />
    </motion.section>
  );
};

export default TechTicker;
