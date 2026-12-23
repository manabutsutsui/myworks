"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef, useState, ViewTransition, type CSSProperties } from "react";
import { Phone } from "@/components/Phone";
import { StoreLink } from "@/components/StoreLink";
import type { Work } from "@/data/works";
import { clamp, useScrollFrame } from "@/lib/use-scroll-frame";

/** ピン留め区間のうち、スマホが起き上がるまでに使う割合 */
const RISE = 0.25;

export function GameStage({ work }: { work: Work }) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const count = work.shots.length;

  const update = useCallback(
    (el: HTMLElement, vh: number) => {
      const rect = el.getBoundingClientRect();
      const range = rect.height - vh;
      el.style.setProperty("--enter", clamp(1 - rect.top / vh).toFixed(4));
      if (range < vh * 0.5) {
        el.style.setProperty("--rise", "1");
        return;
      }
      const p = clamp(-rect.top / range);
      el.style.setProperty("--rise", clamp(p / RISE).toFixed(4));
      setActive(Math.min(count - 1, Math.floor(clamp((p - RISE) / (1 - RISE)) * count)));
    },
    [count],
  );
  useScrollFrame(ref, update);

  const show = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const range = el.offsetHeight - window.innerHeight;
    if (range < window.innerHeight * 0.5) return setActive(i);
    const p = RISE + ((i + 0.5) / count) * (1 - RISE);
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + range * p });
  };

  return (
    <article ref={ref} className="game" style={{ "--accent": work.color } as CSSProperties}>
      <div className="game-pin">
        <div className="game-curtain" aria-hidden />

        <div className="game-head">
          <h3 className="game-title">{work.name}</h3>
          <div className="max-w-md">
            <p className="font-bold text-balance md:text-xl">{work.tagline}</p>
            <p className="mt-2 hidden text-sm leading-7 text-mist md:block">{work.description}</p>
          </div>
        </div>

        <div className="game-screen">
          <div className="game-device">
            {work.shots.map((shot, i) => (
              <div key={shot.caption} className="game-shot" data-on={i <= active} aria-hidden={i !== active}>
                <Phone shot={shot} sizes="(min-width: 768px) 1100px, 92vw" />
              </div>
            ))}
          </div>
        </div>

        <div className="game-foot">
          <ol className="game-steps">
            {work.shots.map((shot, i) => (
              <li key={shot.caption}>
                <button type="button" onClick={() => show(i)} aria-current={i === active} className="game-step">
                  {shot.caption}
                </button>
              </li>
            ))}
          </ol>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <ViewTransition name={`icon-${work.slug}`} share="morph" default="none">
              <Image src={work.icon} alt="" sizes="64px" className="app-icon mr-1 hidden size-11 sm:block" />
            </ViewTransition>
            <StoreLink work={work} />
            <Link href={`/works/${work.slug}`} prefetch={true} className="btn btn-line" aria-label={`${work.name}の詳細を見る`}>
              詳細を見る
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
