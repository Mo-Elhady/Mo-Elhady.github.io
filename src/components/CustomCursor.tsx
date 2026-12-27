"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Subtle glow cursor follower. Only active on precise-pointer devices and
 * never hides the system cursor — purely a light effect for usability.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 250, damping: 25, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 250, damping: 25, mass: 0.6 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const small = window.matchMedia("(max-width: 768px)");
    setEnabled(fine.matches && !small.matches);
    if (!(fine.matches && !small.matches)) return;

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed z-[100] h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-neon/50 mix-blend-screen"
      style={{ left: springX, top: springY, boxShadow: "0 0 22px rgba(74,222,128,0.25)" }}
    >
      <div className="absolute inset-1 rounded-full bg-neon/10" />
      <motion.div
        className="absolute inset-0 rounded-full border border-neon/30"
        animate={{ scale: [1, 1.45, 1], opacity: [0.6, 0.15, 0.6] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.div>
  );
}
