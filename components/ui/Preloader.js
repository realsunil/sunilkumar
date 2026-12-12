'use client';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// 0–100% counter. Eases toward 92% on its own, then finishes once the 3D scene reports ready.
export default function Preloader({ ready, onDone }) {
  const [n, setN] = useState(0);
  const [show, setShow] = useState(true);
  const readyRef = useRef(ready);
  readyRef.current = ready;

  useEffect(() => {
    const t0 = performance.now(); let cur = 0, raf;
    const loop = (t) => {
      const target = readyRef.current ? 100 : Math.min(92, 92 * (1 - Math.exp(-(t - t0) / 1400)));
      cur += (target - cur) * 0.08;
      if (readyRef.current && cur > 99.4) cur = 100;
      setN(Math.round(cur));
      if (cur >= 100) { setTimeout(() => { onDone(); setShow(false); }, 300); return; }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []); // eslint-disable-line

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.9, ease: [0.77, 0, 0.18, 1] } }}
          role="status" aria-label={`Loading ${n} percent`}
        >
          <div className="font-display text-[clamp(6rem,24vw,16rem)] font-extrabold leading-none tracking-tighter tabular-nums bg-gradient-to-br from-accent to-cyan bg-clip-text text-transparent">{n}</div>
          <div className="mt-2 text-lg text-soft">Sunil Kumar</div>
          <div className="mt-8 h-px w-48 overflow-hidden bg-white/10"><div className="h-full bg-mint" style={{ width: `${n}%` }} /></div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
