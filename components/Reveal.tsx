"use client";

import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

// Aparece una sola vez, al llegar con el scroll
export function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

// El título del inicio sube palabra por palabra
export function Rise({ text }: { text: string }) {
  return (
    <h1 aria-label={text}>
      {text.split(" ").map((word, i) => (
        <span className="mask" key={i} aria-hidden="true">
          <motion.span initial={{ y: "115%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.1 + i * 0.09, ease }}>
            {word}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}
