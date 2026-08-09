"use client";

/**
 * EngineeringStats — animated stat cards for the /engineering page.
 * Receives computed counts from the Server Component as props,
 * wraps them with FadeInStagger + GSAP CountUp.
 */

import { FadeInStagger, FadeInItem } from "@/components/ui/animate";
import { CountUp } from "@/components/ui/count-up";

interface Stat {
  label: string;
  value: number;
  color: string;
}

export function EngineeringStats({ stats }: { stats: Stat[] }) {
  return (
    <FadeInStagger as="div" className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl">
      {stats.map((stat) => (
        <FadeInItem key={stat.label} className="glass rounded-xl p-4 text-center">
          <CountUp
            to={stat.value}
            className="text-2xl font-bold font-mono mb-1 block tabular-nums"
            style={{ color: stat.color }}
          />
          <div className="text-xs text-[#4a5568] font-mono">{stat.label}</div>
        </FadeInItem>
      ))}
    </FadeInStagger>
  );
}
