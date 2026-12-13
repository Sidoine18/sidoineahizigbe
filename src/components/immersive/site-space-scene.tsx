import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { ScenePalette } from './journey-scene';

/** Ambient scroll-driven 3D corridor shared by every page except the home journey. */
function Corridor({ palette, seed }: { palette: ScenePalette; seed: number }) {
  const { camera, invalidate } = useThree();
  const group = useRef<THREE.Group>(null);
  const progress = useRef(0);
  const frames = useMemo(() => Array.from({ length: 14 }, (_, i) => ({
    z: -i * 6, x: (i % 2 ? 1 : -1) * (4 + ((i * 37 + seed) % 3)), rot: (((i * 13 + seed) % 9) - 4) * 0.08, accent: i % 3,
  })), [seed]);
  useEffect(() => {
    const update = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progress.current = Math.min(1, Math.max(0, window.scrollY / max));
      invalidate();
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, [invalidate]);
  useFrame(() => {
    const p = progress.current;
    camera.position.set(Math.sin(p * Math.PI) * 1.5, 1 + p * 0.6, 6 - p * 70);
    camera.lookAt(Math.sin(p * Math.PI) * 0.5, 1, -10 - p * 70);
    if (group.current) group.current.rotation.z = p * 0.25;
  });
  const colors = [palette.copper, palette.cobalt, palette.gray];
  return (
    <>
      <color attach="background" args={[palette.ivory]} />
      <fog attach="fog" args={[palette.ivory, 8, 38]} />
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 6, 4]} intensity={2} color={palette.ivory} />
      <group ref={group}>
        {frames.map((f, i) => (
          <group key={i} position={[f.x, 1, f.z]} rotation={[0, f.rot, f.rot / 2]}>
            <mesh position={[-1.8, 0, 0]}><boxGeometry args={[0.08, 4, 0.08]} /><meshStandardMaterial color={colors[f.accent] ?? palette.copper} metalness={0.6} roughness={0.35} /></mesh>
            <mesh position={[1.8, 0, 0]}><boxGeometry args={[0.08, 4, 0.08]} /><meshStandardMaterial color={colors[f.accent] ?? palette.copper} metalness={0.6} roughness={0.35} /></mesh>
            <mesh position={[0, 2, 0]}><boxGeometry args={[3.68, 0.08, 0.08]} /><meshStandardMaterial color={palette.graphite} metalness={0.4} roughness={0.4} /></mesh>
          </group>
        ))}
      </group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.2, -40]}>
        <planeGeometry args={[60, 120, 30, 60]} />
        <meshBasicMaterial color={palette.gray} wireframe transparent opacity={0.25} />
      </mesh>
    </>
  );
}

export default function SiteSpaceScene({ palette, seed, onFailure }: { palette: ScenePalette; seed: number; onFailure: () => void }) {
  return (
    <Canvas frameloop="demand" dpr={[1, 1.25]} camera={{ fov: 50, near: 0.1, far: 80 }}
      gl={{ antialias: true, powerPreference: 'low-power' }}
      onCreated={({ gl }) => gl.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); onFailure(); })}>
      <Corridor palette={palette} seed={seed} />
    </Canvas>
  );
}
