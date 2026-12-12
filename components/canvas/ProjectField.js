'use client';
import { Suspense, useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, useVideoTexture } from '@react-three/drei';
import * as THREE from 'three';
import { projects } from '@/data/portfolioData';
import { scroll, vhNow, smooth, PANEL_GAP, PANEL_START } from '@/lib/scroll';

function wrap(ctx, text, x, y, maxW, lh, maxLines) {
  const words = text.split(' '); let line = '', n = 0;
  for (const w of words) {
    const t = line ? line + ' ' + w : w;
    if (ctx.measureText(t).width > maxW && line) {
      if (++n >= maxLines) { ctx.fillText(line + '…', x, y); return; }
      ctx.fillText(line, x, y); y += lh; line = w;
    } else line = t;
  }
  ctx.fillText(line, x, y);
}

function drawCard(ctx, p) {
  const W = 1024, H = 640;
  const bg = ctx.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#0E2539'); bg.addColorStop(1, '#071722');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  const gl = ctx.createRadialGradient(W * 0.85, H * 0.1, 10, W * 0.85, H * 0.1, 520);
  gl.addColorStop(0, 'rgba(76,141,255,.45)'); gl.addColorStop(1, 'rgba(76,141,255,0)');
  ctx.fillStyle = gl; ctx.fillRect(0, 0, W, H);
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#7CF2D4'; ctx.font = '600 30px Figtree, sans-serif'; ctx.fillText(p.category, 64, 60);
  let fs = 92; ctx.font = `700 ${fs}px "Bricolage Grotesque", sans-serif`;
  while (ctx.measureText(p.title).width > W - 128 && fs > 44) { fs -= 4; ctx.font = `700 ${fs}px "Bricolage Grotesque", sans-serif`; }
  ctx.fillStyle = '#EAF6FF'; ctx.fillText(p.title, 64, 112);
  ctx.fillStyle = '#BFD6E6'; ctx.font = '600 36px Figtree, sans-serif'; ctx.fillText(p.subtitle, 64, 112 + fs + 14);
  ctx.fillStyle = 'rgba(191,214,230,.82)'; ctx.font = '500 30px Figtree, sans-serif';
  wrap(ctx, p.description, 64, 112 + fs + 78, W - 128, 42, 3);
  ctx.font = '600 26px Figtree, sans-serif'; let x = 64; const y = H - 104;
  for (const t of p.tags) {
    const w = ctx.measureText(t).width + 40;
    if (x + w > W - 40) break;
    ctx.strokeStyle = 'rgba(255,255,255,.32)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(x, y, w, 52, 26); ctx.stroke();
    ctx.fillStyle = '#EAF6FF'; ctx.fillText(t, x + 20, y + 11); x += w + 14;
  }
}

function useCardTexture(p) {
  const [tex, setTex] = useState(null);
  useEffect(() => {
    let dead = false, t;
    (async () => {
      try { await document.fonts.load('700 64px "Bricolage Grotesque"'); await document.fonts.load('500 30px Figtree'); } catch (e) {}
      const c = document.createElement('canvas'); c.width = 1024; c.height = 640;
      drawCard(c.getContext('2d'), p);
      t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = matchMedia('(pointer: coarse)').matches ? 4 : 8; // desktop keeps full sharpness
      if (!dead) setTex(t);
    })();
    return () => { dead = true; t && t.dispose(); };
  }, [p]);
  return tex;
}

function VideoMat({ url }) {
  const map = useVideoTexture(url, { muted: true, loop: true, start: true, crossOrigin: 'anonymous' });
  return <meshBasicMaterial map={map} toneMapped={false} />;
}

function Panel({ p, i, mobile, onOpen }) {
  const g = useRef(), hover = useRef(false), tilt = useRef({ x: 0, y: 0 });
  const tex = useCardTexture(p);
  const side = i % 2 ? -1 : 1, x = side * (mobile ? 0.75 : 2.5), y = (i % 3 - 1) * 0.35 + (mobile ? 0.55 : 0), z = PANEL_START - i * PANEL_GAP;
  const base = mobile ? 0.62 : 1;
  useFrame(({ camera, clock }, dt) => {
    const reveal = smooth(110, 200, vhNow());
    const near = reveal > 0.01 && Math.abs(camera.position.z - z) < 30;
    g.current.visible = near;
    if (!near) return;
    const a = scroll.active === i ? 1.06 : 1;
    g.current.scale.setScalar(THREE.MathUtils.damp(g.current.scale.x, base * a * reveal, 6, dt));
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, hover.current ? tilt.current.x : 0, 8, dt);
    g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, -side * 0.18 + (hover.current ? tilt.current.y : 0), 8, dt);
    g.current.position.y = y + Math.sin(clock.elapsedTime * 0.8 + i) * 0.06;
  });
  return (
    <group ref={g} position={[x, y, z]} scale={base}>
      <mesh position={[0, 0, -0.08]}>
        <planeGeometry args={[3.7, 2.5]} />
        <meshBasicMaterial color="#4C8DFF" transparent opacity={0.12} toneMapped={false} />
      </mesh>
      <RoundedBox args={[3.4, 2.2, 0.1]} radius={0.07} smoothness={4}>
        {mobile ? (
          <meshStandardMaterial color="#9fd0ff" transparent opacity={0.22} roughness={0.1} metalness={0.3} envMapIntensity={1.5} />
        ) : (
          <meshPhysicalMaterial color="#9fd0ff" transparent opacity={0.22} roughness={0.08} metalness={0.2} clearcoat={1} clearcoatRoughness={0.05} envMapIntensity={2} />
        )}
      </RoundedBox>
      <mesh
        position={[0, 0, 0.056]}
        onPointerOver={() => { hover.current = true; document.body.style.cursor = 'pointer'; }}
        onPointerOut={() => { hover.current = false; document.body.style.cursor = ''; }}
        onPointerMove={(e) => { tilt.current = { x: -(e.uv.y - 0.5) * 0.5, y: (e.uv.x - 0.5) * 0.5 }; }}
        onClick={(e) => { e.stopPropagation(); onOpen(i); }}
      >
        <planeGeometry args={[3.2, 2]} />
        {p.preview ? (
          <Suspense fallback={<meshBasicMaterial color="#10293D" />}><VideoMat url={p.preview} /></Suspense>
        ) : (
          <meshBasicMaterial key={tex ? 'map' : 'blank'} map={tex} color={tex ? '#ffffff' : '#10293D'} toneMapped={false} />
        )}
      </mesh>
    </group>
  );
}

export default function ProjectField({ mobile, onOpen }) {
  return <group>{projects.map((p, i) => <Panel key={p.title} p={p} i={i} mobile={mobile} onOpen={onOpen} />)}</group>;
}
