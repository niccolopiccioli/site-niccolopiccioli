import { useState, useEffect } from 'react';

/**
 * Sezioni della pagina, nell'ordine in cui compaiono.
 * `nav`: compare nel menu e nel footer. `group`: sezione del menu da evidenziare
 * quando si è dentro una sezione che non ha una voce propria (es. Percorso → Chi sono).
 */
export interface SectionDef { id: string; key: string; nav: boolean; group?: string }

export const SECTIONS: SectionDef[] = [
  { id: 'hero', key: 'hero', nav: false },
  { id: 'stack', key: 'hero', nav: false, group: 'hero' },
  { id: 'services', key: 'services', nav: true },
  { id: 'showcase', key: 'projects', nav: false, group: 'projects' },
  { id: 'projects', key: 'projects', nav: true },
  { id: 'process', key: 'process', nav: true },
  { id: 'about', key: 'about', nav: true },
  { id: 'skills', key: 'skills', nav: false, group: 'about' },
  { id: 'experience', key: 'experience', nav: false, group: 'about' },
  { id: 'faq', key: 'faq', nav: true },
  { id: 'contact', key: 'contact', nav: true },
];

export const NAV_SECTIONS = SECTIONS.filter((s) => s.nav);

/** Id della voce di menu attiva (già risolto sul gruppo). */
export function useActiveSection() {
  const [active, setActive] = useState('hero');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const def = SECTIONS.find((s) => s.id === entry.target.id);
            setActive(def?.group ?? entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );

    for (const { id } of SECTIONS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return active;
}
