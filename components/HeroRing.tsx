"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { Phone } from "@/components/Phone";
import type { Work } from "@/data/works";

const mod = (n: number, m: number) => ((n % m) + m) % m;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);

const INTRO_MS = 2200;
const DEG_PER_PX = 0.28;

export function HeroRing({ works }: { works: Work[] }) {
  const step = 360 / works.length;
  const router = useRouter();
  const [front, setFront] = useState(0);

  const stageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const motion = useRef({
    angle: 0,
    target: 0,
    dragging: false,
    moved: 0,
    lastX: 0,
    lastMove: 0,
    velocity: 0,
    tiltX: 0,
    tiltY: 0,
    tiltXTarget: 0,
    tiltYTarget: 0,
    introDone: false,
  });

  useEffect(() => {
    const stage = stageRef.current;
    const ring = ringRef.current;
    if (!stage || !ring) return;
    const m = motion.current;
    const items = Array.from(ring.querySelectorAll<HTMLElement>("[data-item]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) m.introDone = true;

    let frame = 0;
    let start = 0;
    let last = 0;

    const tick = (now: number) => {
      start ||= now;
      const dt = Math.min(48, now - (last || now));
      last = now;

      let intro = 1;
      if (!m.introDone) {
        const t = Math.min(1, (now - start) / INTRO_MS);
        intro = easeOut(t);
        if (t === 1) m.introDone = true;
      }

      const follow = reduced.matches ? 1 : 1 - Math.exp(-dt / (m.dragging ? 40 : 150));
      m.angle += (m.target - m.angle) * follow;
      m.tiltX += (m.tiltXTarget - m.tiltX) * (1 - Math.exp(-dt / 220));
      m.tiltY += (m.tiltYTarget - m.tiltY) * (1 - Math.exp(-dt / 220));

      const scroll = reduced.matches ? 0 : window.scrollY * 0.09;
      const angle = m.angle - (1 - intro) * 260 - scroll + m.tiltY;
      ring.style.setProperty("--spin", `${angle.toFixed(3)}deg`);
      ring.style.setProperty("--tilt", `${(-7 + m.tiltX).toFixed(3)}deg`);
      ring.style.setProperty("--open", intro.toFixed(4));
      items.forEach((item, i) => {
        const depth = (1 - Math.cos(((i * step + angle) * Math.PI) / 180)) / 2;
        item.style.setProperty("--dim", (depth * 0.6).toFixed(3));
      });
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(stage);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [step]);

  const settle = (turns: number) => {
    motion.current.target = -turns * step;
    setFront(mod(turns, works.length));
  };
  const currentTurns = () => Math.round(-motion.current.target / step);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const m = motion.current;
    m.dragging = true;
    m.moved = 0;
    m.velocity = 0;
    m.lastX = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const m = motion.current;
    if (e.pointerType === "mouse" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const rect = e.currentTarget.getBoundingClientRect();
      m.tiltYTarget = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
      m.tiltXTarget = -((e.clientY - rect.top) / rect.height - 0.5) * 7;
    }
    if (!m.dragging) return;
    const dx = e.clientX - m.lastX;
    m.lastX = e.clientX;
    m.moved += Math.abs(dx);
    m.velocity = m.velocity * 0.6 + dx * 0.4;
    m.lastMove = e.timeStamp;
    m.target += dx * DEG_PER_PX;
    setFront(mod(Math.round(-m.target / step), works.length));
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const m = motion.current;
    if (!m.dragging) return;
    m.dragging = false;
    if (m.moved < 6 && e.type === "pointerup") {
      // クリック: 正面なら詳細へ、それ以外は正面まで回す
      const hit = document
        .elementsFromPoint(e.clientX, e.clientY)
        .map((el) => el.closest<HTMLElement>("[data-item]"))
        .find(Boolean);
      const index = hit ? Number(hit.dataset.item) : -1;
      if (index === front) router.push(`/works/${works[front].slug}`);
      else if (index >= 0) {
        const turns = currentTurns();
        let diff = mod(index - turns, works.length);
        if (diff > works.length / 2) diff -= works.length;
        settle(turns + diff);
        return;
      }
    }
    // 指を止めてから離したときは、惰性をつけない
    if (e.timeStamp - m.lastMove > 80) m.velocity = 0;
    settle(Math.round(-(m.target + m.velocity * 8 * DEG_PER_PX) / step));
  };

  const work = works[front];

  return (
    <>
      <div
        ref={stageRef}
        className="ring-stage"
        style={{ "--accent": work.color } as CSSProperties}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerLeave={() => {
          motion.current.tiltXTarget = 0;
          motion.current.tiltYTarget = 0;
        }}
        aria-hidden
      >
        <div ref={ringRef} className="ring">
          <div className="ring-floor" />
          {works.map((w, i) => (
            <div
              key={w.slug}
              data-item={i}
              className="ring-item"
              style={{ "--a": `${i * step}deg`, "--c": w.color } as CSSProperties}
            >
              <div className="ring-face">
                <Phone shot={w.shots[0]} sizes="(min-width: 768px) 320px, 45vw" eager decorative />
                <span className="ring-dim" />
              </div>
              <div className="ring-face ring-back">
                <div className={`phone ${w.kind === "game" ? "phone-landscape" : ""} ring-shell`}>
                  <Image src={w.icon} alt="" sizes="80px" draggable={false} className="ring-shell-icon" />
                </div>
                <span className="ring-dim" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="hero-now">
        <div aria-live="polite">
          <div key={work.slug} className="hero-now-text">
            <p className="text-lg font-bold md:text-xl">{work.name}</p>
            <p className="mt-1 text-sm text-mist">{work.tagline}</p>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2">
          <button type="button" className="btn-round" aria-label="前の作品" onClick={() => settle(currentTurns() - 1)}>
            <svg aria-hidden viewBox="0 0 16 16" className="size-4">
              <path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.8" />
            </svg>
          </button>
          <button type="button" className="btn-round" aria-label="次の作品" onClick={() => settle(currentTurns() + 1)}>
            <svg aria-hidden viewBox="0 0 16 16" className="size-4">
              <path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" />
            </svg>
          </button>
          <Link href={`/works/${work.slug}`} prefetch={true} className="btn btn-line ml-1" aria-label={`${work.name}の詳細を見る`}>
            詳細を見る
          </Link>
        </div>
      </div>
    </>
  );
}
