import { CopyEmail } from "@/components/CopyEmail";
import { GameStage } from "@/components/GameStage";
import { HeroRing } from "@/components/HeroRing";
import { ScrollText } from "@/components/ScrollText";
import { WorkPanel } from "@/components/WorkPanel";
import { WorkStack } from "@/components/WorkStack";
import { site } from "@/data/site";
import { apps, games, works } from "@/data/works";

const about = [
  "個人で",
  "iOSアプリと",
  "ゲームの開発、",
  "3DCG制作を",
  "しています。",
  "毎日少しずつ",
  "続けられること、",
  "触って",
  "気持ちいいことを",
  "大切に、",
  "企画から",
  "デザイン、",
  "実装、",
  "公開までを",
  "一人で",
  "手がけています。",
];

const skills = [
  { name: "SwiftUI", use: "iOSアプリ開発" },
  { name: "Unity", use: "ゲーム開発" },
  { name: "Blender", use: "3DCG制作" },
  { name: "UI / UX", use: "画面と体験の設計" },
];

export default function Home() {
  return (
    <main id="main">
      <section className="hero">
        <HeroRing works={works} />
        <h1 className="hero-title">
          <span className="hero-line">
            <span>創造を形に、</span>
          </span>
          <span className="hero-line">
            <span>世界中の人に届ける。</span>
          </span>
        </h1>
      </section>

      <section id="works" aria-labelledby="works-title">
        <div className="wrap pt-28 pb-16 md:pt-44 md:pb-24">
          <h2 id="works-title" className="section-title reveal">
            公開中の作品
          </h2>
          <p className="reveal mt-5 text-mist md:text-lg">
            アプリ{apps.length}本とゲーム{games.length}本を、App Storeで配信しています。
          </p>
        </div>
        <WorkStack>
          {apps.map((work) => (
            <WorkPanel key={work.slug} work={work} />
          ))}
        </WorkStack>
        {games.map((work) => (
          <GameStage key={work.slug} work={work} />
        ))}
      </section>

      <section id="about" aria-labelledby="about-title" className="wrap py-28 md:py-48">
        <h2 id="about-title" className="text-lg font-bold text-mist">
          自己紹介
        </h2>
        <ScrollText phrases={about} className="mt-8 md:mt-12" />
        <dl className="mt-20 md:mt-32">
          {skills.map((s) => (
            <div key={s.name} className="skill reveal">
              <dt className="wordmark text-3xl md:text-6xl">{s.name}</dt>
              <dd className="text-sm text-mist md:text-lg">{s.use}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="contact" aria-labelledby="contact-title" className="wrap pt-10 pb-28 md:pb-40">
        <h2 id="contact-title" className="section-title reveal">
          お問い合わせ
        </h2>
        <p className="reveal mt-5 max-w-xl leading-8 text-mist md:text-lg">
          アプリへのご意見やご要望、開発のご相談は、メールまたはXからお気軽にどうぞ。
        </p>
        <a href={`mailto:${site.email}`} className="contact-mail wordmark reveal">
          {site.email}
        </a>
        <div className="mt-8 flex flex-wrap gap-2">
          <CopyEmail email={site.email} />
          <a href={site.xUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
            X {site.xHandle}
          </a>
        </div>
      </section>
    </main>
  );
}
