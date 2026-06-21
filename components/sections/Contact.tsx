"use client";

import { useEffect, useState } from "react";
import { contact, site } from "@/lib/data";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import AnimatedHeading from "@/components/ui/AnimatedHeading";
import MagneticButton from "@/components/ui/MagneticButton";

const links = [
  { label: "GitHub", href: contact.github, num: "01" },
  { label: "LinkedIn", href: contact.linkedin, num: "02" },
  { label: "Résumé", href: contact.resume, num: "03" },
];

export default function Contact() {
  const [year, setYear] = useState("");
  useEffect(() => setYear(String(new Date().getFullYear())), []);

  return (
    <section
      id="contact"
      className="relative mt-28 pt-20 pb-10 sm:mt-40 sm:pt-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionLabel num="05">Get in touch</SectionLabel>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_1fr]">
          {/* headline + email CTA */}
          <div>
            <AnimatedHeading
              text={contact.headline}
              className="display-lg max-w-3xl text-balance"
            />
            <Reveal delay={0.1}>
              <p className="mt-7 max-w-lg text-base leading-relaxed text-muted">
                {contact.blurb}
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <MagneticButton href={`mailto:${contact.email}`} className="mt-9">
                <span className="group inline-flex items-center gap-2 rounded-full bg-text px-5 py-3 text-sm text-bg sm:gap-3 sm:px-7 sm:py-4 sm:text-base">
                  <span className="break-all">{contact.email}</span>
                  <span className="shrink-0 transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </MagneticButton>
            </Reveal>
          </div>

          {/* social / asset links */}
          <div className="lg:pt-4">
            <Reveal>
              <p className="eyebrow mb-2">Elsewhere</p>
            </Reveal>
            <ul>
              {links.map((l, i) => (
                <Reveal key={l.label} delay={i * 0.06}>
                  <li>
                    <a
                      href={l.href}
                      target={l.href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        l.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="group relative flex items-center justify-between border-b border-line py-6"
                    >
                      <span className="absolute inset-y-0 left-0 w-[2px] scale-y-0 bg-accent transition-transform duration-300 group-hover:scale-y-100" />
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-faint">
                          {l.num}
                        </span>
                        <span className="display-md transition-colors group-hover:text-text">
                          {l.label}
                        </span>
                      </span>
                      <span className="text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-text">
                        ↗
                      </span>
                    </a>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>

        {/* footer */}
        <footer className="mt-24 flex flex-col gap-4 border-t border-line pt-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}.
          </p>
          <p className="font-mono text-xs text-faint">
            {site.role} — {site.location}
          </p>
        </footer>
      </div>
    </section>
  );
}
