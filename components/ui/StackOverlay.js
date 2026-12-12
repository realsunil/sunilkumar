'use client';
import { motion } from 'framer-motion';
import { skills, skillColors, techs, experience, certs } from '@/data/portfolioData';

const fade = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { amount: 0.3 }, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } };

export default function StackOverlay() {
  return (
    <>
      <div className="flex screen flex-col justify-between px-5 pb-8 pt-24 md:px-12 md:pb-12">
        <motion.h2 {...fade} className="font-display text-2xl font-bold tracking-tight md:text-5xl">The tools I build with.</motion.h2>
        <motion.div {...fade} className="glass pointer-events-auto max-w-xl rounded-2xl p-5">
          <ul className="space-y-2">
            {Object.entries(skills).map(([cat, list]) => (
              <li key={cat} className="flex gap-3 text-sm">
                <i className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: skillColors[cat], boxShadow: `0 0 12px ${skillColors[cat]}` }} />
                <span><b>{cat}</b> <span className="text-soft">{list.map((s) => s[0]).join(', ')}</span></span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-1.5">{techs.map((t) => <span key={t} className="tag">{t}</span>)}</div>
        </motion.div>
      </div>
      <div className="flex screen flex-col justify-between px-5 pb-8 pt-24 md:px-12 md:pb-12">
        <motion.h2 {...fade} className="font-display text-2xl font-bold tracking-tight md:text-5xl">Where I’ve worked and learned.</motion.h2>
        <div>
          <div className="grid gap-3 md:grid-cols-2">
            {experience.map((e) => (
              <motion.article key={e.role} {...fade} className="glass pointer-events-auto rounded-2xl p-4 md:p-5">
                <h3 className="font-display text-lg md:text-xl font-bold">{e.role}</h3>
                <div className="text-sm text-mint">{e.date}</div>
                <div className="mb-2 text-sm text-soft">{e.org}</div>
                <ul className="list-disc space-y-1 pl-5 text-xs text-soft md:text-sm">{e.points.map((p, i) => <li key={i} className={i === 0 ? '' : i === 1 ? 'hidden sm:list-item' : 'hidden lg:list-item'}>{p}</li>)}</ul>
              </motion.article>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-3">
            {certs.map(([a, b]) => <div key={a} className="glass rounded-xl px-3 py-1.5 text-xs md:px-4 md:py-2 md:text-sm">{a}<small className="ml-2 text-soft">{b}</small></div>)}
          </div>
        </div>
      </div>
    </>
  );
}
