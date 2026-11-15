"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronsDown } from "lucide-react";
import { slideUp } from "./anim";
import { usePreloader } from ".";

const EASE = [0.22, 1, 0.36, 1] as const;
const NAME = ["YASH", "DHARME"];

const letter = {
  hidden: { y: "110%" },
  show: (i: number) => ({ y: 0, transition: { duration: 0.7, delay: 0.35 + i * 0.045, ease: EASE } }),
};

// Intro screen: portrait + name. Once loaded it waits for a scroll, then lifts away like a curtain.
export default function Loader() {
  const { loadingPercent, isReady, bypassLoading } = usePreloader();
  const [dimension, setDimension] = useState({ width: 0, height: 0 });
  const touchStart = useRef<number | null>(null);

  useEffect(() => {
    setDimension({ width: window.innerWidth, height: window.innerHeight });
  }, []);

  // Keep the page still behind the intro.
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    window.scrollTo(0, 0);
    return () => {
      root.style.overflow = previous;
    };
  }, []);

  // Scroll, swipe up, or press a key to enter.
  useEffect(() => {
    if (!isReady) return;
    const onWheel = (e: WheelEvent) => {
      if (e.deltaY > 4) bypassLoading();
    };
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowDown", "PageDown", " ", "Enter"].includes(e.key)) bypassLoading();
    };
    const onTouchStart = (e: TouchEvent) => {
      touchStart.current = e.touches[0].clientY;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (touchStart.current !== null && touchStart.current - e.touches[0].clientY > 24) bypassLoading();
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, [isReady, bypassLoading]);

  const { width, height } = dimension;
  const initialPath = `M0 0 L${width} 0 L${width} ${height} Q${width / 2} ${height + 300} 0 ${height} L0 0`;
  const targetPath = `M0 0 L${width} 0 L${width} ${height} Q${width / 2} ${height} 0 ${height} L0 0`;
  const curve = {
    initial: { d: initialPath },
    exit: { d: targetPath, transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1], delay: 0.3 } },
  };

  let letterIndex = 0;

  return (
    <motion.div
      variants={slideUp}
      initial="initial"
      exit="exit"
      data-lenis-prevent
      className="fixed left-0 z-[99] h-[100dvh] w-[100dvw] touch-none overflow-x-clip bg-white"
    >
      {width > 0 && (
        <svg className="pointer-events-none absolute top-0 h-[calc(100%+300px)] w-full fill-white">
          <motion.path variants={curve} initial="initial" exit="exit" />
        </svg>
      )}

      {/* Backdrop in the hero's style */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 neo-grid opacity-20" />
        <div className="absolute -top-32 -left-32 h-[460px] w-[460px] bg-neo-yellow/30 animate-blob" />
        <div className="absolute top-[58%] left-[9%] hidden h-10 w-10 rotate-12 bg-black animate-float lg:block" />
        <div className="absolute top-[52%] right-[9%] hidden h-14 w-14 -rotate-6 bg-neo-yellow neo-border animate-float-delayed lg:block" />
      </div>

      {/* Corner labels */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="absolute inset-x-0 top-0 z-10 flex justify-between px-5 pt-5 text-[10px] font-black uppercase tracking-[0.3em] text-black sm:px-10 sm:pt-7 sm:text-xs"
      >
        <span>Portfolio</span>
        <span>Nagpur · India</span>
      </motion.div>

      <motion.div exit={{ y: -80, opacity: 0, transition: { duration: 0.5, ease: EASE } }} className="absolute inset-0">
        {/* Name, set large behind the portrait */}
        <motion.h1
          initial="hidden"
          animate="show"
          aria-label="Yash Dharme"
          className="absolute inset-x-0 top-[11dvh] flex flex-col items-center font-black leading-[0.88] font-space text-[19vw] lg:top-[7dvh] lg:flex-row lg:justify-center lg:gap-[0.28em] lg:text-[min(11.5vw,25dvh)]"
        >
          {NAME.map((part, p) => (
            <span
              key={part}
              aria-hidden
              className={
                p === 0
                  ? "block overflow-hidden py-[0.04em] text-black"
                  : "block overflow-hidden py-[0.04em] text-transparent [-webkit-text-stroke:2px_#000] lg:[-webkit-text-stroke:3px_#000]"
              }
            >
              {part.split("").map((ch) => (
                <motion.span key={letterIndex} className="inline-block" variants={letter} custom={letterIndex++}>
                  {ch}
                </motion.span>
              ))}
            </span>
          ))}
        </motion.h1>

        {/* Portrait in a yellow arch, standing on the ground line */}
        <div className="absolute inset-x-0 bottom-[17dvh] flex justify-center">
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 60, damping: 15, delay: 0.25 }}
          className="relative w-[min(92vw,66dvh)] origin-bottom"
        >
          <div className="absolute bottom-0 left-1/2 h-[84%] w-[71%] -translate-x-1/2 rounded-t-full bg-neo-yellow neo-border border-b-0" />
          <Image
            src="/assets/me-illustration.webp"
            alt="Yash Dharme"
            width={1312}
            height={1199}
            priority
            sizes="(max-width: 768px) 92vw, 66vh"
            draggable={false}
            className="relative block h-auto w-full select-none [mask-image:linear-gradient(to_right,transparent_1%,black_15%)]"
          />
        </motion.div>
        </div>

        {/* Ground line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
          className="absolute inset-x-0 bottom-[17dvh] h-1 origin-center bg-black"
        />

        {/* Role, then the loading bar / scroll cue */}
        <div className="absolute inset-x-0 bottom-0 flex h-[17dvh] flex-col items-center justify-center gap-2.5 sm:gap-3">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.5 }}
            className="-rotate-1 whitespace-nowrap bg-black px-3 py-1 text-[11px] font-black uppercase tracking-wider text-white sm:px-4 sm:text-sm sm:tracking-widest"
          >
            Full Stack Developer · AI Builder
          </motion.p>

          <div className="flex h-10 items-center justify-center">
            {isReady ? (
              <motion.button
                type="button"
                onClick={bypassLoading}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="group flex items-center gap-3 text-black"
              >
                <span className="text-[11px] font-black uppercase tracking-[0.3em] sm:text-xs">Scroll to enter</span>
                <motion.span
                  animate={{ y: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-neo-yellow neo-border transition-transform group-hover:scale-110"
                >
                  <ChevronsDown className="h-4 w-4" strokeWidth={3} />
                </motion.span>
              </motion.button>
            ) : (
              <div className="flex items-center gap-3">
                <div className="h-3 w-44 overflow-hidden bg-white neo-border sm:w-56">
                  <div className="h-full origin-left bg-neo-yellow" style={{ transform: `scaleX(${loadingPercent / 100})` }} />
                </div>
                <span className="w-10 text-xs font-black tabular-nums text-black">{Math.round(loadingPercent)}%</span>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
