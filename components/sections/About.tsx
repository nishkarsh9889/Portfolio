"use client";

import { about, marqueeTech } from "@/lib/data";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import Marquee from "@/components/ui/Marquee";

export default function About() {
  return (
    <section id="about" className="relative pt-28 sm:pt-40">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionLabel num="02">About me</SectionLabel>

        <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-[1fr_1.1fr] md:gap-16">
          {/* left — narrative */}
          <div className="space-y-6">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <p
                  className={
                    i === 0
                      ? "max-w-2xl text-2xl font-medium leading-snug tracking-tight text-text sm:text-3xl"
                      : "max-w-xl text-base leading-relaxed text-muted sm:text-lg"
                  }
                >
                  {p}
                </p>
              </Reveal>
            ))}
          </div>

          {/* right — focus + goal */}
          <div className="md:pt-2">
            <Reveal>
              <p className="eyebrow mb-5">Areas of focus</p>
            </Reveal>
            <ul className="mb-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line sm:grid-cols-2">
              {about.focusAreas.map((area, i) => (
                <Reveal key={area} delay={i * 0.04}>
                  <li className="group relative flex items-center gap-3 bg-bg-elev px-5 py-5 transition-colors hover:bg-accent/[0.06]">
                    <span className="absolute inset-y-0 left-0 w-[2px] scale-y-0 bg-accent transition-transform duration-300 group-hover:scale-y-100" />
                    <span className="font-mono text-xs text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm text-text">{area}</span>
                  </li>
                </Reveal>
              ))}
            </ul>

            <Reveal>
              <div className="rounded-2xl border border-line border-l-[3px] border-l-accent bg-bg-elev p-7">
                <p className="eyebrow mb-3 text-accent">Career goal</p>
                <p className="text-lg leading-relaxed text-text/90">
                  {about.careerGoal}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* tech marquee */}
      <div className="mt-24">
        <Marquee items={marqueeTech} />
      </div>
    </section>
  );
}
