"use client";

import { stats } from "@/lib/data";
import Reveal from "@/components/ui/Reveal";
import CountUp from "@/components/ui/CountUp";

export default function Stats() {
  return (
    <section className="pt-24 sm:pt-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-line sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="group relative h-full bg-bg-elev p-7 transition-colors hover:bg-accent/[0.03] sm:p-8">
                <span className="absolute inset-y-0 left-0 w-[2px] scale-y-0 bg-accent transition-transform duration-300 group-hover:scale-y-100" />
                <div className="flex h-14 items-end font-display tracking-tight sm:h-16">
                  {s.display ? (
                    <span className="text-3xl sm:text-4xl">{s.display}</span>
                  ) : (
                    <span className="text-5xl sm:text-6xl">
                      <CountUp value={s.value} suffix={s.suffix} />
                    </span>
                  )}
                </div>
                <p className="mt-4 text-sm font-medium text-text">{s.label}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {s.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
