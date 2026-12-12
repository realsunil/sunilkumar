'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { profile, socials } from '@/data/portfolioData';

export default function ContactOverlay() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 2200); }
    catch { location.href = `mailto:${profile.email}`; }
  };
  return (
    <div className="flex h-full flex-col items-center justify-center px-5">
      <motion.div initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ amount: 0.4 }} transition={{ duration: 0.7 }}
        className="glass pointer-events-auto w-full max-w-2xl overflow-hidden rounded-3xl">
        <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">
          <i className="h-3 w-3 rounded-full bg-[#ff5f57]" /><i className="h-3 w-3 rounded-full bg-[#febc2e]" /><i className="h-3 w-3 rounded-full bg-[#28c840]" />
          <span className="ml-2 text-sm text-soft">contact — {profile.email}</span>
        </div>
        <div className="p-6 md:p-8">
          <h2 className="font-display text-3xl font-extrabold tracking-tight md:text-5xl">Let’s build something great.</h2>
          <p className="mt-3 text-soft">{profile.contactLine}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button className="btn btn-primary" onClick={copy} aria-live="polite">{copied ? 'Email copied' : `Copy ${profile.email}`}</button>
            <a className="btn btn-ghost" href={`mailto:${profile.email}`}>Send an email</a>
            <a className="btn btn-ghost" href={profile.resume} target="_blank" rel="noopener noreferrer">View resume</a>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {socials.map(([n, h]) => <a key={n} className="tag transition hover:border-mint hover:text-white" href={h} target="_blank" rel="noopener noreferrer">{n} ↗</a>)}
          </div>
        </div>
      </motion.div>
      <p className="mt-6 text-sm text-soft">© 2026 {profile.name}. Designed and built by hand.</p>
    </div>
  );
}
