"use client";

import {
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";

export default function MagneticButton({
  children,
}: {
  children: React.ReactNode;
}) {

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, {
    stiffness: 150,
    damping: 15,
  });

  const springY = useSpring(y, {
    stiffness: 150,
    damping: 15,
  });

  const handleMouseMove = (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {

    const rect = e.currentTarget.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const moveX = (e.clientX - centerX) * 0.25;
    const moveY = (e.clientY - centerY) * 0.25;

    x.set(moveX);
    y.set(moveY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      style={{
        x: springX,
        y: springY,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="
        relative overflow-hidden rounded-full
        border border-white/10
        bg-white px-7 py-4
        text-sm font-medium text-black
        transition-all duration-300
      "
    >
      {children}
    </motion.button>
  );
}