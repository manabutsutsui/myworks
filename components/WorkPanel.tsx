import Image from "next/image";
import Link from "next/link";
import { ViewTransition, type CSSProperties } from "react";
import { Phone } from "@/components/Phone";
import { StoreLink } from "@/components/StoreLink";
import type { Work } from "@/data/works";

export function WorkPanel({ work }: { work: Work }) {
  const shots = work.shots.slice(0, 3);
  return (
    <article className="panel" style={{ "--accent": work.color } as CSSProperties}>
      <div className="panel-inner">
        <div className="panel-plate" aria-hidden />
        <div className="panel-text">
          <ViewTransition name={`icon-${work.slug}`} share="morph" default="none">
            <Image src={work.icon} alt="" sizes="96px" className="app-icon size-14 md:size-20" />
          </ViewTransition>
          <h3 className="panel-title">{work.name}</h3>
          <p className="mt-3 font-bold text-balance md:mt-5 md:text-xl">{work.tagline}</p>
          <p className="panel-desc">{work.description}</p>
          <div className="mt-5 flex flex-wrap gap-2 md:mt-9">
            <StoreLink work={work} />
            <Link href={`/works/${work.slug}`} prefetch={true} className="btn btn-line" aria-label={`${work.name}の詳細を見る`}>
              詳細を見る
            </Link>
          </div>
        </div>
        <div className="panel-phones" data-count={shots.length}>
          {shots.map((shot, i) => (
            <div key={shot.caption} className="panel-phone" style={{ "--i": i } as CSSProperties}>
              <Phone shot={shot} sizes="(min-width: 768px) 360px, 45vw" />
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
