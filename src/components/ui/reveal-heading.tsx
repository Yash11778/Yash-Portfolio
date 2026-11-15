"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const word = {
  hidden: { y: "115%" },
  show: (i: number) => ({
    y: 0,
    transition: { duration: 0.7, delay: 0.1 + i * 0.09, ease: [0.22, 1, 0.36, 1] },
  }),
};

function Words({ text, offset }: { text: string; offset: number }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom py-[0.12em] -my-[0.12em] mr-[0.22em] last:mr-0">
          <motion.span className="inline-block" variants={word} custom={offset + i}>
            {w}
          </motion.span>
        </span>
      ))}
    </>
  );
}

const accents = {
  // Pale second line (original look).
  gray: "",
  // Second line as a label: black on yellow, or white on black.
  yellow: "bg-neo-yellow text-black",
  black: "bg-black text-white",
};

// Two-line section heading whose words slide up into place when scrolled into view.
export function RevealHeading({
  first,
  second,
  accent = "gray",
}: {
  first: string;
  second: string;
  accent?: keyof typeof accents;
}) {
  const offset = first.split(" ").length;
  return (
    <motion.h2
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
      className="text-6xl sm:text-7xl font-black text-gray-900 dark:text-white leading-[0.9] tracking-tight"
    >
      <span className="block">
        <Words text={first} offset={0} />
      </span>
      {accent === "gray" ? (
        <span className="block text-gray-300 dark:text-gray-700">
          <Words text={second} offset={offset} />
        </span>
      ) : (
        <span className="mt-3 block">
          <span className={cn("inline-block -rotate-1 border-[3px] border-black px-3 pb-2 pt-1 shadow-[5px_5px_0_0_#000]", accents[accent])}>
            <Words text={second} offset={offset} />
          </span>
        </span>
      )}
    </motion.h2>
  );
}
