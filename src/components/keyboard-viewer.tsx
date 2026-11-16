"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import { Application, SplineEvent } from "@splinetool/runtime";
import gsap from "gsap";
import { SKILLS, Skill, SkillNames } from "@/data/constants";
const Spline = React.lazy(() => import("@splinetool/react-spline"));

// Keyboard size and resting height inside the frame.
const SCALE = 0.22;
const SCALE_MOBILE = 0.115;
const BASE_Y = -20;

export default function KeyboardViewer() {
  const [splineApp, setSplineApp] = useState<Application>();
  const [isLoaded, setIsLoaded] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const splineRef = useRef<any>();
  const kbdRef = useRef<any>(null);
  const introDone = useRef(false);

  const onSplineLoad = (app: Application) => {
    setSplineApp(app);
    
    // Set keyboard to visible and centered position
    const kbd = app.findObjectByName("keyboard");
    if (kbd) {
      kbdRef.current = kbd;
      kbd.position.x = 0;
      kbd.position.y = BASE_Y;
      kbd.position.z = 0;
      kbd.rotation.x = 0;
      kbd.rotation.z = 0;

      // Entrance: spin up from nothing, then settle into a slow float.
      const SIZE = window.innerWidth < 640 ? SCALE_MOBILE : SCALE;
      kbd.scale.x = kbd.scale.y = kbd.scale.z = 0.01;
      kbd.rotation.y = -1.6;
      gsap.to(kbd.scale, { x: SIZE, y: SIZE, z: SIZE, duration: 1.3, ease: "back.out(1.5)" });
      gsap.to(kbd.rotation, {
        y: 0,
        duration: 1.5,
        ease: "power3.out",
        onComplete: () => {
          introDone.current = true;
        },
      });
      gsap.to(kbd.position, { y: BASE_Y + 14, duration: 2.6, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 1.3 });
    }

    // Make all keycaps visible
    const allObjects = app.getAllObjects();
    const keycaps = allObjects.filter((obj: any) => 
      obj.name === "keycap" || 
      obj.name === "keycap-desktop" || 
      obj.name === "keycap-mobile"
    );
    
    
    keycaps.forEach((keycap: any) => {
      keycap.visible = true;
    });

    setIsLoaded(true);
  };

  const handleMouseHover = (e: SplineEvent) => {
    if (!splineApp || selectedSkill?.name === e.target.name) return;

    if (e.target.name === "body" || e.target.name === "platform") {
      setSelectedSkill(null);
      if (splineApp.getVariable("heading") && splineApp.getVariable("desc")) {
        splineApp.setVariable("heading", "");
        splineApp.setVariable("desc", "");
      }
    } else {
      const skill = SKILLS[e.target.name as SkillNames];
      if (skill) {
        setSelectedSkill(skill);
      }
    }
  };

  useEffect(() => {
    if (!selectedSkill || !splineApp) return;
    splineApp.setVariable("heading", selectedSkill.label);
    splineApp.setVariable("desc", selectedSkill.shortDescription);
  }, [selectedSkill, splineApp]);

  useEffect(() => {
    if (!splineApp) return;
    
    splineApp.addEventListener("mouseHover", handleMouseHover);
    
    return () => {
      splineApp.removeEventListener("mouseHover", handleMouseHover);
    };
  }, [splineApp, selectedSkill]);

  // Lean the keyboard a little toward the pointer.
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const kbd = kbdRef.current;
    if (!kbd || !introDone.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(kbd.rotation, { y: nx * 0.35, x: ny * 0.18, duration: 0.8, ease: "power2.out", overwrite: "auto" });
  };

  const handlePointerLeave = () => {
    const kbd = kbdRef.current;
    if (!kbd || !introDone.current) return;
    gsap.to(kbd.rotation, { y: 0, x: 0, duration: 1.1, ease: "power2.out", overwrite: "auto" });
    setSelectedSkill(null);
  };

  useEffect(() => {
    return () => {
      const kbd = kbdRef.current;
      if (kbd) gsap.killTweensOf([kbd.scale, kbd.rotation, kbd.position]);
    };
  }, []);

  return (
    <div className="w-full h-full relative" onPointerMove={handlePointerMove} onPointerLeave={handlePointerLeave}>
      <Suspense fallback={
        <div className="w-full h-full flex items-center justify-center">
          <div className="text-sm font-medium animate-pulse text-white/60">
            Loading 3D keyboard…
          </div>
        </div>
      }>
        <Spline
          ref={splineRef}
          scene="/assets/skills-keyboard.spline"
          onLoad={onSplineLoad}
        />
      </Suspense>
      
      {/* Label */}
      <p className="pointer-events-none absolute left-5 top-4 text-[10px] font-bold uppercase tracking-[0.3em] text-white/45">
        Tech stack · 3D
      </p>

      {/* Skill info, or a hint when nothing is hovered */}
      {selectedSkill ? (
        <div
          key={selectedSkill.name}
          className="pointer-events-none absolute bottom-4 left-4 right-4 z-20 rounded-xl bg-white/95 px-4 py-3 shadow-2xl backdrop-blur-sm animate-in fade-in slide-in-from-bottom-2 duration-300 sm:right-auto sm:max-w-sm"
        >
          <h3 className="text-base font-bold text-gray-900">{selectedSkill.label}</h3>
          <p className="mt-0.5 text-xs leading-relaxed text-gray-600">{selectedSkill.shortDescription}</p>
        </div>
      ) : (
        isLoaded && (
          <p className="pointer-events-none absolute bottom-4 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white/70 backdrop-blur-sm">
            <span className="hidden sm:inline">Hover</span><span className="sm:hidden">Tap</span> a key to see the skill
          </p>
        )
      )}
    </div>
  );
}
