"use client";

import {
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";

import { useEffect } from "react";

import useEffectPreferences from "@/hooks/use-effect-preferences";

export default function Spotlight() {
  const { hasFinePointer, prefersReducedMotion } =
    useEffectPreferences();
  const enableSpotlight =
    hasFinePointer && !prefersReducedMotion;

  const spotlightX = useMotionValue(-240);
  const spotlightY = useMotionValue(-240);
  const x = useSpring(spotlightX, {
    stiffness: 120,
    damping: 24,
    mass: 0.8,
  });
  const y = useSpring(spotlightY, {
    stiffness: 120,
    damping: 24,
    mass: 0.8,
  });

  useEffect(() => {
    if (!enableSpotlight) {
      return;
    }

    let frameId = 0;
    let nextX = -240;
    let nextY = -240;

    const updateSpotlight = () => {
      spotlightX.set(nextX - 240);
      spotlightY.set(nextY - 240);
      frameId = 0;
    };

    const handlePointerMove = (event: PointerEvent) => {
      nextX = event.clientX;
      nextY = event.clientY;

      if (frameId === 0) {
        frameId = requestAnimationFrame(updateSpotlight);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener(
        "pointermove",
        handlePointerMove
      );
    };
  }, [enableSpotlight, spotlightX, spotlightY]);

  if (!enableSpotlight) {
    return null;
  }

  return (
    <motion.div
      className="
        pointer-events-none fixed left-0 top-0 z-[1]
        h-[480px] w-[480px] rounded-full
        bg-[radial-gradient(circle,rgba(124,58,237,0.18),rgba(0,217,255,0.08)_46%,transparent_72%)]
        blur-3xl
        will-change-transform
      "
      style={{
        x,
        y,
      }}
    />
  );
}
