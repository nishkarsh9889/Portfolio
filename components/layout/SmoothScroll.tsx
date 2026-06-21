"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import Lenis from "lenis";

type LenisCtx = {
  scrollTo: (target: string | number | HTMLElement) => void;
};

const SmoothScrollContext = createContext<LenisCtx>({ scrollTo: () => {} });

export const useSmoothScroll = () => useContext(SmoothScrollContext);

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const [ctx, setCtx] = useState<LenisCtx>({ scrollTo: () => {} });

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setCtx({
        scrollTo: (target) => {
          if (typeof target === "string") {
            document
              .querySelector(target)
              ?.scrollIntoView({ behavior: "auto" });
          } else if (typeof target === "number") {
            window.scrollTo(0, target);
          } else {
            target.scrollIntoView({ behavior: "auto" });
          }
        },
      });
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    setCtx({
      scrollTo: (target) =>
        lenis.scrollTo(target, { offset: 0, duration: 1.4 }),
    });

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return (
    <SmoothScrollContext.Provider value={ctx}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
