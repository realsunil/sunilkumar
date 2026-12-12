'use client';
import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { SECTIONS_VH as S } from '@/lib/scroll';
import SmoothScroll from '@/components/ui/SmoothScroll';
import Preloader from '@/components/ui/Preloader';
import Hud from '@/components/ui/Hud';
import HeroOverlay from '@/components/ui/HeroOverlay';
import AboutOverlay from '@/components/ui/AboutOverlay';
import WorkOverlay from '@/components/ui/WorkOverlay';
import StackOverlay from '@/components/ui/StackOverlay';
import ContactOverlay from '@/components/ui/ContactOverlay';
import ProjectModal from '@/components/ui/ProjectModal';

// WebGL is client-only
const Scene = dynamic(() => import('@/components/canvas/Scene'), { ssr: false });

export default function Page() {
  const root = useRef(null);
  const [ready, setReady] = useState(false);   // shaders compiled
  const [loaded, setLoaded] = useState(false); // preloader finished
  const [open, setOpen] = useState(null);      // project index in modal

  useEffect(() => { const t = setTimeout(() => setReady(true), 8000); return () => clearTimeout(t); }, []); // failsafe: never hang on the preloader

  return (
    <>
      <SmoothScroll rootRef={root} locked={!loaded || open !== null} />
      <div className="fixed inset-0 z-0"><Scene onReady={() => setReady(true)} onOpen={setOpen} /></div>
      <Hud loaded={loaded} />
      <main ref={root} className="pointer-events-none relative z-10">
        <section style={{ height: `${S.hero}vh` }}><HeroOverlay loaded={loaded} /></section>
        <section style={{ height: `${S.about}vh` }}><AboutOverlay /></section>
        <section style={{ height: `${S.work}vh` }}><WorkOverlay onOpen={setOpen} /></section>
        <section style={{ height: `${S.stack}vh` }}><StackOverlay /></section>
        <section style={{ height: `${S.contact}vh` }}><ContactOverlay /></section>
      </main>
      <ProjectModal index={open} onChange={setOpen} />
      <Preloader ready={ready} onDone={() => setLoaded(true)} />
    </>
  );
}
