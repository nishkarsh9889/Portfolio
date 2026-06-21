"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { EASE_INOUT } from "@/lib/utils";

// Exact greeting sequence + order (matches the reference).
const greetings = [
  "Hello",
  "Bonjour",
  "Ciao",
  "Olà",
  "やあ",
  "Hallå",
  "Guten tag",
  "नमस्ते",
];

const COLOR = "#141516";

const slideUp: Variants = {
  initial: { y: 0 },
  exit: { y: "-100vh", transition: { duration: 0.8, ease: EASE_INOUT, delay: 0.2 } },
};

const fade: Variants = {
  initial: { opacity: 0 },
  enter: { opacity: 0.75, transition: { duration: 1, delay: 0.2 } },
};

export default function Preloader() {
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState(false);
  const [dim, setDim] = useState({ w: 0, h: 0 });

  useEffect(() => {
    setDim({ w: window.innerWidth, h: window.innerHeight });
  }, []);

  // cycle words: first lingers ~1s, then flips every 150ms
  useEffect(() => {
    if (index === greetings.length - 1) return;
    const t = setTimeout(() => setIndex(index + 1), index === 0 ? 1000 : 150);
    return () => clearTimeout(t);
  }, [index]);

  // dismiss after a fixed 2s (quick fade for reduced-motion)
  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const t = setTimeout(() => setDone(true), reduce ? 400 : 2000);
    return () => clearTimeout(t);
  }, []);

  // lock scroll while visible
  useEffect(() => {
    document.body.style.overflow = done ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [done]);

  const { w, h } = dim;
  const curvePath = `M0 0 L${w} 0 L${w} ${h} Q${w / 2} ${h + 300} 0 ${h} L0 0`;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          variants={slideUp}
          initial="initial"
          exit="exit"
          className="fixed left-0 top-0 z-[100] flex items-center justify-center overflow-hidden"
          style={{ width: "100vw", height: "100svh", backgroundColor: COLOR }}
        >
          {w > 0 && (
            <>
              <motion.p
                variants={fade}
                initial="initial"
                animate="enter"
                dir="auto"
                className="absolute z-[1] flex items-center font-display font-medium text-white"
                style={{ fontSize: "clamp(1.8rem, 6vw, 3rem)" }}
              >
                {greetings[index]}
              </motion.p>

              <svg
                className="absolute left-0 top-0 w-full"
                style={{ height: "calc(100% + 300px)" }}
              >
                <path d={curvePath} fill={COLOR} />
              </svg>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
