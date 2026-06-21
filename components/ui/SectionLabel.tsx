"use client";

import Reveal from "./Reveal";

/**
 * Editorial section header: "(03) — What I've built"
 */
export default function SectionLabel({
  num,
  children,
}: {
  num: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal>
      <div className="flex items-center gap-3 eyebrow">
        <span className="text-accent">({num})</span>
        <span className="h-px w-8 bg-line" />
        <span>{children}</span>
      </div>
    </Reveal>
  );
}
