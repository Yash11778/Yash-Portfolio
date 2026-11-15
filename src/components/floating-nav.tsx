"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Home, User, Briefcase, Mail, Code, Clock, Trophy } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const navItems = [
  { name: "Home", href: "/", icon: Home, section: "hero" },
  { name: "Skills", href: "/#skills", icon: Code, section: "skills" },
  { name: "Experience", href: "/#experience", icon: Clock, section: "experience" },
  { name: "Achievements", href: "/#achievements", icon: Trophy, section: "achievements" },
  { name: "Projects", href: "/projects", icon: Briefcase, section: "projects" },
  { name: "About", href: "/about", icon: User },
  { name: "Contact", href: "/contact", icon: Mail, section: "contact" },
];

// Which dock item matches where the visitor is: the page, or the home section in view.
function useActiveItem() {
  const pathname = usePathname();
  const [section, setSection] = useState("hero");

  useEffect(() => {
    if (pathname !== "/") return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const mid = window.innerHeight * 0.45;
      let current = "hero";
      for (const item of navItems) {
        const el = item.section ? document.getElementById(item.section) : null;
        if (el && el.getBoundingClientRect().top <= mid) current = item.section!;
      }
      setSection(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  if (pathname === "/") return navItems.find((i) => i.section === section)?.name;
  return navItems.find((i) => i.href !== "/" && pathname.startsWith(i.href))?.name;
}

export default function FloatingNav() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.1], [0, 1]);
  const active = useActiveItem();

  return (
    <motion.div
      style={{ opacity }}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 hidden md:block"
    >
      <motion.nav
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
        className={cn(
          "flex items-center gap-2 px-4 py-3 rounded-full",
          "bg-white/10 dark:bg-black/20 backdrop-blur-lg",
          "border border-white/20 dark:border-white/10",
          "shadow-lg shadow-black/5"
        )}
      >
        {navItems.map((item, index) => (
          <Tooltip key={item.name} delayDuration={0}>
            <TooltipTrigger asChild>
              <Link href={item.href}>
                <motion.button
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={cn(
                    "relative p-3 rounded-full transition-colors duration-200",
                    "hover:bg-white/20 dark:hover:bg-white/10",
                    active === item.name
                      ? "text-black"
                      : "text-slate-700 dark:text-slate-300 hover:text-purple-600 dark:hover:text-purple-400"
                  )}
                >
                  {active === item.name && (
                    <motion.span
                      layoutId="dock-active"
                      className="absolute inset-0 rounded-full bg-neo-yellow border-2 border-black"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <item.icon size={20} className="relative" />
                </motion.button>
              </Link>
            </TooltipTrigger>
            <TooltipContent side="top" className="mb-2">
              <p>{item.name}</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </motion.nav>
    </motion.div>
  );
}
