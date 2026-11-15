"use client";

import { MotionConfig } from "framer-motion";

// Honours the visitor's "reduce motion" system setting for all framer-motion animations.
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
