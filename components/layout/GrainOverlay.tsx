"use client";

/**
 * Very subtle film-grain + vignette tuned for a light background.
 * Pure CSS/SVG, pointer-events none, sits above everything.
 */
export default function GrainOverlay() {
  return (
    <>
      {/* grain */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[60] opacity-[0.035] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
      {/* soft vignette */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[59]"
        style={{
          background:
            "radial-gradient(120% 120% at 50% 0%, transparent 60%, rgba(0,0,0,0.05) 100%)",
        }}
      />
    </>
  );
}
