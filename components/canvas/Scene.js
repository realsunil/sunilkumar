'use client';
import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, Sparkles, PerformanceMonitor } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, ToneMapping } from '@react-three/postprocessing';
import { MathUtils } from 'three';
import HeroArtifact from './HeroArtifact';
import ProjectField from './ProjectField';
import SkillsOrbit from './SkillsOrbit';
import Portal from './Portal';
import { vhNow, camZ, setActive, PANEL_GAP } from '@/lib/scroll';

// Scroll-linked camera + mouse parallax
function Rig({ mobile }) {
  useFrame(({ camera, pointer }, dt) => {
    const z = camZ(vhNow());
    camera.position.z = MathUtils.damp(camera.position.z, z, 3.2, dt);
    camera.position.x = MathUtils.damp(camera.position.x, pointer.x * (mobile ? 0 : 0.5), 2.5, dt);
    camera.position.y = MathUtils.damp(camera.position.y, pointer.y * (mobile ? 0 : 0.3), 2.5, dt);
    camera.lookAt(0, 0, camera.position.z - 10);
    setActive(MathUtils.clamp(Math.round((-camera.position.z - 2) / PANEL_GAP), 0, 8));
  });
  return null;
}

// Reports "ready" from whichever signal comes first: shader pre-compile, 30 rendered frames, or a 3s timeout.
// (Relying on compileAsync alone could hang in production builds.)
function Ready({ onReady }) {
  const { gl, scene, camera } = useThree();
  const done = useRef(false), frames = useRef(0);
  const fire = () => { if (!done.current) { done.current = true; setTimeout(onReady, 300); } };
  useEffect(() => {
    const t = setTimeout(fire, 3000);
    try { (gl.compileAsync ? gl.compileAsync(scene, camera) : Promise.resolve()).then(fire, fire); } catch (e) { fire(); }
    return () => clearTimeout(t);
  }, []); // eslint-disable-line
  useFrame(() => { if (++frames.current === 30) fire(); });
  return null;
}

export default function Scene({ onReady, onOpen }) {
  const [mobile] = useState(() => window.innerWidth < 768 || matchMedia('(pointer: coarse)').matches);
  const [dpr, setDpr] = useState([1, mobile ? 1.25 : 2]);
  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0, 6], fov: mobile ? 60 : 42, near: 0.1, far: 140 }}
      gl={{ antialias: mobile, powerPreference: 'high-performance', alpha: false }}
      onCreated={({ gl }) => gl.domElement.addEventListener('webglcontextlost', (e) => e.preventDefault())}
    >
      <color attach="background" args={['#06141F']} />
      <fog attach="fog" args={['#06141F', 10, mobile ? 30 : 42]} />
      <PerformanceMonitor onDecline={() => setDpr(1)} />
      <Rig mobile={mobile} />

      {/* Studio lighting baked once: coloured strip lights for rim highlights and reflections */}
      <Environment resolution={mobile ? 128 : 256} frames={1}>
        <Lightformer form="rect" intensity={6} color="#7CF2D4" position={[-5, 2, -2]} scale={[8, 1, 1]} rotation-y={Math.PI / 2} />
        <Lightformer form="rect" intensity={5} color="#4C8DFF" position={[5, 3, -3]} scale={[10, 1.5, 1]} rotation-y={-Math.PI / 2} />
        <Lightformer form="ring" intensity={4} color="#ffffff" position={[0, 5, 2]} scale={4} rotation-x={Math.PI / 2} />
        <Lightformer form="rect" intensity={3} color="#22D3EE" position={[0, -3, -4]} scale={[12, 1, 1]} />
      </Environment>
      <directionalLight position={[3, 4, 5]} intensity={0.6} />

      <HeroArtifact mobile={mobile} />
      <ProjectField mobile={mobile} onOpen={onOpen} />
      <SkillsOrbit mobile={mobile} />
      <Portal mobile={mobile} />

      {/* depth particles along the whole camera path */}
      <Sparkles count={mobile ? 45 : 260} scale={[16, 9, 110]} position={[0, 0, -45]} size={3} speed={0.3} color="#aad4ff" opacity={0.7} />

      {!mobile && (
        <EffectComposer multisampling={0} disableNormalPass>
          <Bloom mipmapBloom intensity={0.9} luminanceThreshold={1} luminanceSmoothing={0.2} />
          <Vignette offset={0.3} darkness={0.55} />
          <ToneMapping />
        </EffectComposer>
      )}
      <Ready onReady={onReady} />
    </Canvas>
  );
}
