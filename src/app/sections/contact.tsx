"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section className="relative overflow-hidden px-6 py-40 text-white">

      {/* Background Glow */}
      <div
        className="
          absolute bottom-[-200px] left-1/2
          h-[500px] w-[500px]
          -translate-x-1/2
          rounded-full bg-purple-500/10
          blur-[160px]
        "
      />

      <div className="relative z-10 mx-auto max-w-5xl">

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
          className="mb-20 text-center"
        >

          <p
            className="
              mb-6 text-sm uppercase
              tracking-[0.3em]
              text-zinc-500
            "
          >
            Contact
          </p>

          <h2
            className="
              text-4xl font-black
              leading-tight tracking-[-0.04em]
              md:text-6xl
            "
          >
            Let’s build something
            <br />
            futuristic together.
          </h2>

        </motion.div>

        {/* Terminal UI */}
        <motion.div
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
          }}
          viewport={{
            once: true,
          }}
          className="
            overflow-hidden rounded-[32px]
            border border-white/10
            bg-black/40
            backdrop-blur-2xl
          "
        >

          {/* Terminal Header */}
          <div
            className="
              flex items-center gap-3
              border-b border-white/10
              px-6 py-4
            "
          >

            <div className="h-3 w-3 rounded-full bg-red-500" />

            <div className="h-3 w-3 rounded-full bg-yellow-500" />

            <div className="h-3 w-3 rounded-full bg-green-500" />

            <span
              className="
                ml-4 text-sm text-zinc-500
              "
            >
              terminal.exe
            </span>

          </div>

          {/* Terminal Body */}
          <div className="space-y-8 p-8">

            {/* Fake Terminal Text */}
            <div className="space-y-3 font-mono text-sm">

              <p className="text-green-400">
                &gt; initialize_contact.exe
              </p>

              <p className="text-zinc-500">
                Initializing secure connection...
              </p>

              <p className="text-cyan-400">
                System ready.
              </p>

            </div>

            {/* Form */}
            <form className="space-y-6">

              {/* Name */}
              <div>

                <label
                  className="
                    mb-3 block text-sm
                    uppercase tracking-[0.2em]
                    text-zinc-500
                  "
                >
                  Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="
                    w-full rounded-2xl
                    border border-white/10
                    bg-white/5 px-5 py-4
                    text-white outline-none
                    backdrop-blur-xl
                    transition-all duration-300
                    placeholder:text-zinc-600
                    focus:border-cyan-400/40
                    focus:bg-white/10
                  "
                />

              </div>

              {/* Email */}
              <div>

                <label
                  className="
                    mb-3 block text-sm
                    uppercase tracking-[0.2em]
                    text-zinc-500
                  "
                >
                  Email
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="
                    w-full rounded-2xl
                    border border-white/10
                    bg-white/5 px-5 py-4
                    text-white outline-none
                    backdrop-blur-xl
                    transition-all duration-300
                    placeholder:text-zinc-600
                    focus:border-cyan-400/40
                    focus:bg-white/10
                  "
                />

              </div>

              {/* Message */}
              <div>

                <label
                  className="
                    mb-3 block text-sm
                    uppercase tracking-[0.2em]
                    text-zinc-500
                  "
                >
                  Message
                </label>

                <textarea
                  rows={6}
                  placeholder="Write your message..."
                  className="
                    w-full rounded-2xl
                    border border-white/10
                    bg-white/5 px-5 py-4
                    text-white outline-none
                    backdrop-blur-xl
                    transition-all duration-300
                    placeholder:text-zinc-600
                    focus:border-cyan-400/40
                    focus:bg-white/10
                  "
                />

              </div>

              {/* Button */}
              <motion.button
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.98,
                }}
                className="
                  rounded-full
                  bg-white px-8 py-4
                  text-sm font-medium
                  text-black
                  transition-all duration-300
                "
              >
                Send Message
              </motion.button>

            </form>

          </div>

        </motion.div>

      </div>

    </section>
  );
}