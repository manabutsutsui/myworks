"use client";

import { useEffect, type RefObject } from "react";

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

/**
 * 要素が画面付近にある間だけ、スクロールに合わせて update を呼ぶ。
 * update はコンポーネントの外で定義するか、useCallback で固定すること。
 */
export function useScrollFrame<T extends HTMLElement>(
  ref: RefObject<T | null>,
  update: (el: T, viewportHeight: number) => void,
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    let near = false;

    const run = () => {
      frame = 0;
      update(el, window.innerHeight);
    };
    const request = () => {
      if (near && !frame) frame = requestAnimationFrame(run);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        // 画面外に出た直後も一度更新し、端の値で確定させる
        if (!frame) frame = requestAnimationFrame(run);
      },
      { rootMargin: "20% 0px" },
    );
    observer.observe(el);
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, [ref, update]);
}
