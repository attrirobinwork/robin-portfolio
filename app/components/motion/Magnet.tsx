"use client";

import { motion, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";

/** Leans toward the cursor once it comes within `reach` pixels. */
export default function Magnet({ children, reach = 90, strength = 3 }: { children: React.ReactNode; reach?: number; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 180, damping: 18 });
  const y = useSpring(0, { stiffness: 180, damping: 18 });

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const move = (e: PointerEvent) => {
      const r = ref.current!.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      const near = Math.abs(dx) < r.width / 2 + reach && Math.abs(dy) < r.height / 2 + reach;
      x.set(near ? dx / strength : 0);
      y.set(near ? dy / strength : 0);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reach, strength, x, y]);

  return (
    <div ref={ref} className="inline-block">
      <motion.div style={{ x, y }}>{children}</motion.div>
    </div>
  );
}
