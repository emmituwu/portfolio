"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import type { Content } from "@/lib/content";

const swap = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0 },
  transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
};

// Las pantallas de Wishly, en compu y en celular
export default function Screens({ label, tabs }: { label: string; tabs: Content["wishly"]["tabs"] }) {
  const [current, setCurrent] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const tab = tabs[current];

  const onKeyDown = (e: React.KeyboardEvent) => {
    const move = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!move) return;
    e.preventDefault();
    const next = (current + move + tabs.length) % tabs.length;
    setCurrent(next);
    buttons.current[next]?.focus();
  };

  return (
    <div className="screens">
      <div className="tabs" role="tablist" aria-label={label} onKeyDown={onKeyDown}>
        {tabs.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              buttons.current[i] = el;
            }}
            id={`tab-${t.id}`}
            type="button"
            role="tab"
            aria-selected={i === current}
            aria-controls="wishly-panel"
            tabIndex={i === current ? 0 : -1}
            onClick={() => setCurrent(i)}
          >
            {i === current && (
              <motion.span layoutId="tab" className="tab-pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
            )}
            <span className="tab-label">{t.label}</span>
          </button>
        ))}
      </div>
      <div className="stage" id="wishly-panel" role="tabpanel" aria-labelledby={`tab-${tab.id}`}>
        <div className="desktop">
          <AnimatePresence initial={false}>
            <motion.div key={tab.id} {...swap}>
              <Image src={tab.desktop} alt={tab.alt} width={1800} height={1209} sizes="(max-width: 800px) 92vw, 1000px" />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="phone">
          <AnimatePresence initial={false}>
            <motion.div key={tab.id} {...swap}>
              <Image src={tab.mobile} alt="" width={700} height={1436} sizes="240px" />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
