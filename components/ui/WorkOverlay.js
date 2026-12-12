'use client';
import { useSyncExternalStore } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { projects } from '@/data/portfolioData';
import { getActive, subscribeActive } from '@/lib/scroll';

// 450vh tall section; the sticky layer holds the caption for whichever panel the camera is facing.
export default function WorkOverlay({ onOpen }) {
  const i = useSyncExternalStore(subscribeActive, getActive, () => 0);
  const p = projects[i];
  return (
    <div className="sticky top-0 h-screen">
      <h2 className="absolute left-5 top-24 font-display text-3xl font-bold tracking-tight md:left-12 md:text-5xl">Things I’ve shipped.</h2>
      <div className="absolute bottom-6 left-5 right-5 md:bottom-12 md:left-12 md:right-auto md:w-[26rem]">
        <AnimatePresence mode="wait">
          <motion.div key={p.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }}
            className="glass rounded-2xl p-5">
            <div className="text-sm text-soft">{i + 1} of {projects.length} · {p.category}</div>
            <h3 className="font-display text-2xl font-bold">{p.title}</h3>
            <p className="mt-1 text-sm text-soft">{p.subtitle}. {p.description}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">{p.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button className="btn btn-primary btn-sm" onClick={() => onOpen(i)}>Open case study</button>
              {p.links.map((l) => <a key={l.href} className="btn btn-ghost btn-sm" href={l.href} target="_blank" rel="noopener noreferrer">{l.label} ↗</a>)}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="absolute right-4 top-1/2 hidden -translate-y-1/2 flex-col gap-2 md:flex" aria-hidden>
        {projects.map((_, n) => <i key={n} className={`block w-1.5 rounded-full transition-all ${n === i ? 'h-6 bg-mint' : 'h-1.5 bg-white/30'}`} />)}
      </div>
    </div>
  );
}
