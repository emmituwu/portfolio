"use client";

import { MotionConfig } from "motion/react";

// Si la persona pidió menos movimiento en su sistema, se sacan los desplazamientos
export default function Motion({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
