"use client";

/**
 * FloatingShapes — Lightweight floating geometry for the engineering page.
 * Uses meshBasicMaterial (no lighting needed) with HDR colors for bloom glow.
 * Respects prefers-reduced-motion.
 */

import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";
import { useReducedMotion } from "framer-motion";
import { EffectComposer, Bloom } from "@react-three/postprocessing";

function RotatingShape({
  position,
  scale,
  color,
  speed,
  children,
}: {
  position: [number, number, number];
  scale: number;
  color: string;
  speed: number;
  children: React.ReactNode;
}) {
  const ref = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    ref.current.rotation.x = t * speed * 0.3;
    ref.current.rotation.y = t * speed * 0.2;
  });

  return (
    <mesh ref={ref} position={position} scale={scale}>
      {children}
      <meshBasicMaterial
        color={color}
        transparent
        opacity={0.08}
        toneMapped={false}
        wireframe
      />
    </mesh>
  );
}

function Shapes() {
  return (
    <>
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
        <RotatingShape position={[-3, 1.5, -2]} scale={1.2} color="#a8ff3e" speed={0.5}>
          <icosahedronGeometry args={[1, 1]} />
        </RotatingShape>
      </Float>

      <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.4}>
        <RotatingShape position={[3.5, 2, -3]} scale={0.6} color="#39ff8e" speed={0.4}>
          <torusKnotGeometry args={[1, 0.3, 32, 8]} />
        </RotatingShape>
      </Float>

      <Float speed={1.8} rotationIntensity={0.3} floatIntensity={0.5}>
        <RotatingShape position={[0.5, -2, -1.5]} scale={0.8} color="#a8ff3e" speed={0.6}>
          <octahedronGeometry args={[1]} />
        </RotatingShape>
      </Float>

      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.3}>
        <RotatingShape position={[4.5, -0.5, -4]} scale={0.5} color="#60a5fa" speed={0.3}>
          <dodecahedronGeometry args={[1]} />
        </RotatingShape>
      </Float>
    </>
  );
}

export function FloatingShapes() {
  const reduce = useReducedMotion();
  if (reduce) return null;

  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      dpr={[1, 1.5]}
    >
      <Suspense fallback={null}>
        <Shapes />
      </Suspense>
      <EffectComposer>
        <Bloom
          intensity={0.8}
          luminanceThreshold={0.3}
          luminanceSmoothing={0.6}
          mipmapBlur
        />
      </EffectComposer>
    </Canvas>
  );
}
