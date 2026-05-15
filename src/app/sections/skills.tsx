"use client";

import { motion } from "framer-motion";

const skills = [
  "Next.js",
  "React",
  "Tailwind",
  "GSAP",
  "Framer Motion",
  "MongoDB",
  "Node.js",
  "Express",
];

export default function Skills() {
  return (
    <section className="relative overflow-hidden px-6 py-40 text-white">

      {/* Background Glow */}
      <div
        className="
          absolute left-1/2 top-1/2
          h-[500px] w-[500px]
          -translate-x-1/2 -translate-y-1/2
          rounded-full bg-cyan-500/10
          blur-[140px]
        "
      />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
          }}
          viewport={{
            once: true,
          }}
          className="mb-24 text-center"
        >

          <p
            className="
              mb-6 text-sm uppercase
              tracking-[0.3em]
              text-zinc-500
            "
          >
            Skills & Stack
          </p>

          <h2
            className="
              text-4xl font-black
              leading-tight tracking-[-0.04em]
              md:text-6xl
            "
          >
            Building futuristic
            <br />
            digital experiences.
          </h2>

        </motion.div>

        {/* Orbit System */}
        <div className="relative flex items-center justify-center">

          {/* Center Core */}
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              relative z-20 flex
              h-40 w-40 items-center
              justify-center rounded-full
              border border-white/10
              bg-white/5
              text-center
              backdrop-blur-2xl
            "
          >

            {/* Inner Glow */}
            <div
              className="
                absolute h-24 w-24
                rounded-full
                bg-gradient-to-br
                from-purple-400
                to-cyan-400
                blur-2xl
              "
            />

            <span
              className="
                relative z-10
                text-lg font-semibold
              "
            >
              RISWAN PR
            </span>

          </motion.div>

          {/* Orbit Ring */}
          <div
            className="
              absolute h-[500px] w-[500px]
              rounded-full border
              border-white/5
            "
          />

          {/* Skills */}
          {skills.map((skill, index) => {

            const angle =
              (index / skills.length) * Math.PI * 2;

            const radius = 220;

            const x = Math.cos(angle) * radius;

            const y = Math.sin(angle) * radius;

            return (
              <motion.div
                key={skill}
                initial={{
                  opacity: 0,
                  scale: 0,
                }}
                whileInView={{
                  opacity: 1,
                  scale: 1,
                }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                viewport={{
                  once: true,
                }}
                animate={{
                  y: [0, -10, 0],
                }}
                style={{
                  left: `calc(50% + ${x}px)`,
                  top: `calc(50% + ${y}px)`,
                }}
                className="
                  absolute flex
                  -translate-x-1/2 -translate-y-1/2
                  items-center justify-center
                "
              >

                <div
                  className="
                    rounded-full
                    border border-white/10
                    bg-white/5
                    px-5 py-3
                    text-sm text-zinc-300
                    backdrop-blur-xl
                    transition-all duration-300
                    hover:scale-110
                    hover:border-cyan-400/40
                    hover:bg-white/10
                  "
                >
                  {skill}
                </div>

              </motion.div>
            );
          })}

        </div>

      </div>

    </section>
  );
}