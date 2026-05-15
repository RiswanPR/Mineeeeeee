"use client";

import { motion } from "framer-motion";

export default function TextReveal({
  text,
}: {
  text: string;
}) {

  const words = text.split(" ");

  return (
    <div className="flex flex-wrap overflow-hidden">

      {words.map((word, index) => (

        <motion.span
          key={index}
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
            delay: index * 0.08,
          }}
          viewport={{
            once: true,
          }}
          className="mr-4"
        >
          {word}
        </motion.span>

      ))}

    </div>
  );
}