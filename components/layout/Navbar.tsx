"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { nav, site } from "@/lib/data";
import { useSmoothScroll } from "./SmoothScroll";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const { scrollTo } = useSmoothScroll();
  const [active, setActive] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // scroll-spy
  useEffect(() => {
    const sections = nav
      .map((n) => document.getElementById(n.id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    scrollTo(`#${id}`);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[padding,background,border] duration-500",
          scrolled
            ? "py-3 bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] backdrop-blur-md border-b border-line"
            : "py-5 bg-transparent border-b border-transparent"
        )}
      >
        <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-5 sm:px-8">
          <button
            onClick={() => go("home")}
            className="font-display text-lg font-semibold tracking-tight"
          >
            <span className="text-accent font-mono mr-1.5">/</span>
            {site.name.split(" ")[0]}
            <span className="text-faint">.</span>
          </button>

          {/* desktop links */}
          <ul className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => go(item.id)}
                  className="group relative flex items-center rounded-full px-4 py-2 text-sm transition-colors"
                >
                  <span
                    className={cn(
                      "text-[0.9rem] font-medium tracking-wide transition-colors",
                      active === item.id
                        ? "text-text"
                        : "text-muted group-hover:text-text"
                    )}
                  >
                    {item.label}
                  </span>
                  {active === item.id && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full"
                      style={{ background: "var(--accent-soft)" }}
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <button
              onClick={() => go("contact")}
              className="rounded-full bg-text px-5 py-2 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
            >
              Get in touch
            </button>
          </div>

          {/* mobile toggle */}
          <button
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
          >
            <span
              className={cn(
                "h-px w-6 bg-text transition-transform duration-300",
                open && "translate-y-[3.5px] rotate-45"
              )}
            />
            <span
              className={cn(
                "h-px w-6 bg-text transition-transform duration-300",
                open && "-translate-y-[3.5px] -rotate-45"
              )}
            />
          </button>
        </nav>
      </header>

      {/* mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-center bg-bg px-7 md:hidden"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
          >
            <ul className="space-y-2">
              {nav.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <button
                    onClick={() => go(item.id)}
                    className="flex w-full items-baseline gap-4 border-b border-line-soft py-4 text-left"
                  >
                    <span className="font-mono text-xs text-faint">
                      {item.num}
                    </span>
                    <span className="display-md">{item.label}</span>
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
