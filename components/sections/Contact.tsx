import { Placeholder } from "@/components/Placeholder";

const contactHref = "mailto:hello@example.com";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 overflow-hidden border-b border-ink/15">
      <div className="mx-auto grid max-w-7xl md:grid-cols-12">
        <div className="relative flex flex-col px-6 py-14 sm:px-10 md:col-span-6 lg:py-24">
          <p className="text-[10px] font-bold tracking-[0.3em]">04 / 04</p>

          <h2 className="mt-6 font-display text-[clamp(3.5rem,8vw,7rem)] leading-[0.88] uppercase">
            Let&apos;s
            <br />
            <span className="relative inline-block">
              Build
              <span aria-hidden className="absolute top-1/2 -right-2 -left-2 h-1.5 -rotate-3 bg-accent" />
            </span>
            <br />
            Together
          </h2>

          <svg aria-hidden viewBox="0 0 160 40" className="absolute top-24 right-6 hidden w-40 text-ink sm:block lg:top-32 lg:-right-10">
            <path d="M2 30 C 50 10, 100 6, 150 14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <path d="M134 4 L152 14 L136 26" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>

          <p className="mt-10 text-xs font-bold tracking-[0.2em] uppercase">Have a project in mind?</p>
          <p className="mt-2 text-sm leading-7 text-ink/70">アプリ開発やWebサイト制作のご相談はお気軽にどうぞ。</p>

          <a href={contactHref} className="mt-8 inline-flex w-fit items-center gap-4 bg-ink px-6 py-3 text-[11px] font-bold tracking-[0.2em] text-white uppercase transition hover:bg-accent">
            Contact Us <span aria-hidden>→</span>
          </a>
        </div>

        <div className="relative min-h-80 md:col-span-6">
          <Placeholder label="Contact Image" dark className="absolute inset-0" />
        </div>
      </div>
    </section>
  );
}
