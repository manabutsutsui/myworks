"use client";

import { useCallback, useRef, type CSSProperties } from "react";
import { clamp, useScrollFrame } from "@/lib/use-scroll-frame";

/** スクロールに合わせて、文節ごとに文字が明るくなる段落 */
export function ScrollText({ phrases, className = "" }: { phrases: string[]; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const update = useCallback((el: HTMLParagraphElement, vh: number) => {
    const rect = el.getBoundingClientRect();
    const p = clamp((vh * 0.85 - rect.top) / (rect.height + vh * 0.35));
    el.style.setProperty("--p", p.toFixed(4));
  }, []);
  useScrollFrame(ref, update);

  return (
    <p ref={ref} className={`scroll-text ${className}`} style={{ "--n": phrases.length } as CSSProperties}>
      {phrases.map((phrase, i) => (
        <span key={i} style={{ "--i": i } as CSSProperties}>
          {phrase}
        </span>
      ))}
    </p>
  );
}
