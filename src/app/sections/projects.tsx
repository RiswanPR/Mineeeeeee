"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "RISWAN PR",
    description:
      "A futuristic cinematic developer portfolio experience with premium animations and immersive UI.",

    stack: ["Next.js", "GSAP", "Framer Motion"],

    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop",
  },

  {
    title: "Cyber Dashboard",
    description:
      "Modern cybersecurity dashboard interface with advanced analytics and glassmorphism UI.",

    stack: ["React", "Tailwind", "Node.js"],

    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1600&auto=format&fit=crop",
  },

  {
    title: "AI Learning Platform",
    description:
      "Premium education platform experience focused on smooth interactions and modern learning flows.",

    stack: ["MongoDB", "Express", "Next.js"],

    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1600&auto=format&fit=crop",
  },
];

export default function Projects() {
  return (
    <section className="relative overflow-hidden px-6 py-40 text-white">

      {/* Glow */}
      <div
        className="
          absolute left-1/2 top-1/2
          h-[500px] w-[500px]
          -translate-x-1/2 -translate-y-1/2
          rounded-full bg-purple-500/10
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
          className="mb-24"
        >

          <p
            className="
              mb-6 text-sm uppercase
              tracking-[0.3em]
              text-zinc-500
            "
          >
            Featured Projects
          </p>

          <h2
            className="
              max-w-5xl text-4xl
              font-black leading-tight
              tracking-[-0.04em]
              md:text-6xl
            "
          >
            Crafting immersive digital products
            with cinematic visuals and premium
            interactions.
          </h2>

        </motion.div>

        {/* Projects Grid */}
        <div className="space-y-12">

          {projects.map((project, index) => (

            <motion.div
              key={project.title}
              initial={{
                opacity: 0,
                y: 80,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 1,
                delay: index * 0.2,
              }}
              viewport={{
                once: true,
              }}
              whileHover={{
                y: -10,
              }}
              className="
                group relative overflow-hidden
                rounded-[40px]
                border border-white/10
                bg-white/5
                backdrop-blur-2xl
              "
            >

              <div className="grid lg:grid-cols-2">

                {/* Image */}
                <div className="relative overflow-hidden">

                  <motion.img
                    whileHover={{
                      scale: 1.05,
                    }}
                    transition={{
                      duration: 0.6,
                    }}
                    src={project.image}
                    alt={project.title}
                    className="
                      h-full w-full
                      object-cover
                      min-h-[350px]
                    "
                  />

                  {/* Overlay */}
                  <div
                    className="
                      absolute inset-0
                      bg-gradient-to-t
                      from-black/60
                      to-transparent
                    "
                  />

                </div>

                {/* Content */}
                <div className="flex flex-col justify-between p-10">

                  <div>

                    <h3
                      className="
                        text-3xl font-black
                        tracking-[-0.03em]
                      "
                    >
                      {project.title}
                    </h3>

                    <p
                      className="
                        mt-6 text-lg
                        leading-relaxed
                        text-zinc-400
                      "
                    >
                      {project.description}
                    </p>

                    {/* Stack */}
                    <div className="mt-8 flex flex-wrap gap-3">

                      {project.stack.map((tech) => (

                        <span
                          key={tech}
                          className="
                            rounded-full
                            border border-white/10
                            bg-white/5
                            px-4 py-2 text-sm
                            text-zinc-300
                          "
                        >
                          {tech}
                        </span>

                      ))}

                    </div>

                  </div>

                  {/* Buttons */}
                  <div className="mt-12 flex gap-4">

                    <button
                      className="
                        rounded-full
                        bg-white px-6 py-3
                        text-sm font-medium
                        text-black
                        transition-all duration-300
                        hover:scale-105
                      "
                    >
                      Live Demo
                    </button>

                    <button
                      className="
                        rounded-full border
                        border-white/10
                        bg-white/5
                        px-6 py-3 text-sm
                        text-white
                        transition-all duration-300
                        hover:border-cyan-400/40
                        hover:bg-white/10
                      "
                    >
                      GitHub
                    </button>

                  </div>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}