import { Suspense, useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { TIMELINE_MILESTONES } from '@/data/timeline';
import { sampleJourney } from './journey-model';

export interface JourneyDriver { progress: number }
export interface ScenePalette {
  graphite: string; elevated: string; ivory: string; copper: string; cobalt: string; gray: string;
}
interface SceneProps {
  driver: MutableRefObject<JourneyDriver>;
  palette: ScenePalette;
  onReady: () => void;
  onFailure: () => void;
}

/** CSS tokens are resolved by the caller; materials never own a parallel palette. */
function grainTexture(base: string) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const context = canvas.getContext('2d');
  if (context) {
    context.fillStyle = base;
    context.fillRect(0, 0, 128, 128);
    // Deterministic mineral grain, avoiding random module-side data and texture flicker.
    for (let y = 0; y < 128; y += 2) for (let x = 0; x < 128; x += 2) {
      context.globalAlpha = ((x * 17 + y * 31) % 13) / 120;
      context.fillStyle = base;
      context.globalCompositeOperation = 'screen';
      context.fillRect(x, y, 1, 1);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(12, 30);
  return texture;
}

function dateTexture(period: string, title: string, palette: ScenePalette) {
  const canvas = document.createElement('canvas');
  canvas.width = 768; canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = palette.ivory;
    ctx.fillRect(0, 0, 768, 512);
    ctx.fillStyle = palette.cobalt;
    ctx.fillRect(48, 55, 48, 5);
    ctx.font = '30px monospace';
    ctx.fillText(period.split(' · ')[0] ?? period, 48, 112);
    ctx.fillStyle = palette.graphite;
    ctx.font = 'bold 54px sans-serif';
    const words = title.split(' ');
    let line = ''; let y = 220;
    for (const word of words) {
      if (ctx.measureText(`${line} ${word}`).width > 650 && line) {
        ctx.fillText(line, 48, y); y += 68; line = word;
      } else line = line ? `${line} ${word}` : word;
    }
    ctx.fillText(line, 48, y);
    ctx.fillStyle = palette.copper;
    ctx.font = '23px monospace';
    ctx.fillText('SIDOINE AHIZIGBE / PARCOURS', 48, 458);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function Portrait({ driver, compact, onReady }: { driver: SceneProps['driver']; compact: boolean; onReady: () => void }) {
  const texture = useTexture('/images/hero.jpg');
  const ref = useRef<THREE.Group>(null);
  const ready = useRef(false);
  useFrame(() => {
    if (!ref.current) return;
    const pose = sampleJourney(driver.current.progress, compact).portrait;
    ref.current.position.set(pose.x, pose.y, pose.z);
    ref.current.rotation.y = pose.rotation;
    if (!ready.current) { ready.current = true; onReady(); }
  });
  return (
    <group ref={ref}>
      <mesh position={[0, 0, -0.05]}>
        <boxGeometry args={[3.5, 3.5, 0.12]} />
        <meshStandardMaterial metalness={0.75} roughness={0.27} />
      </mesh>
      <mesh position={[0, 0, 0.025]}>
        <planeGeometry args={[3.4, 3.4]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
    </group>
  );
}

function SpatialDate({ index, palette }: { index: number; palette: ScenePalette }) {
  const milestone = TIMELINE_MILESTONES[index];
  const texture = useMemo(() => milestone ? dateTexture(milestone.period, milestone.title, palette) : null, [milestone, palette]);
  useEffect(() => () => texture?.dispose(), [texture]);
  if (!texture) return null;
  return (
    <group position={[index % 2 === 0 ? 2.4 : -1.3, 1.2, -12 - index * 4.3]} rotation={[0, index % 2 === 0 ? -0.12 : 0.12, 0]}>
      <mesh>
        <boxGeometry args={[3.2, 2.14, 0.12]} />
        <meshStandardMaterial color={palette.elevated} roughness={0.5} metalness={0.4} />
      </mesh>
      <mesh position={[0, 0, 0.065]}>
        <planeGeometry args={[3.12, 2.08]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
      <mesh position={[0, -1.95, 0]}>
        <boxGeometry args={[0.065, 1.8, 0.065]} />
        <meshStandardMaterial color={palette.copper} metalness={0.6} roughness={0.3} />
      </mesh>
    </group>
  );
}

function Architecture({ driver, palette, onReady, onFailure }: SceneProps) {
  const { size, camera, invalidate, gl } = useThree();
  const compact = size.width < 768;
  const slats = useRef<THREE.Group>(null);
  const material = useMemo(() => new THREE.MeshStandardMaterial({ color: palette.copper, roughness: 0.32, metalness: 0.75 }), [palette]);
  const floor = useMemo(() => grainTexture(palette.elevated), [palette]);
  const target = useMemo(() => new THREE.Vector3(), []);
  useEffect(() => () => { material.dispose(); floor.dispose(); }, [material, floor]);
  useEffect(() => {
    const canvas = gl.domElement;
    const fail = (event: Event) => { event.preventDefault(); onFailure(); };
    canvas.addEventListener('webglcontextlost', fail);
    return () => canvas.removeEventListener('webglcontextlost', fail);
  }, [gl, onFailure]);
  useFrame(() => {
    const pose = sampleJourney(driver.current.progress, compact);
    camera.position.set(pose.camera.x, pose.camera.y, pose.camera.z);
    target.set(pose.target.x, pose.target.y, pose.target.z);
    camera.lookAt(target);
    slats.current?.children.forEach((child, i) => {
      const a = pose.unfold;
      child.position.set(THREE.MathUtils.lerp(-0.2, -2.5, a), THREE.MathUtils.lerp(-0.9 + i * 0.25, -1.1, a), THREE.MathUtils.lerp(-1.2, -5 - i * 0.75, a));
      child.rotation.set(0, 0, THREE.MathUtils.lerp(0, Math.PI / 2, a));
      child.scale.set(1, THREE.MathUtils.lerp(1, 1.5, a), 1);
    });
  });
  useEffect(() => { invalidate(); }, [compact, invalidate]);
  return (
    <>
      <color attach="background" args={[palette.graphite]} />
      <fog attach="fog" args={[palette.graphite, 16, 48]} />
      <ambientLight intensity={0.65} />
      <hemisphereLight args={[palette.ivory, palette.graphite, 1.1]} />
      <directionalLight position={[-4, 8, 6]} intensity={3} color={palette.ivory} />
      <pointLight position={[5, 4, -8]} intensity={35} distance={25} color={palette.cobalt} />
      <Environment resolution={128} frames={1}>
        <Lightformer intensity={3} position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={[14, 14, 1]} color={palette.ivory} />
        <Lightformer intensity={2} position={[-6, 2, -8]} rotation-y={Math.PI / 2} scale={[4, 12, 1]} color={palette.copper} />
      </Environment>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.6, -15]}>
        <planeGeometry args={[90, 100]} />
        <meshStandardMaterial map={floor} roughness={0.5} metalness={0.35} />
      </mesh>
      {/* Open architectural portals: a composition with an actual traversable depth. */}
      {[-2.5, -6, -10, -16, -23].map((z, i) => (
        <group key={z} position={[i < 2 ? 1.7 : 0.8, -1.6, z]}>
          <mesh position={[-2.8, 3.2, 0]}><boxGeometry args={[0.28, 6.4, 0.5]} /><meshStandardMaterial color={i % 2 ? palette.elevated : palette.ivory} roughness={0.48} metalness={0.25} /></mesh>
          <mesh position={[2.8, 3.2, 0]}><boxGeometry args={[0.28, 6.4, 0.5]} /><meshStandardMaterial color={i % 2 ? palette.elevated : palette.ivory} roughness={0.48} metalness={0.25} /></mesh>
          <mesh position={[0, 6.3, 0]}><boxGeometry args={[5.8, 0.25, 0.5]} /><meshStandardMaterial color={palette.ivory} roughness={0.48} metalness={0.25} /></mesh>
        </group>
      ))}
      <group ref={slats}>
        {Array.from({ length: 17 }, (_, i) => <mesh key={i} material={material}><boxGeometry args={[0.09, 4.4, 0.09]} /></mesh>)}
      </group>
      <mesh position={[5.5, 0.5, -5]} rotation={[0, -0.3, 0]}>
        <boxGeometry args={[2, 4.2, 0.16]} />
        <meshPhysicalMaterial color={palette.cobalt} transparent opacity={0.38} metalness={0.1} roughness={0.18} />
      </mesh>
      <Suspense fallback={null}><Portrait driver={driver} compact={compact} onReady={onReady} /></Suspense>
      {TIMELINE_MILESTONES.slice(0, 4).map((step, index) => <SpatialDate key={step.chapter} index={index} palette={palette} />)}
    </>
  );
}

export default function JourneyScene(props: SceneProps) {
  return (
    <Canvas frameloop="demand" dpr={[1, 1.35]} camera={{ fov: 42, near: 0.1, far: 100 }} gl={{ antialias: true, alpha: false, powerPreference: 'low-power' }}>
      <Architecture {...props} />
      <InvalidateOnScroll driver={props.driver} />
    </Canvas>
  );
}

function InvalidateOnScroll({ driver }: { driver: SceneProps['driver'] }) {
  const invalidate = useThree((state) => state.invalidate);
  useEffect(() => {
    // GSAP emits updates while scrub catches up; no permanent render loop at rest.
    const repaint = () => invalidate();
    const initial = requestAnimationFrame(repaint);
    document.addEventListener('journey-progress', repaint);
    return () => { cancelAnimationFrame(initial); document.removeEventListener('journey-progress', repaint); };
  }, [invalidate, driver]);
  return null;
}
