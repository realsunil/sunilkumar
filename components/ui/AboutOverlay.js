'use client';
import { motion } from 'framer-motion';
import { profile } from '@/data/portfolioData';

const rich = (t) => t.split('**').map((s, i) => (i % 2 ? <b key={i} className="text-white">{s}</b> : s));

export default function AboutOverlay() {
  return (
    <div className="flex h-full items-center justify-center px-5 md:justify-end md:px-12">
      <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ amount: 0.4 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="glass pointer-events-auto w-full max-w-2xl rounded-3xl p-4 md:p-8">
        <div className="flex items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={profile.photo} alt={profile.name} width={80} height={80} className="h-14 w-14 rounded-2xl md:h-20 md:w-20 object-cover ring-1 ring-white/20" />
          <div>
            <h2 className="font-display text-xl font-bold tracking-tight md:text-3xl">Engineering with a creator’s eye.</h2>
            <p className="text-soft">{profile.school}</p>
          </div>
        </div>
        <div className="mt-3 space-y-3 text-sm text-soft md:mt-4 md:text-base">
          {profile.bio.map((p, i) => <p key={i} className={i === 0 ? '' : i === 1 ? 'hidden sm:block' : 'hidden md:block'}>{rich(p)}</p>)}
        </div>
        <div className="mt-5 hidden grid-cols-3 gap-2 md:grid">
          {profile.info.map(([k, v]) => (
            <div key={k} className="rounded-xl border border-white/10 bg-white/5 px-3 py-2">
              <small className="block text-soft">{k}</small><strong className={`block text-sm ${k === 'Status' ? 'text-mint' : ''}`}>{v}</strong>
            </div>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {profile.badges.map((b) => <span key={b} className="tag hidden sm:inline-block">{b}</span>)}
          <a className="btn btn-primary btn-sm ml-auto" href={profile.resume} target="_blank" rel="noopener noreferrer">Download resume</a>
        </div>
      </motion.div>
    </div>
  );
}
