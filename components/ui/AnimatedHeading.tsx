"use client";

import { motion, type Variants } from "framer-motion";
import { cn, EASE_OUT } from "@/lib/utils";

type Props = {
  text: string;
  className?: string;
  /** delay between words */
  stagger?: number;
  once?: boolean;
};

/**
 * Word-by-word mask reveal for display headings.
 * Each word slides up from behind an overflow-hidden mask.
 */
export default function AnimatedHeading({
  text,
  className,
  stagger = 0.06,
  once = true,
}: Props) {
  const words = text.split(" ");

  return (
    <motion.h2
      className={cn(className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: "0px 0px -15% 0px" }}
      transition={{ staggerChildren: stagger }}
    >
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="inline-block overflow-hidden align-bottom"
          style={{ paddingBottom: "0.22em", marginBottom: "-0.22em" }}
        >
          <motion.span
            className="inline-block"
            variants={
              {
                hidden: { y: "110%" },
                show: {
                  y: 0,
                  transition: { duration: 0.75, ease: EASE_OUT },
                },
              } satisfies Variants
            }
          >
            {word}
            {i < words.length - 1 && " "}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  );
}
