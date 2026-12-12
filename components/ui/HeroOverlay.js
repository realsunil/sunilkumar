'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence, animate, motion } from 'framer-motion';
import { profile, stats } from '@/data/portfolioData';
import { OFFSETS, scrollToVh } from '@/lib/scroll';

const ease = [0.22, 1, 0.36, 1];

function Count({ to, run }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    const c = animate(0, to, { duration: 2, ease: 'easeOut', onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [run, to]);
  return <>{v.toLocaleString('en-US')}+</>;
}

export default function HeroOverlay({ loaded }) {
  const [r, setR] = useState(0);
  useEffect(() => { const t = setInterval(() => setR((x) => (x + 1) % profile.roles.length), 2400); return () => clearInterval(t); }, []);
  let k = 0;
  return (
    <div className="relative flex h-full flex-col justify-end gap-8 px-5 pb-[max(2rem,env(safe-area-inset-bottom))] md:flex-row md:items-end md:justify-between md:px-12 md:pb-12">
      <div className="max-w-3xl">
        <motion.span initial={{ opacity: 0, y: 16 }} animate={loaded ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, ease, delay: 0.3 }}
          className="glass mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm">
          <i className="h-2 w-2 animate-pulse rounded-full bg-mint" />{profile.status}
        </motion.span>
        <h1 aria-label={profile.name} className="font-display text-[clamp(3.2rem,16vw,5rem)] md:text-[clamp(3.2rem,10vw,8.5rem)] font-extrabold leading-[.9] tracking-tighter">
          {profile.name.split(' ').map((w) => (
            <span key={w} aria-hidden className="mr-[.2em] block overflow-hidden pb-[.08em] md:inline-block">
              {[...w].map((c) => (
                <motion.span key={k} className="inline-block" initial={{ y: '110%' }} animate={loaded ? { y: 0 } : {}}
                  transition={{ duration: 0.9, ease, delay: 0.35 + 0.045 * k++ }}>{c}</motion.span>
              ))}
            </span>
          ))}
        </h1>
        <div className="mt-3 h-9 overflow-hidden font-display text-2xl font-semibold text-mint md:text-3xl" aria-live="off">
          <AnimatePresence mode="wait">
            <motion.div key={r} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -30, opacity: 0 }} transition={{ duration: 0.45, ease }}>
              {profile.roles[r]}
            </motion.div>
          </AnimatePresence>
        </div>
        <motion.p initial={{ opacity: 0 }} animate={loaded ? { opacity: 1 } : {}} transition={{ delay: 1.1, duration: 0.8 }} className="mt-4 hidden max-w-xl text-soft sm:block">{profile.lead}</motion.p>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={loaded ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1.3, duration: 0.7, ease }} className="mt-6 flex flex-wrap gap-3">
          <a className="btn btn-primary" href={profile.resume} target="_blank" rel="noopener noreferrer">Download resume</a>
          <button className="btn btn-ghost" onClick={() => scrollToVh(OFFSETS.work)}>See my work</button>
        </motion.div>
      </div>
      <motion.div initial={{ opacity: 0, x: 30 }} animate={loaded ? { opacity: 1, x: 0 } : {}} transition={{ delay: 1.5, duration: 0.8, ease }} className="glass flex gap-4 rounded-2xl px-4 py-3 md:gap-6 md:px-6 md:py-4">
        {stats.map((s) => (
          <div key={s.label}><b className="block font-display text-2xl font-extrabold tabular-nums md:text-3xl"><Count to={s.n} run={loaded} /></b><span className="text-sm text-soft">{s.label}</span></div>
        ))}
      </motion.div>
    </div>
  );
}
