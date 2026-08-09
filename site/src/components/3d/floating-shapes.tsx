"use client";

/**
 * FloatingShapes — Abstract floating geometry for the engineering page background.
 *
 * Uses drei's Float for gentle bobbing and MeshDistortMaterial for organic deformation.
 * Lighter bloom than the hero constellation.
 * Respects prefers-reduced-motion.
 */

import { Canvas } from "@react-three/fiber";
import { Float, MeshDistortMaterial, MeshWobbleMaterial } from "@react-three/drei";
import { Suspense } from "react";
import { useReducedMotion } from "framer-motion";
import { EffectComposer, Bloom } from "@react-three/postprocessing";

function Shapes() {
  return (
    <>
      {/* Large organic sphere — center-left */}
      <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.6}>
        <mesh position={[-3, 1.5, -2]} scale={1.2}>
          <icosahedronGeometry args={[1, 4]} />
          <MeshDistortMaterial
            color="#a8ff3e"
            emissive="#a8ff3e"
            emissiveIntensity={0.15}
            roughness={0.6}
            metalness={0.2}
            transparent
            opacity={0.08}
            distort={0.3}
            speed={1.5}
          />
        </mesh>
      </Float>

      {/* Torus knot — upper right */}
      <Float speed={1.2} rotationIntensity={0.6} floatIntensity={0.4}>
        <mesh position={[3.5, 2, -3]} scale={0.6}>
          <torusKnotGeometry args={[1, 0.3, 64, 16]} />
          <MeshWobbleMaterial
            color="#39ff8e"
            emissive="#39ff8e"
            emissiveIntensity={0.1}
            transparent
            opacity={0.06}
            factor={0.3}
            speed={0.8}
          />
        </mesh>
      </Float>

      {/* Octahedron — lower center */}
      <Float speed={1.8} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh position={[0.5, -2, -1.5]} scale={0.8}>
          <octahedronGeometry args={[1]} />
          <MeshDistortMaterial
            color="#a8ff3e"
            emissive="#a8ff3e"
            emissiveIntensity={0.12}
            roughness={0.7}
            metalness={0.1}
            transparent
            opacity={0.07}
            distort={0.2}
            speed={2}
          />
        </mesh>
      </Float>

      {/* Small dodecahedron — far right */}
      <Float speed={2} rotationIntensity={0.8} floatIntensity={0.3}>
        <mesh position={[4.5, -0.5, -4]} scale={0.5}>
          <dodecahedronGeometry args={[1]} />
          <meshStandardMaterial
            color="#60a5fa"
            emissive="#60a5fa"
            emissiveIntensity={0.1}
            transparent
            opacity={0.06}
            roughness={0.5}
          />
        </mesh>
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
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={0.2} />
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
