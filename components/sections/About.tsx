import { Placeholder } from "@/components/Placeholder";

const services = ["iOS App Development", "Game Development", "UI / UX Design", "Web Development"];

export function About() {
  return (
    <section id="about" className="scroll-mt-16 border-b border-ink/15">
      <div className="mx-auto grid max-w-7xl md:grid-cols-12">
        <div className="flex flex-col px-6 py-14 sm:px-10 md:col-span-6 lg:col-span-4 lg:py-20">
          <p className="flex items-center gap-4 text-[10px] font-bold tracking-[0.3em] uppercase">
            <span>02</span>
            <span>About</span>
            <span aria-hidden className="h-px w-10 bg-ink" />
          </p>

          <h2 className="mt-8 font-display text-6xl leading-[0.9] uppercase sm:text-7xl">
            More Than
            <br />
            Code.
          </h2>

          <p className="mt-8 max-w-sm text-sm leading-7 text-ink/70">
            個人で iOS アプリとゲームを開発しています。毎日少しずつ続けられること、触って気持ちいいことを大切に、企画からデザイン・実装・公開までを一人で手がけています。
          </p>

          <a href="#works" className="mt-10 inline-flex w-fit items-center gap-3 text-[11px] font-bold tracking-[0.2em] uppercase transition hover:text-accent">
            Learn More <span aria-hidden>→</span>
          </a>
        </div>

        <div className="px-6 pb-14 sm:px-10 md:col-span-6 md:py-14 md:pl-0 lg:col-span-5 lg:pr-0 lg:py-20">
          <Placeholder label="About Image" className="aspect-[4/3] w-full md:h-full md:aspect-auto" />
        </div>

        <div className="flex flex-col border-t border-ink/15 px-6 py-14 sm:px-10 md:col-span-12 lg:col-span-3 lg:ml-10 lg:border-t-0 lg:border-l lg:py-20">
          <h3 className="font-display text-2xl tracking-wide uppercase">Services</h3>
          <span aria-hidden className="mt-3 h-px w-full bg-ink" />
          <ul className="mt-6 grid gap-4 text-sm md:grid-cols-2 lg:grid-cols-1">
            {services.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
          <a href="#contact" className="mt-10 inline-flex w-fit items-center gap-3 text-[11px] font-bold tracking-[0.2em] uppercase transition hover:text-accent lg:mt-auto">
            Get in Touch <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
