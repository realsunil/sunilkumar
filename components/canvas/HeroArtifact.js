'use client';
import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Billboard, Float, MeshTransmissionMaterial, RoundedBox, Text } from '@react-three/drei';
import * as THREE from 'three';
import { vhNow, smooth } from '@/lib/scroll';

const CODE = [
  "const { Client } = require('discord.js');",
  "const client = new Client({ intents: 3 });",
  "",
  "client.once('ready', () => {",
  "  console.log('Aurora bots online: 99.9% uptime');",
  "});",
  "",
  "client.on('interactionCreate', async (i) => {",
  "  if (!i.isChatInputCommand()) return;",
  "  await i.reply('Hello from Aurora Club');",
  "});",
  "",
  "app.get('/api/projects', (req, res) => {",
  "  res.json(projects); // 9 shipped",
  "});",
  "// ship fast, keep the uptime",
];
const KW = /\b(const|require|new|async|await|if|return|app|client)\b/g;

// Syntax-highlighted code painted once; scrolled on the GPU by animating texture.offset
function makeCodeTexture() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 1280;
  const x = c.getContext('2d');
  x.fillStyle = '#071722'; x.fillRect(0, 0, 1024, 1280);
  x.font = '500 28px Consolas, "Courier New", monospace'; x.textBaseline = 'top';
  for (let copy = 0; copy < 2; copy++) CODE.forEach((line, i) => {
    const y = copy * 640 + i * 40 + 6; let px = 40;
    if (line.trim().startsWith('//')) { x.fillStyle = '#5b7a90'; x.fillText(line, px, y); return; }
    line.split(/('[^']*'|\b\d+\b)/g).forEach((seg) => {
      if (!seg) return;
      const isStr = seg[0] === "'", isNum = /^\d+$/.test(seg);
      if (isStr) { x.fillStyle = '#7CF2D4'; x.fillText(seg, px, y); px += x.measureText(seg).width; return; }
      if (isNum) { x.fillStyle = '#FDE68A'; x.fillText(seg, px, y); px += x.measureText(seg).width; return; }
      let last = 0, m; KW.lastIndex = 0;
      while ((m = KW.exec(seg))) {
        const pre = seg.slice(last, m.index); x.fillStyle = '#EAF6FF'; x.fillText(pre, px, y); px += x.measureText(pre).width;
        x.fillStyle = '#4C8DFF'; x.fillText(m[0], px, y); px += x.measureText(m[0]).width; last = m.index + m[0].length;
      }
      const rest = seg.slice(last); x.fillStyle = '#EAF6FF'; x.fillText(rest, px, y); px += x.measureText(rest).width;
    });
  });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 0.5); t.anisotropy = 8;
  return t;
}

const TILES = ['Node.js', 'React', 'Discord.js', 'MongoDB'];

// Floating developer workstation: glass monitor with live-scrolling code, glowing keyboard, orbiting stack tiles.
export default function HeroArtifact({ mobile }) {
  const g = useRef(), rig = useRef(), orbit = useRef(), glass = useRef(), keys = useRef();
  const prev = useRef({ x: 0, y: 0, v: 0 });
  const code = useMemo(makeCodeTexture, []);

  useEffect(() => {
    const m = new THREE.Matrix4(); let n = 0;
    for (let r = 0; r < 4; r++) for (let c = 0; c < 14; c++) {
      m.makeTranslation((c - 6.5) * 0.17, 0.04, (r - 1.5) * 0.17); keys.current.setMatrixAt(n++, m);
    }
    keys.current.instanceMatrix.needsUpdate = true;
    return () => code.dispose();
  }, [code]);

  useFrame(({ pointer, clock }, dt) => {
    const vh = vhNow(), s = 1 - smooth(130, 200, vh);
    g.current.visible = s > 0.01;
    if (!g.current.visible) return;
    g.current.scale.setScalar(s * (mobile ? 0.6 : 1));
    g.current.position.x = mobile ? 0 : 1.5 - 3.9 * smooth(0, 100, vh); // right of the name, then glides left for About
    g.current.position.y = mobile ? 1.1 : 0.1;
    const t = clock.elapsedTime;
    rig.current.rotation.y = THREE.MathUtils.damp(rig.current.rotation.y, pointer.x * 0.4 - 0.25 + Math.sin(t * 0.3) * 0.08, 3, dt);
    rig.current.rotation.x = THREE.MathUtils.damp(rig.current.rotation.x, -pointer.y * 0.2, 3, dt);
    orbit.current.rotation.y = t * 0.25;
    code.offset.y = -((t * 0.035) % 0.5); // scrolling code, GPU only
    const p = prev.current, speed = Math.hypot(pointer.x - p.x, pointer.y - p.y) / Math.max(dt, 0.001);
    p.x = pointer.x; p.y = pointer.y; p.v = THREE.MathUtils.damp(p.v, Math.min(speed, 3), 4, dt);
    if (glass.current) glass.current.distortion = 0.04 + p.v * 0.3; // cursor-driven refraction
  });

  return (
    <group ref={g}>
      <Float speed={1.3} rotationIntensity={0.1} floatIntensity={0.5}>
        <group ref={rig}>
          {/* monitor */}
          <RoundedBox args={[3.3, 2.1, 0.09]} radius={0.07} smoothness={4}>
            <meshPhysicalMaterial color="#0b1620" metalness={0.9} roughness={0.25} clearcoat={1} envMapIntensity={1.8} />
          </RoundedBox>
          <mesh position={[0, 0, 0.051]}>
            <planeGeometry args={[3.1, 1.94]} />
            <meshBasicMaterial map={code} toneMapped={false} />
          </mesh>
          <mesh position={[0, 0, 0.09]}>
            <planeGeometry args={[3.1, 1.94]} />
            {mobile ? (
              <meshPhysicalMaterial transparent opacity={0.08} roughness={0} clearcoat={1} envMapIntensity={2} />
            ) : (
              <MeshTransmissionMaterial ref={glass} samples={4} resolution={256} thickness={0.05} roughness={0} ior={1.1}
                chromaticAberration={0.04} distortion={0.05} distortionScale={0.5} temporalDistortion={0.1} />
            )}
          </mesh>
          {/* keyboard */}
          <group position={[0, -1.55, 0.75]} rotation-x={0.12}>
            <RoundedBox args={[2.6, 0.07, 0.95]} radius={0.03} smoothness={3}>
              <meshPhysicalMaterial color="#0b1620" metalness={1} roughness={0.2} envMapIntensity={1.8} />
            </RoundedBox>
            <instancedMesh ref={keys} args={[null, null, 56]}>
              <boxGeometry args={[0.14, 0.05, 0.14]} />
              <meshStandardMaterial color="#10293D" metalness={0.6} roughness={0.3} />
            </instancedMesh>
            <mesh position={[0, -0.045, 0]} rotation-x={-Math.PI / 2}>
              <planeGeometry args={[2.7, 1.05]} />
              <meshBasicMaterial color="#7CF2D4" transparent opacity={0.55} toneMapped={false} />
            </mesh>
          </group>
        </group>
      </Float>
      {/* orbiting stack tiles */}
      <group ref={orbit}>
        {TILES.map((name, i) => {
          const a = (i / TILES.length) * Math.PI * 2, r = 2.9;
          return (
            <group key={name} position={[Math.cos(a) * r, Math.sin(i * 1.7) * 0.9, Math.sin(a) * r]}>
              <RoundedBox args={[0.9, 0.42, 0.08]} radius={0.06} smoothness={3}>
                <meshPhysicalMaterial color="#9fd0ff" transparent opacity={0.3} roughness={0.05} metalness={0.2} clearcoat={1} envMapIntensity={2} />
              </RoundedBox>
              <Billboard><Text fontSize={0.15} color="#EAF6FF" position={[0, 0, 0.1]} anchorX="center" anchorY="middle">{name}</Text></Billboard>
            </group>
          );
        })}
      </group>
      <pointLight position={[0, -1, 2.5]} color="#7CF2D4" intensity={12} distance={8} />
      <pointLight position={[-3, 2, 2]} color="#4C8DFF" intensity={18} distance={9} />
    </group>
  );
}