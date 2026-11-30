const links = [
  { href: "#about", label: "About" },
  { href: "#works", label: "Works" },
  { href: "#contact", label: "Contact" },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <a href="#top" className="font-display text-2xl tracking-wide uppercase">
          Manabu<sup className="ml-0.5 text-[10px]">®</sup>
        </a>
        <ul className="flex gap-8 text-[10px] font-bold tracking-[0.2em] uppercase">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition hover:text-accent">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="flex items-center gap-4 text-[10px] tracking-[0.15em] text-ink/60 uppercase">
          <span aria-hidden className="hidden h-px w-16 bg-ink/40 sm:block" />© 2026 Manabu Developer. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
