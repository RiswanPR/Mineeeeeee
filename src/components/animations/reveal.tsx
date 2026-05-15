"use client";

import { useEffect, useRef } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Reveal({
  children,
}: {
  children: React.ReactNode;
}) {

  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {

    if (!ref.current) return;

    gsap.fromTo(
      ref.current,
      {
        opacity: 0,
        y: 100,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power4.out",

        scrollTrigger: {
          trigger: ref.current,
          start: "top 85%",
        },
      }
    );

  }, []);

  return (
    <div ref={ref}>
      {children}
    </div>
  );
}