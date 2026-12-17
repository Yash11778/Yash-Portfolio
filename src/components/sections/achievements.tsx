"use client";

import { motion, useMotionValue, useSpring, useInView } from "framer-motion";
import { Trophy, Star, Zap, Globe, Award, Cpu, Medal, Crown, Users, Mic, Megaphone, ArrowRight, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { useRef, useEffect } from "react";
import Link from "next/link";
import { certifications } from "@/data/certifications";
import { RevealHeading } from "@/components/ui/reveal-heading";
import { SectionDecor } from "@/components/ui/section-decor";

const bigStats = [
  { value: 35,   suffix: "+",  label: "Hackathons & Competitions",      color: "text-amber-500" },
  { value: 5,    suffix: "×",  label: "1st Place Wins",  color: "text-violet-500" },
  { value: 97,   suffix: "",   label: "Cloud Badges",    color: "text-blue-500" },
  { value: 3,    suffix: "",   label: "Copyrights Filed", color: "text-emerald-500" },
];

const hackathons = [
  { event: "IIT Kharagpur KDSH 2025", result: "Top 20 / 9,913+ teams",  icon: Trophy, level: "prestige" },
  { event: "HackWise — IIM Indore",   result: "National Finalist",      icon: Star,   level: "prestige" },
  { event: "ETHGlobal 2025",          result: "Selected",               icon: Globe,  level: "prestige" },
  { event: "NASA Space Apps",          result: "2nd Prize",              icon: Medal,  level: "prestige" },
  { event: "PCEMS 2026 — VNIT Nagpur", result: "SkillPilot Research Paper Presented", icon: FileText, level: "research" },
  { event: "GraphRAG Inference Hackathon", result: "1st Prize",          icon: Cpu,    level: "notable"  },
  { event: "Shardeum Bounty",          result: "1st Prize",              icon: Cpu,    level: "notable"  },
  { event: "WebVenture 2025",          result: "1st Prize",              icon: Award,  level: "local"    },
  { event: "Raisoni Tech 2025",        result: "1st Prize",              icon: Trophy, level: "local"    },
  { event: "Idea Cube, SVPCET",        result: "1st Prize",              icon: Trophy, level: "local"    },
  { event: "HackIndia 2025",          result: "Regional Finalist",      icon: Globe,  level: "notable"  },
  { event: "Stellar Ragnarok",         result: "3rd Prize",              icon: Zap,    level: "notable"  },
  { event: "SIH Expo 2024",           result: "3rd Prize",              icon: Star,   level: "notable"  },
  { event: "Navikshaa Dev Battle",     result: "4th + Job Offer",        icon: Award,  level: "local"    },
];

const leadership = [
  { role: "Technical Head",   org: "HackronyX 2025",    detail: "3500+ Participants", icon: Crown },
  { role: "Technical Mentor", org: "HackgenX National", detail: "AI · Full-Stack",    icon: Users },
  { role: "Guest Speaker",    org: "ViBha, Daryapur",   detail: "AI & Society",       icon: Mic },
];

const leadershipStats = [
  { value: "3500+", label: "Participants led" },
  { value: "2",     label: "National hackathons" },
  { value: "1",     label: "Public talk" },
];

const featuredCerts = certifications.filter((c) => c.featured);

function AnimatedCounter({ target, suffix, color }: { target: number; suffix: string; color: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, { stiffness: 55, damping: 18 });

  useEffect(() => {
    if (inView) motionVal.set(target);
  }, [inView, target, motionVal]);

  useEffect(() => {
    return spring.on("change", v => {
      if (ref.current) ref.current.textContent = Math.floor(v).toLocaleString() + suffix;
    });
  }, [spring, suffix]);

  return <span ref={ref} className={cn("font-black tabular-nums", color)}>0{suffix}</span>;
}

export default function AchievementsSection() {
  return (
    <section id="achievements" className="relative w-full py-28 pb-36 md:pb-28 px-4 bg-white dark:bg-[#0a0a0a]">
      <SectionDecor flip />
      <div className="relative mx-auto w-full max-w-[1400px] sm:px-4">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="text-xs font-bold tracking-[0.25em] text-gray-400 uppercase">03 — Achievements</span>
            <div className="flex-1 h-px bg-gray-100 dark:bg-gray-800" />
          </div>
          <RevealHeading first="Recognition" second="& Awards" />
        </motion.div>

        {/* Giant stat counters */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-gray-200 border border-gray-200 rounded-2xl overflow-hidden shadow-sm mb-16">
          {bigStats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-5 sm:p-7 xl:p-8 flex flex-col gap-2 sm:gap-3 min-w-0 hover:bg-gray-50 transition-colors"
            >
              <span className="h-1 w-8 rounded-full bg-neo-yellow" />
              <div className="text-4xl sm:text-5xl xl:text-6xl leading-none">
                <AnimatedCounter target={s.value} suffix={s.suffix} color="text-gray-900" />
              </div>
              <div className="text-xs text-gray-500 font-semibold uppercase tracking-wide">{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Competitions */}
        <div className="mb-14">
          <div className="flex items-center gap-4 mb-6">
            <p className="text-xs font-bold tracking-[0.25em] text-gray-400 uppercase shrink-0">Competitions & Research</p>
            <div className="flex-1 h-px bg-gray-100 dark:bg-gray-800" />
            <span className="text-xs text-gray-400 shrink-0">{hackathons.length} events</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
            {hackathons.map((h, i) => {
              const Icon = h.icon;
              const isResearch = h.level === "research";
              const isPrestige = h.level === "prestige" || isResearch;
              const isWinner   = h.result === "1st Prize";
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-20px" }}
                  transition={{ delay: i * 0.04 }}
                  className={cn(
                    "flex items-start gap-3 p-4 rounded-xl border border-gray-200 bg-white transition-all duration-200 cursor-default hover:-translate-y-0.5 hover:shadow-md hover:border-gray-300",
                    isWinner ? "border-l-4 border-l-neo-yellow" : isPrestige ? "border-l-4 border-l-gray-900" : ""
                  )}
                >
                  <Icon className={cn(
                    "w-4 h-4 mt-0.5 shrink-0",
                    isWinner || isPrestige ? "text-gray-900" : "text-gray-400"
                  )} />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className={cn(
                        "text-sm font-semibold leading-snug",
                        isWinner || isPrestige ? "text-gray-900" : "text-gray-700"
                      )}>{h.event}</p>
                      {isWinner && (
                        <span className="text-[9px] font-black px-1.5 py-0.5 rounded bg-neo-yellow text-black uppercase tracking-widest shrink-0">
                          Winner
                        </span>
                      )}
                      {isPrestige && (
                        <span className="text-[9px] font-black px-1.5 py-0.5 rounded bg-gray-900 text-white uppercase tracking-widest shrink-0">
                          {isResearch ? "Research" : "Top Tier"}
                        </span>
                      )}
                    </div>
                    <p className={cn(
                      "text-xs font-medium mt-0.5",
                      isWinner ? "text-gray-700 font-semibold" : isPrestige ? "text-gray-600" : "text-gray-500"
                    )}>{h.result}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Leadership + Certs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Leadership */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col rounded-2xl border border-gray-200 bg-white overflow-hidden shadow-sm"
          >
            <div className="flex items-center gap-3 px-6 py-4 border-b border-gray-200">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-900"><Megaphone className="w-4 h-4 text-white" /></span>
              <p className="text-sm font-bold tracking-[0.15em] text-gray-900 uppercase">Leadership & Speaking</p>
            </div>
            <div className="divide-y divide-gray-100">
              {leadership.map((l, i) => {
                const LIcon = l.icon;
                return (
                  <div key={i} className="group/row flex items-center gap-4 px-6 py-4 hover:bg-gray-50 transition-colors">
                    <span className="shrink-0 flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-gray-700 transition-colors duration-300 group-hover/row:bg-gray-900 group-hover/row:text-white">
                      <LIcon className="w-[18px] h-[18px]" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3 flex-wrap">
                        <span className="text-sm font-semibold text-gray-900">{l.role}</span>
                        <span className="text-xs font-medium px-2 py-0.5 rounded-md bg-gray-100 text-gray-600">{l.detail}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5">{l.org}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-auto grid grid-cols-3 divide-x divide-gray-100 border-t border-gray-200 bg-gray-50">
              {leadershipStats.map(st => (
                <div key={st.label} className="px-3 py-4 text-center">
                  <div className="text-2xl font-black leading-none text-gray-900">{st.value}</div>
                  <div className="text-[11px] font-medium text-gray-500 mt-1.5">{st.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Certs */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col rounded-2xl border border-gray-200 bg-white overflow-hidden shadow-sm"
          >
            <div className="flex items-center gap-3 px-6 py-4 border-b border-gray-200">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-900"><Award className="w-4 h-4 text-white" /></span>
              <p className="text-sm font-bold tracking-[0.15em] text-gray-900 uppercase">Certifications & IP</p>
              <span className="ml-auto hidden text-xs font-medium text-gray-400 sm:inline">{certifications.length} credentials</span>
            </div>
            <div className="divide-y divide-gray-100">
              {featuredCerts.map((c, i) => {
                const CIcon = c.icon;
                return (
                  <div key={i} className="group/row flex items-center gap-4 px-6 py-3.5 hover:bg-gray-50 transition-colors">
                    <span className="shrink-0 flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-gray-700 transition-colors duration-300 group-hover/row:bg-gray-900 group-hover/row:text-white">
                      <CIcon className="w-[18px] h-[18px]" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-sm font-semibold text-gray-900 leading-snug">{c.title}</p>
                        {c.badge && (
                          <span className="text-[9px] font-black px-1.5 py-0.5 rounded bg-neo-yellow text-black uppercase tracking-widest">{c.badge}</span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5">{c.sub}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <Link
              href="/certifications"
              className="group/all mt-auto flex items-center justify-center gap-2 border-t border-gray-200 bg-gray-50 px-6 py-5 text-sm font-bold text-gray-900 transition-colors hover:bg-gray-900 hover:text-white"
            >
              View all {certifications.length} credentials
              <ArrowRight className="h-4 w-4 transition-transform group-hover/all:translate-x-1" />
            </Link>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
