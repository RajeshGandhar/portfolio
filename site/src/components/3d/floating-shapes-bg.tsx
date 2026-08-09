"use client";

import dynamic from "next/dynamic";

const FloatingShapes = dynamic(
  () => import("@/components/3d/floating-shapes").then((m) => ({ default: m.FloatingShapes })),
  { ssr: false }
);

export function FloatingShapesBg() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
      <FloatingShapes />
    </div>
  );
}
