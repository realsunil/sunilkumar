'use client';
import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { projects } from '@/data/portfolioData';

export default function ProjectModal({ index, onChange }) {
  const close = useRef(null);
  const n = projects.length, p = index === null ? null : projects[index];
  useEffect(() => {
    if (index === null) return;
    close.current?.focus();
    const k = (e) => {
      if (e.key === 'Escape') onChange(null);
      else if (e.key === 'ArrowRight') onChange((index + 1) % n);
      else if (e.key === 'ArrowLeft') onChange((index - 1 + n) % n);
    };
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  }, [index, n, onChange]);

  return (
    <AnimatePresence>
      {p && (
        <motion.div className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/70 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={(e) => e.target === e.currentTarget && onChange(null)} role="dialog" aria-modal="true" aria-labelledby="pm-title">
          <motion.div key={index} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} transition={{ duration: 0.35 }}
            className="glass max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl p-6 md:p-8">
            <button ref={close} onClick={() => onChange(null)} className="absolute right-4 top-4 h-9 w-9 rounded-full border border-white/20" aria-label="Close">✕</button>
            <div className="text-sm text-mint">{p.category} · {p.subtitle}</div>
            <h3 id="pm-title" className="font-display text-3xl font-bold">{p.title}</h3>
            {p.image && /* eslint-disable-next-line @next/next/no-img-element */ <img src={p.image} alt={`${p.title} screenshot`} className="mt-4 rounded-xl" loading="lazy" />}
            <p className="mt-3 text-soft">{p.description}</p>
            {p.caseStudy && <p className="mt-3 text-soft">{p.caseStudy}</p>}
            <div className="mt-4 flex flex-wrap gap-1.5">{p.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
            <div className="mt-5 flex flex-wrap gap-2">
              {p.links.map((l, i) => <a key={l.href} className={`btn btn-sm ${i ? 'btn-ghost' : 'btn-primary'}`} href={l.href} target="_blank" rel="noopener noreferrer">{l.label} ↗</a>)}
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-sm text-soft">
              <button className="btn btn-ghost btn-sm" onClick={() => onChange((index - 1 + n) % n)}>← Prev</button>
              <span>{index + 1} / {n}</span>
              <button className="btn btn-ghost btn-sm" onClick={() => onChange((index + 1) % n)}>Next →</button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
