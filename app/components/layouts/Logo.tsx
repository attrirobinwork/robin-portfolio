"use client";

import { motion, type Variants } from "framer-motion";
import { useState } from "react";
import { markPaths, namePaths, topPaths } from "./logoPaths";

const ease = [0.2, 0.9, 0.2, 1] as const;

/** Where each piece of the R flies in from: roof, bowl, stem foot, leg. */
const from = [
  { x: 0, y: -70 },
  { x: -80, y: 0 },
  { x: 0, y: 70 },
  { x: 70, y: 50 },
];

const piece: Variants = {
  apart: (i: number) => ({ ...from[i], opacity: 0 }),
  together: (i: number) => ({ x: 0, y: 0, opacity: 1, transition: { duration: 0.7, delay: i * 0.08, ease } }),
};
const letter: Variants = {
  apart: (i: number) => ({ y: 60, opacity: 0, transition: { duration: 0.2, delay: i * 0.01 } }),
  together: (i: number) => ({ y: 0, opacity: 1, transition: { duration: 0.6, delay: 0.3 + i * 0.03, ease } }),
};

/** The R assembles on load and again on hover. `compact` folds the wordmark away, leaving the R. */
export default function Logo({ compact = false }: { compact?: boolean }) {
  const [run, setRun] = useState(0);
  const words = compact ? "apart" : "together";

  return (
    <motion.svg
      viewBox="0 0 552 143" height={30} width={116} role="img" aria-label="Design with Robin"
      className="overflow-hidden" onPointerEnter={() => setRun((r) => r + 1)}
    >
      <g key={run}>
        {markPaths.map((d, i) => (
          <motion.path key={i} d={d} custom={i} variants={piece} initial="apart" animate="together" fill="#fff" fillRule="evenodd" />
        ))}
      </g>
      {[...topPaths.map((d) => [d, "#ff8a4d"]), ...namePaths.map((d) => [d, "#fff"])].map(([d, fill], i) => (
        <motion.path key={i} d={d} custom={i} variants={letter} initial="apart" animate={words} fill={fill} fillRule="evenodd" />
      ))}
    </motion.svg>
  );
}
