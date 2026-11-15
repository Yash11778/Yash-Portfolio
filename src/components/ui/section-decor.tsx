"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

// Quiet section backdrop: a faint grid plus a few outlined shapes in the side margins
// that drift as the section scrolls past. Neutral on purpose — no colour fills.
export function SectionDecor({ flip = false }: { flip?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const slow = useTransform(scrollYProgress, [0, 1], [70, -70]);
  const fast = useTransform(scrollYProgress, [0, 1], [150, -150]);
  const spin = useTransform(scrollYProgress, [0, 1], [-20, 40]);
  const near = flip ? "left-[3%]" : "right-[3%]";
  const far = flip ? "right-[3%]" : "left-[3%]";

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 neo-grid opacity-[0.14] [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)]" />
      <motion.div style={{ y: slow, rotate: spin }} className={cn("absolute top-28 hidden h-12 w-12 border-2 border-gray-300 2xl:block", near)} />
      <motion.div style={{ y: fast }} className={cn("absolute top-[45%] hidden h-3 w-3 rounded-full bg-gray-300 2xl:block", far)} />
      <motion.div style={{ y: slow }} className={cn("absolute bottom-32 hidden h-9 w-9 rounded-full border-2 border-gray-300 2xl:block", near)} />
    </div>
  );
}
