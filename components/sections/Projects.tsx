"use client";

import { projects, type Project } from "@/lib/data";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import TechChip from "@/components/ui/TechChip";
import ProjectDiagram from "@/components/ui/ProjectDiagram";

function DetailList({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div>
      <p className="eyebrow mb-4">{title}</p>
      <ul className="space-y-px overflow-hidden rounded-xl border border-line">
        {items.map((item, i) => (
          <Reveal key={item} delay={i * 0.03}>
            <li className="group relative flex items-start gap-3 bg-bg-elev px-4 py-3.5 text-sm text-text/90">
              <span className="absolute inset-y-0 left-0 w-[2px] scale-y-0 bg-accent transition-transform duration-300 group-hover:scale-y-100" />
              <span className="mt-0.5 shrink-0 font-mono text-xs leading-none text-accent transition-transform duration-200 group-hover:translate-x-1">→</span>
              {item}
            </li>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}

function ProjectBlock({ project }: { project: Project }) {
  return (
    <article className="border-t border-line py-16 first:border-t-0 sm:py-24">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-[1fr_1.15fr] md:gap-16">
        {/* sticky left — clean text identity */}
        <div className="md:sticky md:top-28 md:h-fit">
          <Reveal>
            <span className="font-mono text-sm text-faint">
              / {project.index}
            </span>
            <p className="eyebrow mt-4 text-accent">{project.tag}</p>
            <h3 className="display-lg mt-3">{project.title}</h3>
            <p className="mt-5 text-base leading-relaxed text-muted">
              {project.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {project.stack.map((t) => (
                <TechChip key={t} label={t} />
              ))}
            </div>
          </Reveal>
        </div>

        {/* scrolling right — diagram anchors it, then content */}
        <div className="space-y-10">
          <Reveal>
            <div className="rounded-2xl border border-line bg-bg-elev p-6">
              <ProjectDiagram
                variant={project.diagram}
                labels={project.nodes ?? project.stack.slice(0, 4)}
                hub={project.hub}
                source={project.source}
              />
            </div>
          </Reveal>

          <Reveal>
            <p className="eyebrow mb-3">Problem solved</p>
            <p className="text-base leading-relaxed text-muted">
              {project.problem}
            </p>
          </Reveal>

          <DetailList
            title={project.responsibilities ? "Responsibilities" : "Key features"}
            items={project.features}
          />

          <DetailList title="Architecture highlights" items={project.architecture} />

          {project.contributions && (
            <DetailList title="Key contributions" items={project.contributions} />
          )}

          <DetailList title="Key learnings" items={project.learnings} />
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="work" className="pt-28 sm:pt-40">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel num="03">Selected work</SectionLabel>
            <Reveal delay={0.05}>
              <h2 className="display-lg mt-6">What I've built</h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-sm text-muted md:text-right">
              Production backend systems — designed for scale, resilience,
              and real enterprise use.
            </p>
          </Reveal>
        </div>

        <div className="mt-14">
          {projects.map((p) => (
            <ProjectBlock key={p.index} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
