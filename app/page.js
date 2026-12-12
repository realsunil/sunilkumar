'use client';
import { Component, useEffect, useRef, useState } from 'react';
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
class Boundary extends Component {
  state = { e: false };
  static getDerivedStateFromError() { return { e: true }; }
  componentDidCatch() { this.props.onError && this.props.onError(); }
  render() { return this.state.e ? null : this.props.children; }
}
const hasGL = () => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } };

const Scene = dynamic(() => import('@/components/canvas/Scene'), { ssr: false });

export default function Page() {
  const root = useRef(null);
  const [ready, setReady] = useState(false);   // shaders compiled
  const [loaded, setLoaded] = useState(false); // preloader finished
  const [open, setOpen] = useState(null);      // project index in modal
  const [gl, setGl] = useState(true);          // false when WebGL is unavailable: the page still works without 3D
  useEffect(() => { if (!hasGL()) { setGl(false); setReady(true); } }, []);

  useEffect(() => { const t = setTimeout(() => setReady(true), 8000); return () => clearTimeout(t); }, []); // failsafe: never hang on the preloader

  return (
    <>
      <SmoothScroll rootRef={root} locked={!loaded || open !== null} />
      <div className="fixed inset-0 z-0 bg-ink">{gl && <Boundary onError={() => { setGl(false); setReady(true); }}><Scene onReady={() => setReady(true)} onOpen={setOpen} /></Boundary>}</div>
      <Hud loaded={loaded} />
      <main ref={root} className="pointer-events-none relative z-10">
        <section className="sec" style={{ '--h': S.hero }}><HeroOverlay loaded={loaded} /></section>
        <section className="sec" style={{ '--h': S.about }}><AboutOverlay /></section>
        <section className="sec" style={{ '--h': S.work }}><WorkOverlay onOpen={setOpen} /></section>
        <section className="sec" style={{ '--h': S.stack }}><StackOverlay /></section>
        <section className="sec" style={{ '--h': S.contact }}><ContactOverlay /></section>
      </main>
      <ProjectModal index={open} onChange={setOpen} />
      <Preloader ready={ready} onDone={() => setLoaded(true)} />
    </>
  );
}
