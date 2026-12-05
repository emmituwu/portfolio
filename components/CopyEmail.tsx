"use client";

import { useState } from "react";
import { EMAIL } from "@/lib/content";

export default function CopyEmail({ copy, copied }: { copy: string; copied: string }) {
  const [done, setDone] = useState(false);

  const onClick = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setDone(true);
      setTimeout(() => setDone(false), 2000);
    } catch {
      // sin permiso para copiar: el mail está escrito arriba
    }
  };

  return (
    <button type="button" className="button button-soft" onClick={onClick}>
      <span aria-live="polite">{done ? copied : copy}</span>
    </button>
  );
}
