"use client";

import { Fragment } from "react";

/**
 * Infinite, CSS-animated marquee of tech keywords.
 * Duplicated track for a seamless loop.
 */
export default function Marquee({ items }: { items: readonly string[] }) {
  return (
    <div className="relative flex overflow-hidden border-y border-line py-5 select-none">
      {/* edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-bg to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-bg to-transparent" />

      {[0, 1].map((track) => (
        <div
          key={track}
          aria-hidden={track === 1}
          className="marquee-track flex shrink-0 items-center"
        >
          {items.map((item, i) => (
            <Fragment key={`${track}-${i}`}>
              <span className="font-display text-2xl md:text-4xl tracking-tight whitespace-nowrap px-6 text-text">
                {item}
              </span>
              <span className="text-accent text-xl">✳</span>
            </Fragment>
          ))}
        </div>
      ))}
    </div>
  );
}
