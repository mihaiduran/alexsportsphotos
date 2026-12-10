"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navigation } from "@/lib/site";
import { ButtonLink } from "./button-link";

function useScrolled(threshold = 12) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > threshold);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [threshold]);
  return scrolled;
}

// Highlights the nav entry whose section crosses the middle of the viewport.
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id)?.closest("section"))
      .filter((section): section is HTMLElement => Boolean(section));
    if (!sections.length) return;
    const visible = new Set<HTMLElement>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target as HTMLElement);
        else visible.delete(entry.target as HTMLElement);
      }
      const current = sections.find((section) => visible.has(section));
      setActive(current ? ids[sections.indexOf(current)] : null);
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

const sectionIds = navigation.map(({ href }) => href.split("#")[1]);

export function SiteHeader() {
  const scrolled = useScrolled();
  const active = useActiveSection(sectionIds);

  return (
    <div className="h-20 shrink-0 bg-court desktop:h-24">
      <header className={`fixed inset-x-0 top-0 z-50 bg-court text-paper motion-safe:transition-shadow motion-safe:duration-300 ${scrolled ? "shadow-[0_1px_0_rgba(255,255,255,.1),0_8px_24px_-12px_rgba(0,0,0,.55)]" : ""}`}>
        <div className={`mx-auto flex w-[calc(100%-40px)] max-w-[1440px] items-center justify-between gap-3 motion-safe:transition-[height] motion-safe:duration-300 desktop:w-[calc(100%-112px)] desktop:gap-7 ${scrolled ? "h-16 desktop:h-[72px]" : "h-20 desktop:h-24"}`}>
          <Link href="/" className="shrink-0 font-display text-2xl font-extrabold tracking-[.01em] no-underline desktop:text-[1.9rem]">
            Alexsportsphotos<span className="text-accent" aria-hidden="true">.</span>
          </Link>
          <div className="ml-auto flex items-center">
            <nav aria-label="Hauptnavigation" className="mr-8 hidden items-center gap-9 border-r border-white/15 pr-8 desktop:flex">
              {navigation.map(({ label, href }, index) => {
                const isActive = active === sectionIds[index];
                return (
                  <Link
                    key={href}
                    href={href}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative py-1.5 text-base font-medium tracking-[.01em] no-underline transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:bg-accent after:transition-transform after:duration-300 hover:text-paper hover:after:scale-x-100 ${isActive ? "text-paper after:scale-x-100" : "text-paper/75 after:scale-x-0"}`}
                  >
                    {label}
                  </Link>
                );
              })}
            </nav>
            <ButtonLink href="/#kontakt" compact>Spiel anfragen</ButtonLink>
          </div>
        </div>
      </header>
    </div>
  );
}
