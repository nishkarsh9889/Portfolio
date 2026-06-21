"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import { hero } from "@/lib/data";
import MagneticButton from "@/components/ui/MagneticButton";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";
import { EASE_OUT } from "@/lib/utils";

const lineVariants: Variants = {
  hidden: { y: "115%" },
  show: (i: number) => ({
    y: 0,
    transition: { duration: 0.9, delay: 0.15 + i * 0.09, ease: EASE_OUT },
  }),
};

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const nameLines = ["Nishkarsh", "Singh"];

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-svh flex-col justify-between overflow-hidden px-5 pt-32 pb-10 sm:px-8"
    >
      {/* faint backdrop word */}
      <motion.div
        aria-hidden
        style={{ y }}
        className="pointer-events-none absolute -right-10 top-1/3 select-none font-display text-[24vw] font-bold leading-none text-text/[0.03]"
      >
        backend
      </motion.div>

      {/* top row */}
      <motion.div
        style={{ opacity }}
        className="mx-auto flex w-full max-w-[1400px] items-start justify-between gap-6"
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="eyebrow max-w-[14rem] leading-relaxed"
        >
          <span className="text-accent">●</span> Available for backend roles
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.8 }}
          className="hidden max-w-xs text-right text-sm text-muted sm:block"
        >
          {hero.tagline}
        </motion.p>
      </motion.div>

      {/* center — name */}
      <motion.div
        style={{ y, opacity }}
        className="mx-auto w-full max-w-[1400px]"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="mb-3 font-mono text-base text-muted"
        >
          {hero.greeting}
        </motion.p>
        <h1 className="display-xl">
          {nameLines.map((line, i) => (
            <span
              key={line}
              className="block overflow-hidden"
              style={{ paddingBottom: "0.22em", marginBottom: "-0.16em" }}
            >
              <motion.span
                className="block"
                custom={i}
                variants={lineVariants}
                initial="hidden"
                animate="show"
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-5 font-display text-xl text-muted sm:text-2xl"
        >
          {hero.role}
        </motion.p>
      </motion.div>

      {/* bottom row */}
      <motion.div
        style={{ opacity }}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0, duration: 0.9 }}
        className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-end gap-8 md:grid-cols-[1.4fr_1fr]"
      >
        <p className="max-w-xl text-balance text-base leading-relaxed text-muted sm:text-lg">
          {hero.description}
        </p>
        <div className="flex flex-wrap items-center gap-3 md:justify-end">
          <MagneticButton onClick={() => scrollTo("#work")}>
            <span className="rounded-full bg-text px-6 py-3 text-sm text-bg">
              View my work
            </span>
          </MagneticButton>
          <MagneticButton onClick={() => scrollTo("#contact")}>
            <span className="rounded-full border border-line px-6 py-3 text-sm transition-all duration-300 hover:bg-[#141516] hover:border-[#141516] hover:text-white">
              Contact
            </span>
          </MagneticButton>
        </div>
      </motion.div>

      {/* scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="mx-auto mt-10 flex w-full max-w-[1400px] items-center gap-2 font-mono text-xs text-faint"
      >
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          ↓
        </motion.span>
        Scroll to explore
      </motion.div>
    </section>
  );
}
