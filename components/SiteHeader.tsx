import Link from "next/link";
import { site } from "@/data/site";

const links = [
  { href: "/#works", label: "作品" },
  { href: "/#about", label: "自己紹介" },
  { href: "/#contact", label: "お問い合わせ" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/" className="header-pill wordmark py-3 text-sm md:text-base">
        {site.name}
      </Link>
      <nav aria-label="メインメニュー" className="header-pill">
        <ul className="flex gap-4 text-xs font-bold md:gap-8 md:text-sm">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="link-line block py-3">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
