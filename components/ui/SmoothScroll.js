'use client';
import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scroll } from '@/lib/scroll';

gsap.registerPlugin(ScrollTrigger);

// Lenis smooth scroll driven by GSAP's ticker; ScrollTrigger publishes progress for the 3D camera.
export default function SmoothScroll({ rootRef, locked }) {
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const touch = matchMedia('(pointer: coarse)').matches;
    const lenis = reduce || touch ? null : new Lenis({ lerp: 0.085, wheelMultiplier: 0.9 });
    scroll.lenis = lenis;
    lenis?.on('scroll', ScrollTrigger.update);
    const tick = (t) => lenis?.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const st = ScrollTrigger.create({
      trigger: rootRef.current, start: 'top top', end: 'bottom bottom',
      onUpdate: (s) => { scroll.p = s.progress; document.documentElement.style.setProperty('--p', s.progress); },
    });
    return () => { st.kill(); gsap.ticker.remove(tick); lenis?.destroy(); scroll.lenis = null; };
  }, [rootRef]);

  useEffect(() => {
    document.documentElement.style.overflow = locked ? 'hidden' : '';
    scroll.lenis && (locked ? scroll.lenis.stop() : scroll.lenis.start());
  }, [locked]);
  return null;
}
