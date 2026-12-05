"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";

type Shape = { d: string; w: number; h: number; table: number[] };

const STEPS = 240;

// La cinta que baja por toda la página. Pasa por los elementos con data-ribbon
// y se va dibujando con el scroll.
export default function Ribbon() {
  const svg = useRef<SVGSVGElement>(null);
  const [shape, setShape] = useState<Shape | null>(null);
  const still = useReducedMotion();
  const { scrollY } = useScroll();
  const drawn = useSpring(0, { stiffness: 70, damping: 22 });

  useEffect(() => {
    const root = svg.current?.parentElement;
    if (!root) return;
    const measure = () => {
      const box = root.getBoundingClientRect();
      let d = "";
      let x = 0;
      let y = 0;
      let afterLoop = false;
      for (const el of root.querySelectorAll<HTMLElement>("[data-ribbon]")) {
        if (getComputedStyle(el).display === "none") continue;
        const r = el.getBoundingClientRect();
        const nx = r.left - box.left;
        const ny = r.top - box.top;
        const bend = (ny - y) * 0.5;
        if (!d) d = `M${nx} ${ny}`;
        else if (afterLoop) d += `C${x + (nx - x) * 0.7} ${y} ${nx} ${ny - bend * 1.4} ${nx} ${ny}`;
        else d += `C${x} ${y + bend} ${nx} ${ny - bend} ${nx} ${ny}`;
        afterLoop = el.dataset.ribbon === "loop";
        [x, y] = [nx, ny];
        if (afterLoop) {
          // un rulo: baja, da la vuelta por la derecha y sale hacia el costado
          const s = Math.min(58, box.width * 0.06);
          d += `C${x} ${y + 1.7 * s} ${x + 2 * s} ${y + 1.7 * s} ${x + 2 * s} ${y + 0.4 * s}`;
          d += `C${x + 2 * s} ${y - 0.9 * s} ${x - 0.7 * s} ${y - 0.7 * s} ${x - 0.7 * s} ${y + 0.8 * s}`;
          d += `C${x - 0.7 * s} ${y + 1.7 * s} ${x + 0.2 * s} ${y + 2.1 * s} ${x + 1.1 * s} ${y + 2.1 * s}`;
          x += 1.1 * s;
          y += 2.1 * s;
        }
      }
      if (!d) return;
      // a qué altura está cada tramo, para que la punta siga a la pantalla
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", d);
      const length = path.getTotalLength();
      const table = Array.from({ length: STEPS + 1 }, (_, i) => path.getPointAtLength((length * i) / STEPS).y);
      setShape({ d, w: box.width, h: box.height, table });
    };
    const watch = new ResizeObserver(measure);
    watch.observe(root);
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    if (!shape) return;
    const update = () => {
      const y = scrollY.get();
      const atEnd = y + window.innerHeight >= document.documentElement.scrollHeight - 4;
      const i = shape.table.findIndex((v) => v > y + window.innerHeight * 0.75);
      drawn.set(atEnd || i === -1 ? 1 : i / STEPS);
    };
    update();
    return scrollY.on("change", update);
  }, [shape, scrollY, drawn]);

  return (
    <svg ref={svg} className="ribbon" width={shape?.w ?? 0} height={shape?.h ?? 0} aria-hidden="true">
      {shape && <motion.path d={shape.d} style={{ pathLength: still ? 1 : drawn }} />}
    </svg>
  );
}
