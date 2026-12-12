'use client';
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { DoubleSide } from 'three';
import { clamp01 } from '@/lib/scroll';

// The end-of-journey contact portal: chrome, glass and emissive rings
export default function Portal({ mobile }) {
  const g = useRef(), rings = useRef([]);
  useFrame(({ camera, clock }, dt) => {
    const r = clamp01((-camera.position.z - 68) / 12);
    g.current.visible = r > 0.01;
    if (!g.current.visible) return;
    g.current.scale.setScalar((1 - Math.pow(1 - r, 3)) * (mobile ? 0.75 : 1));
    rings.current.forEach((m, i) => {
      if (!m) return;
      m.rotation.z += dt * (0.2 + i * 0.15) * (i % 2 ? -1 : 1);
      m.rotation.x = Math.sin(clock.elapsedTime * 0.4 + i) * 0.25;
    });
  });
  return (
    <group ref={g} position={[0, 0, -90]}>
      <mesh ref={(el) => (rings.current[0] = el)}>
        <torusGeometry args={[2.9, 0.05, 32, 200]} />
        <meshPhysicalMaterial color="#cfe6ff" metalness={1} roughness={0.15} envMapIntensity={2} />
      </mesh>
      <mesh ref={(el) => (rings.current[1] = el)}>
        <torusGeometry args={[2.3, 0.07, 32, 200]} />
        <meshPhysicalMaterial color="#9fd0ff" transparent opacity={0.35} roughness={0.05} clearcoat={1} envMapIntensity={2} />
      </mesh>
      <mesh ref={(el) => (rings.current[2] = el)}>
        <torusGeometry args={[1.7, 0.025, 16, 200]} />
        <meshBasicMaterial color="#7CF2D4" toneMapped={false} />
      </mesh>
      <mesh>
        <circleGeometry args={[1.5, 64]} />
        <meshBasicMaterial color="#22D3EE" transparent opacity={0.08} side={DoubleSide} toneMapped={false} />
      </mesh>
    </group>
  );
}
