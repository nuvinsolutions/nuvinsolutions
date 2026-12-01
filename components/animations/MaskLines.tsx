"use client";

import { m, useReducedMotion } from "motion/react";
import { DURATION, EASE, STAGGER } from "@/lib/motion";

/** Line-by-line masked headline reveal. Render inside an <h1>/<h2>. */
export function MaskLines({
  lines,
  lineClassName,
  highlightWords = [],
  highlightClassName = "text-royal",
  delay = 0.15,
  nowrap = true,
}: {
  lines: string[];
  /** Optional class per line index, e.g. { 2: "text-royal" } */
  lineClassName?: Record<number, string>;
  highlightWords?: string[];
  highlightClassName?: string;
  delay?: number;
  nowrap?: boolean;
}) {
  const reduce = useReducedMotion();

  return (
    <>
      {lines.map((line, i) => (
        <span key={line} className="block overflow-x-visible overflow-y-clip pt-[0.18em] -mt-[0.18em] pb-[0.18em] -mb-[0.18em]">
          <m.span
            data-reveal
            className={`block ${nowrap ? "md:whitespace-nowrap" : "whitespace-normal"} ${lineClassName?.[i] ?? ""}`}
            initial={reduce ? false : { y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: reduce ? 0.15 : DURATION.hero, ease: EASE, delay: delay + i * STAGGER * 1.4 }}
          >
            {highlightWords.length > 0
              ? line.split(/(\s+)/).map((part, partIndex) =>
                  highlightWords.includes(part) ? (
                    <span key={partIndex} className={highlightClassName}>
                      {part}
                    </span>
                  ) : (
                    part
                  ),
                )
              : line}
          </m.span>
        </span>
      ))}
    </>
  );
}
