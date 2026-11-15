"use client";

import React, { useEffect } from "react";
import { ReactLenis, useLenis } from "@/lib/lenis";
import { usePreloader } from "./preloader";

interface LenisProps {
  children: React.ReactNode;
  isInsideModal?: boolean;
}

function SmoothScroll({ children, isInsideModal = false }: LenisProps) {
  const lenis = useLenis(({ scroll }) => {
    // called every scroll
  });

  useEffect(() => {
    document.addEventListener("DOMContentLoaded", () => {
      lenis?.stop();
      lenis?.start();
    });
  }, []);

  // Hold the page at the top while the intro screen is up.
  const { isLoading } = usePreloader();
  useEffect(() => {
    if (!lenis) return;
    if (isLoading) {
      lenis.stop();
    } else {
      if (!window.location.hash) lenis.scrollTo(0, { immediate: true, force: true });
      lenis.start();
    }
  }, [lenis, isLoading]);

  return (
    <ReactLenis
      root
      options={{
        duration: 1.2,
        prevent: (node) => {
          if (isInsideModal) return true;
          const modalOpen = node.classList.contains("modall");
          return modalOpen;
        },
      }}
    >
      {children}
    </ReactLenis>
  );
}

export default SmoothScroll;
