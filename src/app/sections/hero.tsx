"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import MagneticButton from "@/components/ui/magnetic-button";
import ParticlesBG from "@/components/effects/particles-bg";
import TextReveal from "@/components/animations/text-reveal";

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-[#050505] text-white">
      <ParticlesBG />

      {/* Ambient Background Glows */}
      <div className="absolute left-[-120px] top-[-120px] h-[500px] w-[500px] rounded-full bg-purple-500/20 blur-[150px]" />

      <div className="absolute bottom-[-120px] right-[-120px] h-[500px] w-[500px] rounded-full bg-cyan-500/20 blur-[150px]" />

      {/* Grid Overlay */}
      <div
        className="
          absolute inset-0
          bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)]
          bg-[size:60px_60px]
        "
      />

      {/* Noise Texture */}
      <div
        className="absolute inset-0 opacity-[0.03] mix-blend-soft-light"
        style={{
          backgroundImage: "url('/noise.png')",
        }}
      />

      {/* Main Container */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl items-center px-6">

        <div className="grid w-full items-center gap-24 lg:grid-cols-2">

          {/* LEFT CONTENT */}
          <div>

            {/* Small Label */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="
                mb-7 text-xs uppercase
                tracking-[0.35em]
                text-zinc-500
              "
            >
              Creative Developer • UI Engineer
            </motion.p>

            {/* Hero Heading */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="
                max-w-5xl
                text-4xl font-black
                leading-[0.9]
                tracking-[-0.06em]

                sm:text-5xl
                md:text-6xl
                lg:text-7xl
                xl:text-8xl
              "
            >
              <TextReveal text="Building" />

              <div
                className="
                  bg-gradient-to-r
                  from-white
                  via-zinc-300
                  to-zinc-500
                  bg-clip-text
                  text-transparent
                "
              >
                <TextReveal text="Futuristic" />
              </div>

              <TextReveal text="Digital Experiences" />
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                delay: 0.2,
              }}
              className="
                mt-10 max-w-xl
                text-base leading-relaxed
                text-zinc-400

                md:text-lg
              "
            >
              I craft cinematic digital experiences with immersive
              interfaces, smooth motion design, and futuristic web
              technologies that feel premium and unforgettable.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                delay: 0.4,
              }}
              className="mt-12 flex flex-wrap gap-5"
            >

              {/* Primary CTA */}
              <MagneticButton>

                <span className="group flex items-center gap-2">

                  View Projects

                  <ArrowRight
                    size={18}
                    className="
                      transition-transform duration-300
                      group-hover:translate-x-1
                    "
                  />

                </span>

              </MagneticButton>

              {/* Secondary CTA */}
              <button
                className="
                  rounded-full border border-white/10
                  bg-white/5 px-7 py-4
                  text-sm font-medium text-white
                  backdrop-blur-xl
                  transition-all duration-300

                  hover:border-cyan-400/40
                  hover:bg-white/10
                  hover:shadow-[0_0_40px_rgba(34,211,238,0.12)]
                "
              >
                Contact Me
              </button>

            </motion.div>

          </div>

          {/* RIGHT SIDE VISUAL */}
          <div className="relative flex items-center justify-center ">

            {/* Outer Glow */}
            <div
              className="
                absolute h-[500px] w-[500px]
                rounded-full bg-purple-500/20
                blur-[160px]
              "
            />

            {/* Floating Orb */}
            <motion.div
              animate={{
                y: [0, -25, 0],
                rotate: [0, 8, 0],
              }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
                relative flex h-[360px] w-[360px]
                items-center justify-center
                rounded-full
                border border-white/10
                bg-white/5
                shadow-[0_0_80px_rgba(255,255,255,0.04)]
                backdrop-blur-2xl
                hidden lg:flex
              "
            >

              {/* Ring */}
              <div
                className="
                  absolute inset-5
                  rounded-full
                  border border-white/10
                "
              />

              {/* Animated Center Core */}
              <motion.div
                animate={{
                  scale: [1, 1.15, 1],
                  opacity: [0.8, 1, 0.8],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  h-36 w-36 rounded-full
                  bg-gradient-to-br
                  from-purple-400
                  via-fuchsia-400
                  to-cyan-400
                  blur-3xl
                "
              />

              {/* Small Floating Dot */}
              <motion.div
                animate={{
                  y: [0, -12, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  absolute right-10 top-16
                  h-3 w-3 rounded-full
                  bg-cyan-300
                  shadow-[0_0_25px_rgba(34,211,238,0.9)]
                "
              />

            </motion.div>

          </div>

        </div>

      </div>

      {/* Bottom Fade */}
      <div
        className="
          absolute bottom-0 left-0
          h-40 w-full
          bg-gradient-to-t
          from-[#050505]
          to-transparent
        "
      />
    </section>
  );
}