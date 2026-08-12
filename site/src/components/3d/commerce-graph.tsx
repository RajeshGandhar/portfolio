"use client";

/**
 * CommerceGraph — Premium 3D particle constellation for the hero background.
 *
 * Performance-optimized:
 * - meshBasicMaterial on particles (no lighting calc, bloom via HDR colors)
 * - Single EffectComposer pass (Bloom + ChromaticAberration + Vignette)
 * - Pre-allocated Float32Array buffers (zero GC)
 * - InstancedMesh (single draw call for 136 particles)
 */

import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useReducedMotion, type MotionValue } from "framer-motion";
import {
  EffectComposer,
  Bloom,
  ChromaticAberration,
  Vignette,
} from "@react-three/postprocessing";

// ── Config ──────────────────────────────────────────────────
const ACCENT = new THREE.Color("#a8ff3e");

const TIERS = [
  { count: 8, radius: 0.055, spread: [2.2, 1.8, 1.2] as const },
  { count: 28, radius: 0.028, spread: [3.5, 2.6, 1.8] as const },
  { count: 100, radius: 0.014, spread: [5.0, 3.5, 2.5] as const },
];

const TOTAL = TIERS.reduce((s, t) => s + t.count, 0); // 136
const HUB_COUNT = TIERS[0].count;
const MID_END = HUB_COUNT + TIERS[1].count;

// Deterministic hash — same layout every mount
function hash(n: number) {
  return ((Math.sin(n * 127.1 + n * 311.7) * 43758.5453) % 1 + 1) % 1;
}

// ── Particle data (computed once) ───────────────────────────
interface Particle {
  bx: number; by: number; bz: number;
  phase: number;
  speed: number;
  amp: number;
  scale: number;
}

function generateParticles(): Particle[] {
  const out: Particle[] = [];
  let idx = 0;
  const baseRadius = TIERS[2].radius;

  for (const tier of TIERS) {
    const [sx, sy, sz] = tier.spread;
    const scale = tier.radius / baseRadius;

    for (let i = 0; i < tier.count; i++) {
      const s = idx * 7;
      const theta = hash(s + 1) * Math.PI * 2;
      const phi = Math.acos(2 * hash(s + 2) - 1);
      const r = Math.cbrt(hash(s + 3));

      out.push({
        bx: r * sx * Math.sin(phi) * Math.cos(theta),
        by: r * sy * Math.sin(phi) * Math.sin(theta),
        bz: r * sz * Math.cos(phi),
        phase: hash(s + 4) * Math.PI * 2,
        speed: 0.12 + hash(s + 5) * 0.28,
        amp: 0.06 + hash(s + 6) * 0.14,
        scale,
      });
      idx++;
    }
  }
  return out;
}

function generateConnections(particles: Particle[]): [number, number][] {
  const conns: [number, number][] = [];

  for (let i = 0; i < HUB_COUNT; i++) conns.push([i, (i + 1) % HUB_COUNT]);
  conns.push([0, 3], [1, 5], [2, 6], [4, 7]);

  for (let i = 0; i < HUB_COUNT; i++) {
    let bestIdx = HUB_COUNT;
    let bestD = Infinity;
    for (let j = HUB_COUNT; j < MID_END; j++) {
      const dx = particles[i].bx - particles[j].bx;
      const dy = particles[i].by - particles[j].by;
      const dz = particles[i].bz - particles[j].bz;
      const d = dx * dx + dy * dy + dz * dz;
      if (d < bestD) { bestD = d; bestIdx = j; }
    }
    conns.push([i, bestIdx]);
  }

  return conns;
}

// ── Particle Field ─────────────────────────────────────────

interface ParticleFieldProps {
  scrollProgress?: MotionValue<number>;
}

function ParticleField({ scrollProgress }: ParticleFieldProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null!);
  const groupRef = useRef<THREE.Group>(null!);

  const particles = useMemo(() => generateParticles(), []);
  const connections = useMemo(() => generateConnections(particles), [particles]);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const mouse = useRef({ x: 0, y: 0 });

  const currentPos = useMemo(() => new Float32Array(TOTAL * 3), []);
  const lineArr = useMemo(() => new Float32Array(connections.length * 6), [connections]);
  const lineGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(lineArr, 3));
    return g;
  }, [lineArr]);

  const lineMat = useRef<THREE.LineBasicMaterial>(null!);

  // Per-instance HDR colors for bloom hierarchy
  useEffect(() => {
    const m = meshRef.current;
    if (!m) return;
    for (let i = 0; i < TOTAL; i++) {
      const c = new THREE.Color();
      if (i < HUB_COUNT) c.copy(ACCENT).multiplyScalar(2.0);
      else if (i < MID_END) c.copy(ACCENT).multiplyScalar(1.0);
      else c.copy(ACCENT).multiplyScalar(0.5);
      m.setColorAt(i, c);
    }
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, []);

  useEffect(() => () => { lineGeo.dispose(); }, [lineGeo]);

  useFrame(({ clock, pointer }) => {
    const t = clock.elapsedTime;

    const rawScroll = scrollProgress?.get() ?? 0;
    const scrollT = Math.max(0, Math.min(1, (rawScroll - 0.15) / 0.6));
    const spread = 1 + scrollT * 2.5;
    const fade = 1 - scrollT;

    mouse.current.x += (pointer.x * 1.2 - mouse.current.x) * 0.025;
    mouse.current.y += (pointer.y * 1.2 - mouse.current.y) * 0.025;
    const mx = mouse.current.x;
    const my = mouse.current.y;

    groupRef.current.rotation.y = t * 0.05;
    groupRef.current.rotation.x = Math.sin(t * 0.03) * 0.04;

    for (let i = 0; i < TOTAL; i++) {
      const p = particles[i];

      const fx = Math.sin(t * p.speed + p.phase) * p.amp;
      const fy = Math.cos(t * p.speed * 0.7 + p.phase * 1.3) * p.amp;
      const fz = Math.sin(t * p.speed * 0.5 + p.phase * 0.7) * p.amp * 0.6;

      const mi = i < HUB_COUNT ? 0.35 : i < MID_END ? 0.18 : 0.08;

      const x = (p.bx * spread) + fx + mx * mi;
      const y = (p.by * spread) + fy + my * mi;
      const z = (p.bz * spread) + fz;

      currentPos[i * 3] = x;
      currentPos[i * 3 + 1] = y;
      currentPos[i * 3 + 2] = z;

      const s = i < HUB_COUNT
        ? p.scale * (1 + Math.sin(t * 1.2 + p.phase) * 0.25)
        : p.scale;

      dummy.position.set(x, y, z);
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;

    if (lineMat.current) {
      lineMat.current.opacity = 0.07 * fade;
    }

    for (let c = 0; c < connections.length; c++) {
      const [a, b] = connections[c];
      lineArr[c * 6] = currentPos[a * 3];
      lineArr[c * 6 + 1] = currentPos[a * 3 + 1];
      lineArr[c * 6 + 2] = currentPos[a * 3 + 2];
      lineArr[c * 6 + 3] = currentPos[b * 3];
      lineArr[c * 6 + 4] = currentPos[b * 3 + 1];
      lineArr[c * 6 + 5] = currentPos[b * 3 + 2];
    }
    lineGeo.attributes.position.needsUpdate = true;
  });

  return (
    <group ref={groupRef} position={[1, 0, 0]}>
      <instancedMesh ref={meshRef} args={[undefined, undefined, TOTAL]}>
        <sphereGeometry args={[TIERS[2].radius, 8, 8]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </instancedMesh>
      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial ref={lineMat} color={ACCENT} transparent opacity={0.07} toneMapped={false} />
      </lineSegments>
    </group>
  );
}

const CA_OFFSET = new THREE.Vector2(0.0005, 0.0005);

// ── Export ───────────────────────────────────────────────────

interface CommerceGraphProps {
  scrollProgress?: MotionValue<number>;
}

export function CommerceGraph({ scrollProgress }: CommerceGraphProps) {
  const reduce = useReducedMotion();
  if (reduce) return null;

  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      dpr={[1, 1.5]}
    >
      <Suspense fallback={null}>
        <ParticleField scrollProgress={scrollProgress} />
        <Sparkles
          count={40}
          size={1.5}
          speed={0.3}
          color="#a8ff3e"
          opacity={0.4}
          scale={8}
        />
      </Suspense>
      <EffectComposer>
        <Bloom
          intensity={1.5}
          luminanceThreshold={0.2}
          luminanceSmoothing={0.5}
          mipmapBlur
        />
        <ChromaticAberration offset={CA_OFFSET} />
        <Vignette offset={0.3} darkness={0.5} />
      </EffectComposer>
    </Canvas>
  );
}
