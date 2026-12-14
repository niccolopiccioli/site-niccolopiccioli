import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { FiArrowUpRight, FiGithub, FiSearch } from 'react-icons/fi';
import { useTranslation } from '../context/LanguageContext';
import { EASE, fadeRise, popIn, staggerParent, trackSpot, viewportOnce } from '../motion/shared';
import SplitText from '../motion/SplitText';
import { PROJECT_CATEGORIES, getProjects } from '../data/projects';
import { ProjectCategory, ProjectItem } from '../types';
import PixelArt from '../pixel/PixelArt';
import { PALETTE, SPARKLE } from '../pixel/sprites';

const FEATURED_VARIANTS = ['v-ink', 'v-blue', 'v-sand', 'v-light'];

const Projects: React.FC = () => {
  const { t, lang } = useTranslation();
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all');
  const [query, setQuery] = useState('');

  const all = useMemo(() => getProjects(lang), [lang]);
  const categories = useMemo(
    () => PROJECT_CATEGORIES.filter((c) => all.some((p) => p.category === c)),
    [all]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return all.filter((p) => {
      if (filter !== 'all' && p.category !== filter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [all, filter, query]);

  const showSections = filter === 'all' && query.trim() === '';
  const featured = filtered.filter((p) => p.featured);
  const rest = filtered.filter((p) => !p.featured);

  const card = (p: ProjectItem, variant: string, isFeatured = false) => (
    <motion.article
      key={p.slug}
      layout={!reduce}
      className={`project-card px-frame has-spot ${variant}${isFeatured ? ' featured' : ''}`}
      onPointerMove={trackSpot}
      variants={fadeRise}
      initial={reduce ? false : 'hidden'}
      whileInView="show"
      viewport={viewportOnce}
      exit={reduce ? undefined : { opacity: 0, transition: { duration: 0.2, ease: EASE } }}
      whileHover={reduce ? undefined : { y: -4, transition: { duration: 0.3, ease: EASE } }}
    >
      <span className="spot" aria-hidden="true" />
      <div className="project-meta">
        <span className="mono">{p.category}</span>
        <span className="live mono">
          <span className="live-dot" aria-hidden="true" />
          {t('projects.live') as string}
        </span>
      </div>
      <h3>{p.title}</h3>
      <p>{p.desc}</p>
      <ul className="tag-list">
        {p.tags.map((tag) => <li key={tag} className="tag">{tag}</li>)}
      </ul>
      <div className="project-links">
        {p.demo && (
          <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn-primary btn-sm">
            {t('projects.demo') as string}
            <FiArrowUpRight size={15} aria-hidden="true" className="nudge-up" />
          </a>
        )}
        {p.github && (
          <a href={p.github} target="_blank" rel="noopener noreferrer" className="text-link" aria-label={`${p.title} — GitHub`}>
            <FiGithub size={15} aria-hidden="true" />
            {t('projects.code') as string}
          </a>
        )}
      </div>
    </motion.article>
  );

  const grid = (cards: ProjectItem[], className: string, featuredGrid = false) => (
    <motion.div className={className} layout={!reduce}>
      <AnimatePresence mode="popLayout">
        {cards.map((p, i) =>
          card(p, featuredGrid ? FEATURED_VARIANTS[i % FEATURED_VARIANTS.length] : 'v-light', featuredGrid)
        )}
      </AnimatePresence>
    </motion.div>
  );

  const label = (text: string) => (
    <p className="group-label mono">
      <PixelArt grid={SPARKLE} palette={PALETTE} />
      {text}
    </p>
  );

  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.div
          className="projects-head"
          variants={staggerParent(0.08)}
          initial={reduce ? false : 'hidden'}
          whileInView="show"
          viewport={viewportOnce}
        >
          <div>
            <motion.span className="px-badge" variants={popIn}>{t('projects.kicker') as string}</motion.span>
            <SplitText
              parts={[
                { text: t('projects.titleMuted') as string, className: 'muted-lead' },
                { text: t('projects.title') as string },
              ]}
            />
            <motion.p className="section-lead" variants={fadeRise}>{t('projects.lead') as string}</motion.p>
          </div>
          <motion.span className="live-count mono" variants={fadeRise}>
            <span className="live-dot" aria-hidden="true" />
            {all.length} {t('projects.count') as string} · {t('projects.live') as string}
          </motion.span>
        </motion.div>

        <div className="toolbar">
          <label className="px-input">
            <span className="px-input-box">
              <FiSearch size={16} aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('projects.searchPlaceholder') as string}
                aria-label={t('projects.searchPlaceholder') as string}
              />
            </span>
          </label>
          <div className="filters" role="group" aria-label={t('projects.kicker') as string}>
            <button
              type="button"
              className="chip"
              aria-pressed={filter === 'all'}
              onClick={() => setFilter('all')}
            >
              {t('projects.all') as string}
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className="chip"
                aria-pressed={filter === cat}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div aria-live="polite">
          {filtered.length === 0 ? (
            <div className="projects-empty px-frame v-light">{t('projects.empty') as string}</div>
          ) : showSections ? (
            <>
              {label(t('projects.featuredLabel') as string)}
              {grid(featured, 'featured-grid', true)}
              {label(t('projects.allLabel') as string)}
              {grid(rest, 'projects-grid')}
            </>
          ) : (
            grid(filtered, 'projects-grid')
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;
