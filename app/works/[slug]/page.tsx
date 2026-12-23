import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition, type CSSProperties } from "react";
import { Phone } from "@/components/Phone";
import { StoreLink } from "@/components/StoreLink";
import { works } from "@/data/works";

// 全ページを事前生成し、リンク側の prefetch で丸ごと先読みする。
// Suspense で分割するとアイコンの遷移アニメーションが途切れるため、分割の検証は外している。
export const instant = false;

export function generateStaticParams() {
  return works.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/works/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const work = works.find((w) => w.slug === slug);
  if (!work) return {};
  return { title: work.name, description: `${work.tagline}${work.description}` };
}

export default async function WorkPage({ params }: PageProps<"/works/[slug]">) {
  const { slug } = await params;
  const index = works.findIndex((w) => w.slug === slug);
  if (index < 0) notFound();
  const work = works[index];
  const next = works[(index + 1) % works.length];

  const facts = [
    ["App Storeでの名称", work.storeName],
    ["カテゴリ", work.category],
    ["価格", work.price],
    ["対応OS", "iOS 17.0以降"],
    ["リリース日", work.releasedAt],
  ];

  return (
    <main id="main" style={{ "--accent": work.color } as CSSProperties}>
      <div className="wrap pt-28 md:pt-40">
        <ViewTransition name={`icon-${work.slug}`} share="morph" default="none">
          <Image src={work.icon} alt="" sizes="160px" loading="eager" className="app-icon size-24 md:size-36" />
        </ViewTransition>
        <h1 className="detail-title">{work.name}</h1>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-8 md:mt-8">
          <p className="text-lg font-bold text-balance md:text-2xl">{work.tagline}</p>
          <StoreLink work={work} />
        </div>
      </div>

      <section aria-label="スクリーンショット" className="gallery" data-kind={work.kind}>
        <ul className="gallery-track" tabIndex={0} aria-label="スクリーンショット一覧（横にスクロールできます）">
          {work.shots.map((shot, i) => (
            <li key={shot.caption} className="gallery-item" style={{ "--i": i } as CSSProperties}>
              <figure>
                <Phone
                  shot={shot}
                  sizes={work.kind === "game" ? "(min-width: 768px) 900px, 84vw" : "(min-width: 768px) 340px, 64vw"}
                  eager={i === 0}
                  decorative
                />
                <figcaption className="mt-5 text-sm">{shot.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      <div className="wrap grid gap-16 py-20 md:grid-cols-2 md:gap-24 md:py-32">
        <div>
          <p className="text-lg leading-9 md:text-xl md:leading-10">{work.description}</p>
          <h2 className="mt-14 text-xl font-bold">できること</h2>
          <ul className="mt-5">
            {work.features.map((f) => (
              <li key={f} className="feature">
                {f}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xl font-bold">作品情報</h2>
          <dl className="mt-5">
            {facts.map(([term, value]) => (
              <div key={term} className="fact">
                <dt className="text-mist">{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          {work.termsUrl && work.privacyUrl && (
            <p className="mt-6 flex flex-wrap gap-6 text-sm">
              <a href={work.termsUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                利用規約
              </a>
              <a href={work.privacyUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                プライバシーポリシー
              </a>
            </p>
          )}
        </div>
      </div>

      <Link href={`/works/${next.slug}`} prefetch={true} className="next-work" style={{ "--accent": next.color } as CSSProperties}>
        <span className="wrap flex items-center justify-between gap-6">
          <span>
            <span className="block text-sm">次の作品</span>
            <span className="next-name">{next.name}</span>
          </span>
          <ViewTransition name={`icon-${next.slug}`} share="morph" default="none">
            <Image src={next.icon} alt="" sizes="128px" className="app-icon size-16 md:size-28" />
          </ViewTransition>
        </span>
      </Link>
    </main>
  );
}
