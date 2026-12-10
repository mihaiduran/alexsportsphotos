import Link from "next/link";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer relative shrink-0 bg-court py-7 text-[.95rem] text-paper/80">
      <div className="mx-auto flex w-[min(1180px,100%-2*clamp(20px,5vw,48px))] flex-wrap justify-between gap-x-6 gap-y-3">
        <p className="m-0">© 2026 Alexsportsphotos. Alle Fotos sind urheberrechtlich geschützt.</p>
        <nav aria-label="Rechtliches" className="flex flex-wrap gap-5">
          <Link href="/impressum">Impressum</Link>
          <Link href="/datenschutz">Datenschutz</Link>
          <a href={site.instagram}>Instagram</a>
        </nav>
      </div>
    </footer>
  );
}
