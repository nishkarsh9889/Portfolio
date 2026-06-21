import { clsx, type ClassValue } from "clsx";
import type { Easing } from "framer-motion";

/** Merge class names conditionally. */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/** Shared cubic-bezier easings (typed as tuples for framer-motion). */
export const EASE_OUT: Easing = [0.22, 1, 0.36, 1];
export const EASE_INOUT: Easing = [0.76, 0, 0.24, 1];
