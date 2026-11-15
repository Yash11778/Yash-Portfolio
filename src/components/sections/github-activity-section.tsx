"use client";

import { motion } from "framer-motion";
import { GitHubActivity } from "@/components/visualizations/github-activity";
import { RevealHeading } from "@/components/ui/reveal-heading";
import { SectionDecor } from "@/components/ui/section-decor";

export default function GitHubActivitySection() {
  return (
    <section id="github" className="relative w-full py-28 px-4 bg-white dark:bg-[#0a0a0a]">
      <SectionDecor />
      <div className="relative mx-auto w-full max-w-[1400px] sm:px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="text-xs font-bold tracking-[0.25em] text-gray-400 uppercase">04 — GitHub</span>
            <div className="flex-1 h-px bg-gray-100 dark:bg-gray-800" />
          </div>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <RevealHeading first="Code" second="Activity" />
            <p className="max-w-md text-base leading-relaxed text-gray-500 lg:text-right">
              Hackathon builds, client work and side projects. The numbers and the calendar below update live from my GitHub profile.
            </p>
          </div>
        </motion.div>

        <GitHubActivity username="Yash11778" />
      </div>
    </section>
  );
}
