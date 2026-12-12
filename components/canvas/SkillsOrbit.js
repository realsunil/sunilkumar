'use client';
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Billboard, Text } from '@react-three/drei';
import { skills, skillColors } from '@/data/portfolioData';
import { clamp01 } from '@/lib/scroll';

const RADII = [2.6, 3.6, 4.6];

function Ring({ cat, list, idx, spin, mobile }) {
  const R = RADII[idx], color = skillColors[cat];
  return (
    <group rotation={[(idx - 1) * 0.45, 0, idx * 0.3]}>
      <mesh rotation-x={Math.PI / 2}>
        <torusGeometry args={[R, 0.006, 8, 160]} />
        <meshBasicMaterial color={color} transparent opacity={0.5} toneMapped={false} />
      </mesh>
      <group ref={(el) => (spin.current[idx] = el)}>
        {list.map(([name, v], k) => {
          const a = (k / list.length) * Math.PI * 2, r = 0.18 + (v / 100) * 0.2;
          return (
            <group key={name} position={[Math.cos(a) * R, 0, Math.sin(a) * R]}>
              <mesh>
                <sphereGeometry args={mobile ? [r, 20, 20] : [r, 48, 48]} />
                {mobile ? (
                  <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} roughness={0.2} metalness={0.1} />
                ) : (
                  <meshPhysicalMaterial color={color} emissive={color} emissiveIntensity={0.35} roughness={0.05} metalness={0.1} clearcoat={1} envMapIntensity={2} />
                )}
              </mesh>
              <Billboard position={[0, r + 0.3, 0]}>
                <Text fontSize={0.22} color="#EAF6FF" outlineWidth={0.012} outlineColor="#06141F" anchorX="center">{name}</Text>
                <Text fontSize={0.15} color={color} position={[0, -0.24, 0]} anchorX="center">{v}%</Text>
              </Billboard>
            </group>
          );
        })}
      </group>
    </group>
  );
}

export default function SkillsOrbit({ mobile }) {
  const g = useRef(), spin = useRef([]);
  useFrame(({ camera, clock }, dt) => {
    const r = clamp01((-camera.position.z - 44) / 12);
    g.current.visible = r > 0.01;
    if (!g.current.visible) return;
    g.current.scale.setScalar((1 - Math.pow(1 - r, 3)) * (mobile ? 0.62 : 1));
    spin.current.forEach((s, i) => { if (s) s.rotation.y += dt * (0.18 + i * 0.07) * (i % 2 ? -1 : 1); });
    g.current.rotation.y = Math.sin(clock.elapsedTime * 0.2) * 0.15;
  });
  return (
    <group ref={g} position={[0, 0, -66]} rotation={[0.35, 0, -0.12]}>
      <mesh>
        <icosahedronGeometry args={[0.5, 2]} />
        <meshStandardMaterial color="#7CF2D4" emissive="#7CF2D4" emissiveIntensity={2.5} toneMapped={false} />
      </mesh>
      {Object.entries(skills).map(([cat, list], i) => <Ring key={cat} cat={cat} list={list} idx={i} spin={spin} mobile={mobile} />)}
    </group>
  );
}
