"use client";

import { useEffect, useState } from "react";

import Particles from "@tsparticles/react";

import { loadSlim } from "@tsparticles/slim";

import useEffectPreferences from "@/hooks/use-effect-preferences";

export default function ParticlesBG() {
  const { hasFinePointer, prefersReducedMotion } =
    useEffectPreferences();
  const [init, setInit] = useState(false);

  useEffect(() => {
    if (!hasFinePointer || prefersReducedMotion) {
      return;
    }

    let mounted = true;

    const initParticles = async () => {
      const engine = await import("@tsparticles/engine");
      await loadSlim(engine.tsParticles);

      if (mounted) {
        setInit(true);
      }
    };

    initParticles();

    return () => {
      mounted = false;
    };
  }, [hasFinePointer, prefersReducedMotion]);

  if (!hasFinePointer || prefersReducedMotion || !init) {
    return null;
  }

  return (
    <Particles
      id="tsparticles"
      options={{
        fullScreen: {
          enable: false,
        },
        background: {
          color: "transparent",
        },
        fpsLimit: 40,
        pauseOnBlur: true,
        pauseOnOutsideViewport: true,
        particles: {
          color: {
            value: ["#7C3AED", "#00D9FF"],
          },
          links: {
            enable: true,
            color: "#ffffff",
            opacity: 0.05,
            distance: 110,
          },
          move: {
            enable: true,
            speed: 0.6,
          },
          number: {
            value: 24,
          },
          opacity: {
            value: 0.24,
          },
          size: {
            value: {
              min: 1,
              max: 2.5,
            },
          },
        },
        detectRetina: false,
      }}
      className="absolute inset-0 z-0"
    />
  );
}
