"use client";

import { useCallback, useRef, type FocusEvent, type ReactNode } from "react";
import { clamp, useScrollFrame } from "@/lib/use-scroll-frame";

/** 直下の各パネルに --enter（入場の進み具合）と --cover（次に覆われた割合）を渡す */
export function WorkStack({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  const update = useCallback((el: HTMLDivElement, vh: number) => {
    const panels = Array.from(el.children) as HTMLElement[];
    const tops = panels.map((p) => p.getBoundingClientRect().top);
    panels.forEach((panel, i) => {
      const next = tops[i + 1];
      panel.style.setProperty("--enter", clamp(1 - tops[i] / vh).toFixed(4));
      panel.style.setProperty("--cover", next === undefined ? "0" : clamp(1 - next / vh).toFixed(4));
    });
  }, []);
  useScrollFrame(ref, update);

  // 重なったパネルの中へキーボードで移動したとき、そのパネルが見える位置まで戻す
  const onFocus = (e: FocusEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || !e.target.matches(":focus-visible")) return;
    const panels = Array.from(el.children) as HTMLElement[];
    const index = panels.findIndex((p) => p.contains(e.target));
    if (index < 0) return;
    const before = panels.slice(0, index).reduce((sum, p) => sum + p.offsetHeight, 0);
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + before, behavior: "instant" });
  };

  return (
    <div ref={ref} onFocus={onFocus}>
      {children}
    </div>
  );
}
