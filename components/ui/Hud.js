'use client';
import { motion } from 'framer-motion';
import { OFFSETS, scrollToVh } from '@/lib/scroll';
import { profile } from '@/data/portfolioData';

const links = [['About', 'about'], ['Work', 'work'], ['Stack', 'stack'], ['Experience', 'experience'], ['Contact', 'contact']];

export default function Hud({ loaded }) {
  return (
    <>
      <div className="fixed left-0 top-0 z-50 h-[2px] w-full origin-left bg-gradient-to-r from-accent via-cyan to-mint" style={{ transform: 'scaleX(var(--p,0))' }} />
      <motion.header
        initial={{ opacity: 0, y: -20 }} animate={loaded ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.5 }}
        className="glass fixed left-1/2 top-4 z-40 flex w-[min(1100px,92%)] -translate-x-1/2 items-center justify-between rounded-full py-2 pl-6 pr-2"
      >
        <button onClick={() => scrollToVh(OFFSETS.home)} className="font-display text-2xl font-extrabold tracking-tight" aria-label="Back to top">SK</button>
        <nav className="hidden gap-1 md:flex" aria-label="Main">
          {links.map(([l, k]) => (
            <button key={k} onClick={() => scrollToVh(OFFSETS[k])} className="rounded-full px-4 py-2 text-soft transition hover:bg-white/10 hover:text-white">{l}</button>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={() => scrollToVh(OFFSETS.contact)} className="rounded-full px-3 py-2 text-soft md:hidden">Contact</button>
          <a className="btn btn-primary btn-sm" href={profile.resume} target="_blank" rel="noopener noreferrer">Resume</a>
        </div>
      </motion.header>
    </>
  );
}
