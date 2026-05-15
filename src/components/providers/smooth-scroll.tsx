"use client";

import { useEffect } from "react";

import useEffectPreferences from "@/hooks/use-effect-preferences";

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const { prefersReducedMotion } = useEffectPreferences();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    let frameId = 0;
    let destroyed = false;
    let lenisInstance: {
      raf: (time: number) => void;
      destroy: () => void;
    } | null = null;

    const initLenis = async () => {
      const { default: Lenis } = await import("lenis");

      if (destroyed) {
        return;
      }

      lenisInstance = new Lenis({
        duration: 0.9,
        smoothWheel: true,
      });

      const raf = (time: number) => {
        lenisInstance?.raf(time);
        frameId = requestAnimationFrame(raf);
      };

      frameId = requestAnimationFrame(raf);
    };

    initLenis();

    return () => {
      destroyed = true;
      cancelAnimationFrame(frameId);
      lenisInstance?.destroy();
    };
  }, [prefersReducedMotion]);

  return <>{children}</>;
}
