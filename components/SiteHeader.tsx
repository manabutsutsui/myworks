const links = [
  { href: "#about", label: "About" },
  { href: "#works", label: "Works" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-ink/15 bg-beige/90 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-6 py-4 sm:px-10" aria-label="メイン">
        <a href="#top" className="flex items-center gap-4">
          <span className="font-display text-2xl tracking-wide uppercase">
            Manabu<sup className="ml-0.5 text-[10px]">®</sup>
          </span>
          <span className="hidden border-l border-ink/20 pl-4 text-[9px] leading-tight font-bold tracking-[0.2em] uppercase sm:block">
            Indie Developer
            <br />
            iOS · Games · Web
          </span>
        </a>

        <div className="flex items-center gap-6">
          <ul className="flex items-center text-[10px] font-bold tracking-[0.2em] uppercase sm:text-xs">
            {links.map((link) => (
              <li key={link.href} className="border-l border-ink/20 first:border-l-0">
                <a href={link.href} className="px-3 py-1 transition hover:text-accent sm:px-5">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <span aria-hidden className="hidden h-3 w-3 rounded-full bg-ink sm:block" />
        </div>
      </nav>
    </header>
  );
}
