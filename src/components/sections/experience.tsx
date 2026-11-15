"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { Briefcase, GraduationCap, Calendar } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { RevealHeading } from "@/components/ui/reveal-heading";
import { SectionDecor } from "@/components/ui/section-decor";

const experiences: {
  type: string;
  title: string;
  org: string;
  period: string;
  status: string;
  statusStyle: string;
  accent: string;
  image: string;
  desc: string;
  tags: string[];
}[] = [
  {
    type: "work",
    title: "Co-Founder & Full-Stack Dev",
    org: "Daemons Build",
    period: "Jan 2026 – Present",
    status: "Co-Founder",
    statusStyle: "bg-violet-50 dark:bg-violet-950/50 text-violet-700 dark:text-violet-400 border border-violet-200 dark:border-violet-800/60",
    accent: "bg-violet-400",
    image: "/assets/experience/daemons.webp",
    desc: "Co-founded a product studio. Full product lifecycle from system design to client delivery, team leadership.",
    tags: ["Next.js", "Node.js", "MongoDB", "SaaS"],
  },
  {
    type: "work",
    title: "Developer Intern",
    org: "Barodynamics Pvt. Ltd.",
    period: "Jan 2026 – Present",
    status: "Intern",
    statusStyle: "bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800/60",
    accent: "bg-blue-400",
    image: "/assets/experience/barodynamics.webp",
    desc: "Built full-stack SaaS platforms across Automotive, Real Estate & FinTech sectors.",
    tags: ["React.js", "Node.js", "MongoDB", "Cloud"],
  },
  {
    type: "work",
    title: "Frontend & Integration Lead",
    org: "Win Capital Funds",
    period: "Mar 2026 – Sep 2026",
    status: "Intern",
    statusStyle: "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60",
    accent: "bg-emerald-400",
    image: "/assets/experience/wincapital.webp",
    desc: "Trading dashboard UI, TradingView charts integration, real-time market feeds & NLP pipeline coordination.",
    tags: ["React.js", "TradingView", "NLP", "Real-time"],
  },
  {
    type: "work",
    title: "AI/ML Intern",
    org: "Matverse Vision Pvt. Ltd.",
    period: "Mar 2026 – Sep 2026",
    status: "Intern",
    statusStyle: "bg-cyan-50 dark:bg-cyan-950/50 text-cyan-700 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-800/60",
    accent: "bg-cyan-400",
    image: "/assets/experience/matverse.webp",
    desc: "Engineered a 7-stage AI irrigation advisory system for smallholder farmers integrating CHIRPS, ERA5, SMAP, Random Forests, and PINNs. Delivered real-time predictive alerts with 97.1% accuracy, 98.9% precision, and a 0.984 F1-score.",
    tags: ["AI", "Random Forests", "Machine Learning"],
  },
  {
    type: "work",
    title: "Web Development Intern",
    org: "Trust Fintech",
    period: "Jun 2025 – Jan 2026",
    status: "Hybrid",
    statusStyle: "bg-orange-50 dark:bg-orange-950/50 text-orange-700 dark:text-orange-400 border border-orange-200 dark:border-orange-800/60",
    accent: "bg-orange-400",
    image: "/assets/experience/trustfintech.webp",
    desc: "Built 5+ responsive UI components, improved frontend performance ~30%, integrated REST APIs.",
    tags: ["React.js", "REST APIs", "Performance"],
  },
  {
    type: "education",
    title: "B.Tech CS & Business Systems",
    org: "SVPCET Nagpur",
    period: "Aug 2023 – May 2027",
    status: "CGPA 8.82",
    statusStyle: "bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/60",
    accent: "bg-amber-400",
    image: "/assets/experience/svpcet.webp",
    desc: "Top performer with CGPA 8.82. Core subjects: DSA, AI, DBMS, Software Engineering, Computer Networks.",
    tags: ["DSA", "AI", "DBMS", "Software Engineering"],
  }
];

export default function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 75%", "end 60%"] });
  const lineProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });

  return (
    <section id="experience" className="relative w-full py-28 px-4 bg-gray-50">
      <SectionDecor />
      <div className="relative container mx-auto max-w-5xl">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="text-xs font-bold tracking-[0.25em] text-gray-400 uppercase">02 — Experience</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>
          <RevealHeading first="Where I've" second="Worked" />
        </motion.div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative">
          <div className="absolute left-[4px] top-0 bottom-0 w-[3px] rounded-full bg-gray-200" />
          <motion.div
            style={{ scaleY: lineProgress }}
            className="absolute left-[4px] top-0 bottom-0 w-[3px] rounded-full origin-top bg-gray-900"
          />

          <div className="space-y-5 pl-6 sm:pl-10">
            {experiences.map((exp, i) => {
              const Icon = exp.type === "education" ? GraduationCap : Briefcase;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  className="relative group"
                >
                  {/* Timeline dot */}
                  <div className="absolute -left-[26px] sm:-left-[42px] top-6 w-4 h-4 rounded-full bg-gray-900 border-[3px] border-gray-50 transition-transform duration-300 group-hover:scale-125" />

                  {/* Card */}
                  <div className="relative overflow-hidden bg-white dark:bg-[#111] rounded-2xl border border-gray-200 p-5 sm:p-8 shadow-sm hover:-translate-y-1 hover:shadow-xl hover:border-gray-300 transition-all duration-300">
                    {/* Themed background — behind the text on desktop */}
                    <div className="pointer-events-none absolute inset-0 hidden lg:block opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                      <Image
                        src={exp.image}
                        alt=""
                        fill
                        sizes="960px"
                        className="select-none object-cover object-right origin-right grayscale transition-[filter,transform] duration-700 group-hover:grayscale-0 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/30 via-45% to-transparent to-60%" />
                    </div>

                    {/* Themed banner — above the text on phones and tablets */}
                    <div className="pointer-events-none relative lg:hidden -mx-5 -mt-5 sm:-mx-8 sm:-mt-8 mb-3 sm:mb-5 h-24 sm:h-44 overflow-hidden border-b border-gray-200">
                      <Image
                        src={exp.image}
                        alt=""
                        fill
                        sizes="100vw"
                        className="select-none object-cover object-right origin-right scale-[1.3] sm:scale-100 grayscale opacity-80"
                      />
                    </div>

                    {/* Accent top bar that reveals on hover */}
                    <motion.div
                      className="absolute top-0 left-0 right-0 h-0.5 origin-left bg-gray-900"
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.3 }}
                    />

                    <div className="relative flex items-start gap-3 mb-3 sm:mb-4">
                      <div className="hidden sm:block mt-0.5 p-2 rounded-lg bg-white border border-gray-200 dark:bg-gray-800 shrink-0">
                        <Icon className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-snug">{exp.title}</h3>
                        <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 mt-0.5">{exp.org}</p>
                        <div className="flex items-center gap-2 flex-wrap mt-2">
                          <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-gray-900 text-white">
                            {exp.status}
                          </span>
                          <span className="text-xs text-gray-500 flex items-center gap-1 whitespace-nowrap">
                            <Calendar className="w-3 h-3" />{exp.period}
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="relative text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-3 sm:mb-4 sm:ml-11 lg:max-w-[54%]">{exp.desc}</p>

                    <div className="relative flex flex-wrap gap-2 sm:ml-11 lg:max-w-[54%]">
                      {exp.tags.map(tag => (
                        <span key={tag} className="px-2.5 py-1 text-xs font-medium bg-white border border-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-lg">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
