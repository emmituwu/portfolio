"use client";

import { motion, useReducedMotion, useSpring } from "motion/react";
import { useState } from "react";

// El moño: primero se dibuja el contorno y después aparece el color.
const LEFT = "M226 168C188 98 92 34 50 66C14 94 30 206 72 236C116 264 190 226 226 190Z";
const RIGHT = "M254 168C290 92 384 26 428 58C466 88 452 200 410 232C366 262 290 226 254 190Z";
const TAIL_LEFT = "M228 190C212 246 170 300 112 344L150 350L160 388C214 334 246 268 250 200Z";
const TAIL_RIGHT = "M252 190C268 244 308 296 366 336L330 346L324 384C268 334 236 268 230 200Z";
const KNOT = "M224 158C232 150 248 150 256 158C264 170 264 188 256 200C248 208 232 208 224 200C216 188 216 170 224 158Z";
const FOLDS = [
  "M220 174C186 148 138 132 104 138",
  "M220 184C188 184 150 194 126 208",
  "M260 174C294 146 342 128 378 134",
  "M260 184C292 184 330 192 354 206",
];

const once = { once: true, amount: 0.2 } as const;
const center = { transformOrigin: "240px 180px", transformBox: "view-box" } as const;

function Part({ d, delay, fill }: { d: string; delay: number; fill: string }) {
  return (
    <>
      <motion.path d={d} fill={fill} variants={{ off: { opacity: 0 }, on: { opacity: 1, transition: { delay: delay + 0.75, duration: 0.6 } } }} />
      <motion.path d={d} className="bow-line" variants={{ off: { pathLength: 0 }, on: { pathLength: 1, transition: { delay, duration: 1, ease: [0.65, 0, 0.35, 1] } } }} />
    </>
  );
}

// Con label es un botón: al tocarlo se vuelve a atar
export default function Bow({ label }: { label?: string }) {
  const still = useReducedMotion();
  const [tied, setTied] = useState(0);
  const loops = useSpring(0, { stiffness: 120, damping: 9 });
  const tails = useSpring(0, { stiffness: 90, damping: 8 });

  const follow = (e: React.PointerEvent<HTMLElement>) => {
    if (still || e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    loops.set(x * 12);
    tails.set(x * -16);
  };
  const rest = () => {
    loops.set(0);
    tails.set(0);
  };

  const art = (
    <motion.svg key={tied} viewBox="0 0 480 400" aria-hidden="true" initial="off" whileInView="on" viewport={once}>
      <motion.g style={{ rotate: tails, ...center }}>
        <Part d={TAIL_LEFT} delay={0.5} fill="var(--ribbon-deep)" />
        <Part d={TAIL_RIGHT} delay={0.6} fill="var(--ribbon-deep)" />
      </motion.g>
      <motion.g style={{ rotate: loops, ...center }}>
        <g className="sway-left">
          <Part d={LEFT} delay={0.15} fill="var(--ribbon)" />
        </g>
        <g className="sway-right">
          <Part d={RIGHT} delay={0.3} fill="var(--ribbon)" />
        </g>
        {FOLDS.map((d, i) => (
          <motion.path
            key={d}
            d={d}
            className="bow-line bow-fold"
            variants={{ off: { pathLength: 0, opacity: 0 }, on: { pathLength: 1, opacity: 1, transition: { delay: 1.1 + i * 0.08, duration: 0.5 } } }}
          />
        ))}
        <Part d={KNOT} delay={0} fill="var(--ribbon-light)" />
      </motion.g>
    </motion.svg>
  );

  if (!label) {
    return <div className="bow" onPointerMove={follow} onPointerLeave={rest}>{art}</div>;
  }
  return (
    <button type="button" className="bow" aria-label={label} onClick={() => setTied((n) => n + 1)} onPointerMove={follow} onPointerLeave={rest}>
      {art}
    </button>
  );
}
