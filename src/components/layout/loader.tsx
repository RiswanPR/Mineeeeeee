"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

import useEffectPreferences from "@/hooks/use-effect-preferences";

export default function Loader() {
  const { prefersReducedMotion } = useEffectPreferences();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, prefersReducedMotion ? 250 : 1400);

    return () => clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>

      {loading && (

        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: 1,
            },
          }}
          className="
            fixed inset-0 z-[99999]
            flex flex-col items-center justify-center
            bg-[#050505]
          "
        >

          {/* Glow */}
          <div
            className="
              absolute h-[300px] w-[300px]
              rounded-full bg-purple-500/20
              blur-[120px]
            "
          />

          {/* Logo */}
          <motion.h1
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1,
            }}
            className="
              relative z-10
              text-4xl font-black tracking-[0.3em]
              text-white
            "
          >
            RISWAN PR
          </motion.h1>

          {/* Loading Text */}
          <motion.p
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 0.5,
            }}
            className="
              mt-6 text-sm uppercase
              tracking-[0.4em]
              text-zinc-500
            "
          >
            Initializing System...
          </motion.p>

          {/* Loading Bar */}
          <div
            className="
              relative mt-10 h-[2px]
              w-[220px] overflow-hidden
              rounded-full bg-white/10
            "
          >

            <motion.div
              initial={{
                x: "-100%",
              }}
              animate={{
                x: "100%",
              }}
              transition={{
                duration: 2,
                ease: "easeInOut",
              }}
              className="
                absolute inset-0
                bg-gradient-to-r
                from-purple-400 to-cyan-400
              "
            />

          </div>

        </motion.div>

      )}

    </AnimatePresence>
  );
}
