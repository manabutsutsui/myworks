import Image from "next/image";
import heroImage from "@/public/section/hero.png";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-ink/15">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 pt-10 pb-16 sm:px-10 md:grid-cols-12 lg:pt-16 lg:pb-24">
        <div className="relative z-10 flex flex-col md:col-span-7">
          <p className="text-[10px] font-bold tracking-[0.3em]">01 / 04</p>

          <h1 className="mt-6 font-display text-[clamp(3.5rem,8.5vw,8.5rem)] leading-[0.88] whitespace-nowrap uppercase">
            <span className="block">Indie Apps,</span>
            <span className="block">Big Habits.</span>
          </h1>

          <p className="mt-8 max-w-md text-lg leading-6 font-bold tracking-[0.2em] uppercase">
            創造を形に
            <br />
            世界中の人に届ける
          </p>

          <span aria-hidden className="mt-8 h-px w-12 bg-ink" />

          <a href="#works" className="mt-8 inline-flex w-fit items-center gap-4 bg-accent px-6 py-3 text-[11px] font-bold tracking-[0.2em] text-white uppercase transition hover:bg-ink">
            作品を観る <span aria-hidden>→</span>
          </a>
        </div>

        <div className="relative mx-auto w-full max-w-md md:col-span-5 md:max-w-none md:self-center">
          <Image src={heroImage} alt="読書カレンダーのカレンダー画面を表示したiPhone" sizes="(min-width: 768px) 40vw, 90vw" loading="eager" fetchPriority="high" className="relative mx-auto h-auto w-full max-w-sm drop-shadow-[0_30px_40px_rgb(0_0_0/0.25)]" />
          <p className="absolute -bottom-4 -left-4 bg-beige px-4 py-2 font-display text-lg tracking-wide uppercase sm:text-xl">Make it daily.</p>
        </div>
      </div>

      <p aria-hidden className="absolute right-4 bottom-8 hidden text-[9px] font-bold tracking-[0.3em] uppercase [writing-mode:vertical-rl] xl:block">
        Scroll —
      </p>
    </section>
  );
}
