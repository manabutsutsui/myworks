import { Placeholder } from "@/components/Placeholder";
import { works, type Work } from "@/data/works";

function WorkCardBody({ work, index }: { work: Work; index: number }) {
  return (
    <>
      <div className="overflow-hidden">
        <Placeholder label={work.name} dark className="aspect-[4/3] w-full transition duration-500 group-hover:scale-105" />
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[10px] font-bold tracking-[0.2em]">{String(index + 1).padStart(3, "0")}</p>
          <h3 className="mt-1 text-base font-bold">{work.name}</h3>
          <p className="mt-1 text-xs leading-5 text-ink/60">{work.description}</p>
        </div>
        {work.appStoreUrl && (
          <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/40 text-sm transition group-hover:border-accent group-hover:bg-accent group-hover:text-white">
            →
          </span>
        )}
      </div>
    </>
  );
}

export function Works() {
  return (
    <section id="works" className="scroll-mt-16 border-b border-ink/15">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:px-10 lg:py-20">
        <div className="flex items-end justify-between gap-6">
          <p className="flex items-center gap-6 text-[10px] font-bold tracking-[0.3em] uppercase">
            <span>03</span>
            <span className="font-display text-3xl tracking-wide sm:text-4xl">Selected Works</span>
          </p>
          <p className="hidden text-[10px] font-bold tracking-[0.2em] text-ink/60 uppercase sm:block">iOS Apps &amp; Games</p>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 md:grid-cols-4">
          {works.map((work, index) => (
            <li key={work.id}>
              {work.appStoreUrl ? (
                <a href={work.appStoreUrl} target="_blank" rel="noopener noreferrer" aria-label={`${work.name}をApp Storeで見る`} className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">
                  <WorkCardBody work={work} index={index} />
                </a>
              ) : (
                <article className="group">
                  <WorkCardBody work={work} index={index} />
                </article>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
