import { site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="wrap flex flex-wrap items-center justify-between gap-4 border-t border-line py-8 text-xs text-mist">
      <p>© 2026 {site.name}</p>
      <p>Apple、App Storeは、Apple Inc.の商標です。</p>
    </footer>
  );
}
