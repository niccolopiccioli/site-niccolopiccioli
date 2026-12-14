import React from 'react';
import { motion } from 'framer-motion';
import { staggerParent, wordRise } from './shared';

export interface SplitPart { text: string; className?: string }

interface Props {
  as?: 'h1' | 'h2';
  parts: SplitPart[] | string;
  className?: string;
  stagger?: number;
}

/**
 * Titolo che entra parola per parola da sotto una maschera.
 * Guidato dalle varianti del genitore (hidden/show): nessun trigger proprio.
 * Lo screen reader legge il testo intero dallo span sr-only.
 */
const SplitText: React.FC<Props> = ({ as = 'h2', parts, className, stagger = 0.06 }) => {
  const list: SplitPart[] = typeof parts === 'string' ? [{ text: parts }] : parts;
  const full = list.map((p) => p.text).join(' ').replace(/\n/g, ' ');
  const Tag = as === 'h1' ? motion.h1 : motion.h2;

  return (
    <Tag className={className} variants={staggerParent(stagger)}>
      <span className="sr-only">{full}</span>
      <span aria-hidden="true">
        {list.map((part, pi) => (
          <span key={pi} className={part.className}>
            {part.text.split('\n').map((line, li) => (
              <React.Fragment key={li}>
                {li > 0 && <br />}
                {line.split(' ').filter(Boolean).map((word, wi) => (
                  <React.Fragment key={wi}>
                    <span className="split-mask">
                      <motion.span className="split-word" variants={wordRise}>{word}</motion.span>
                    </span>{' '}
                  </React.Fragment>
                ))}
              </React.Fragment>
            ))}
          </span>
        ))}
      </span>
    </Tag>
  );
};

export default SplitText;
