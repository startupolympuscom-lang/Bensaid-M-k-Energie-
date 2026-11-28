"use client";

import type { ReactNode } from "react";
import { openMekou } from "@/components/mekou/openMekou";

/** Button that opens Mekou AI (and optionally asks `question`). */
export function AskMekouButton({
  question,
  className,
  children,
}: {
  question?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      className={className}
      aria-haspopup="dialog"
      onClick={() => openMekou(question)}
    >
      {children}
    </button>
  );
}
