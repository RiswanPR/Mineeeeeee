"use client";

import {
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useEffect } from "react";

import useEffectPreferences from "@/hooks/use-effect-preferences";

export default function CustomCursor() {
  const { hasFinePointer, prefersReducedMotion } =
    useEffectPreferences();
  const enableCursor = hasFinePointer && !prefersReducedMotion;

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const glowX = useMotionValue(-220);
  const glowY = useMotionValue(-220);
  const scale = useMotionValue(1);

  const cursorTranslateX = useSpring(cursorX, {
    stiffness: 450,
    damping: 32,
    mass: 0.35,
  });

  const cursorTranslateY = useSpring(cursorY, {
    stiffness: 450,
    damping: 32,
    mass: 0.35,
  });

  const glowTranslateX = useSpring(glowX, {
    stiffness: 90,
    damping: 22,
    mass: 0.8,
  });

  const glowTranslateY = useSpring(glowY, {
    stiffness: 90,
    damping: 22,
    mass: 0.8,
  });

  const cursorScale = useSpring(scale, {
    stiffness: 260,
    damping: 22,
  });

  useEffect(() => {
    if (!enableCursor) {
      return;
    }

    let frameId = 0;
    let pointerX = -100;
    let pointerY = -100;

    const updateCursor = () => {
      cursorX.set(pointerX - 10);
      cursorY.set(pointerY - 10);
      glowX.set(pointerX - 220);
      glowY.set(pointerY - 220);
      frameId = 0;
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;

      if (frameId === 0) {
        frameId = requestAnimationFrame(updateCursor);
      }
    };

    const handlePointerOver = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      const interactiveElement = target?.closest(
        "a, button, [data-cursor='interactive']"
      );

      scale.set(interactiveElement ? 2.2 : 1);
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    document.addEventListener("pointerover", handlePointerOver, {
      passive: true,
    });

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener(
        "pointermove",
        handlePointerMove
      );
      document.removeEventListener(
        "pointerover",
        handlePointerOver
      );
    };
  }, [
    cursorX,
    cursorY,
    enableCursor,
    glowX,
    glowY,
    scale,
  ]);

  if (!enableCursor) {
    return null;
  }

  return (
    <>
      <motion.div
        style={{
          x: cursorTranslateX,
          y: cursorTranslateY,
          scale: cursorScale,
        }}
        className="
          pointer-events-none fixed left-0 top-0 z-[9999]
          h-5 w-5 rounded-full
          bg-gradient-to-r from-purple-400 to-cyan-400
          mix-blend-difference
          will-change-transform
        "
      />

      <motion.div
        style={{
          x: glowTranslateX,
          y: glowTranslateY,
        }}
        className="
          pointer-events-none fixed left-0 top-0 z-[9998]
          h-[440px] w-[440px]
          rounded-full
          bg-[radial-gradient(circle,rgba(124,58,237,0.12),rgba(0,217,255,0.06)_52%,transparent_72%)]
          blur-3xl
          will-change-transform
        "
      />
    </>
  );
}
