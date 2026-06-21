"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { experience } from "@/lib/data";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import TechChip from "@/components/ui/TechChip";

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 70%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="pt-28 sm:pt-40">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionLabel num="04">Where I've worked</SectionLabel>
        <Reveal delay={0.05}>
          <h2 className="display-lg mt-6 mb-16">Experience</h2>
        </Reveal>

        <div ref={ref} className="relative pl-8 sm:pl-14">
          {/* timeline track */}
          <div className="absolute left-[3px] top-2 h-full w-px bg-line sm:left-[7px]" />
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute left-[3px] top-2 h-full w-px origin-top bg-accent sm:left-[7px]"
          />

          {experience.map((item, i) => (
            <Reveal key={i} className="relative pb-16 last:pb-0">
              {/* node */}
              <span className="absolute -left-8 top-1.5 flex h-2.5 w-2.5 items-center justify-center sm:-left-[3.25rem]">
                <span className="h-2.5 w-2.5 rounded-full border-2 border-accent bg-bg" />
              </span>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-[200px_1fr] md:gap-10">
                <div>
                  <p className="font-mono text-xs text-accent">{item.period}</p>
                  <p className="mt-1 text-sm text-muted">{item.company}</p>
                </div>

                <div>
                  <h3 className="display-md">{item.role}</h3>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
                    {item.summary}
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {item.points.map((pt) => (
                      <li
                        key={pt}
                        className="group flex items-start gap-3 text-sm text-text/90"
                      >
                        <span className="mt-0.5 shrink-0 font-mono text-xs leading-none text-accent transition-transform duration-200 group-hover:translate-x-1">→</span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.stack.map((t) => (
                      <TechChip key={t} label={t} />
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
