"use client";

import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navItems = [
    "Home",
    "About",
    "Projects",
    "Skills",
    "Contact",

];

export default function Navbar() {
    const [open, setOpen] = useState(false);
    return (
        <motion.header
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="
        fixed top-0 left-0 z-50 w-full
        px-6 py-5
      "
        >
            <div
                className="
          mx-auto flex max-w-7xl items-center justify-between
          rounded-full border border-white/10
          bg-white/5 px-6 py-4
          backdrop-blur-2xl
        "
            >

                {/* Logo */}
                <div className="flex items-center gap-2">

                    <div
                        className="
              h-3 w-3 rounded-full
              bg-gradient-to-r from-purple-400 to-cyan-400
            "
                    />

                    <h1
                        className="
              text-sm font-semibold tracking-[0.2em]
              text-white uppercase
            "
                    >
                        RISWAN PR
                    </h1>

                </div>

                {/* Nav Links */}
                {/* Desktop Nav */}

                {/* Mobile Menu */}
                {open && (

                    <motion.div
                        initial={{
                            opacity: 0,
                            y: -20,
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                        }}
                        className="
      mt-4 rounded-3xl
      border border-white/10
      bg-black/80 p-6
      backdrop-blur-2xl
      md:hidden
    "
                    >

                        <div className="flex flex-col gap-6">

                            {navItems.map((item) => (

                                <a
                                    key={item}
                                    href="#"
                                    className="text-zinc-300"
                                >
                                    {item}
                                </a>

                            ))}

                        </div>

                    </motion.div>

                )}
                <nav className="hidden items-center gap-8 md:flex">

                    {navItems.map((item) => (
                        <a
                            key={item}
                            href="#"
                            className="
        group relative text-sm text-zinc-300
        transition-colors duration-300
        hover:text-white
      "
                        >
                            {item}

                            <span
                                className="
          absolute -bottom-1 left-0
          h-[1px] w-0
          bg-gradient-to-r from-purple-400 to-cyan-400
          transition-all duration-300
          group-hover:w-full
        "
                            />
                        </a>
                    ))}

                </nav>
                <button
                    onClick={() => setOpen(!open)}
                    className="
    flex items-center justify-center
    md:hidden
  "
                >

                    {open ? (
                        <X size={24} />
                    ) : (
                        <Menu size={24} />
                    )}

                </button>

                {/* CTA Button */}
                <button
                    className="
            rounded-full border border-white/10
            bg-white/10 px-5 py-2 text-sm
            text-white transition-all duration-300
            hover:border-cyan-400/40
            hover:bg-white/20
          "
                >
                    Let’s Talk
                </button>

            </div>
        </motion.header>
    );
}

