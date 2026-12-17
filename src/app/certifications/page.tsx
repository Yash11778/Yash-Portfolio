"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { certifications } from "@/data/certifications";

const groups = [
  { label: "Copyrights", items: certifications.filter((c) => c.type === "ip") },
  { label: "Certifications", items: certifications.filter((c) => c.type === "certification") },
];

export default function CertificationsPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Animated grid */}
      <div className="fixed inset-0 neo-grid opacity-20 dark:opacity-10 pointer-events-none" />

      {/* Blobs */}
      <div className="fixed -top-32 -left-32 w-[500px] h-[500px] bg-neo-yellow/20 dark:bg-neo-yellow/5 animate-blob pointer-events-none" />
      <div className="fixed bottom-0 -right-20 w-[400px] h-[400px] bg-neo-purple/15 dark:bg-neo-purple/5 animate-blob pointer-events-none" style={{ animationDelay: "3s" }} />

      <div className="relative z-10 pt-28 pb-32 px-4">
        <div className="container mx-auto max-w-5xl">

          {/* Back */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="mb-12">
            <Link href="/#achievements">
              <motion.div
                whileHover={{ x: -3, y: -3, boxShadow: "5px 5px 0 #000" }}
                whileTap={{ x: 0, y: 0 }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white dark:bg-black neo-border shadow-neo font-black text-black dark:text-white text-sm uppercase tracking-wider"
              >
                <ArrowLeft className="w-4 h-4" /> Back to Achievements
              </motion.div>
            </Link>
          </motion.div>

          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-14">
            <div className="flex items-center gap-4 mb-6">
              <span className="text-xs font-bold tracking-[0.25em] text-gray-400 uppercase">Certifications & IP</span>
              <div className="flex-1 h-px bg-gray-100 dark:bg-gray-800" />
              <span className="text-xs text-gray-400 shrink-0">{certifications.length} credentials</span>
            </div>
            <h1 className="text-4xl min-[400px]:text-5xl sm:text-7xl lg:text-8xl font-black text-gray-900 dark:text-white leading-[0.9] tracking-tight">
              Copyrights &<br />
              <span className="text-gray-300 dark:text-gray-700">Certificates</span>
            </h1>
          </motion.div>

          {groups.map((group) => (
            <section key={group.label} className="mb-14">
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-xs font-bold tracking-[0.25em] text-gray-400 uppercase shrink-0">{group.label}</h2>
                <div className="flex-1 h-px bg-gray-100 dark:bg-gray-800" />
              </div>
              <div className={cn("grid grid-cols-1 sm:grid-cols-2 gap-5", group.items.length % 3 === 0 && "lg:grid-cols-3")}>
                {group.items.map((c, i) => {
                  const Icon = c.icon;
                  return (
                    <motion.div
                      key={`${c.title}-${c.sub}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + i * 0.06 }}
                      className="flex flex-col gap-5 p-6 bg-white dark:bg-[#111] neo-border shadow-neo-sm"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span className="flex h-11 w-11 items-center justify-center bg-gray-900 text-white">
                          <Icon className="w-5 h-5" />
                        </span>
                        {c.badge && (
                          <span className="text-[10px] font-black px-2 py-1 bg-neo-yellow text-black uppercase tracking-widest">{c.badge}</span>
                        )}
                      </div>
                      <div>
                        <h3 className="text-base font-black text-gray-900 dark:text-white leading-snug">{c.title}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1.5 break-words">{c.sub}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </section>
          ))}

        </div>
      </div>
    </div>
  );
}
