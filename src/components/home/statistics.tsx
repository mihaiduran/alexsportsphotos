"use client";

import { useEffect, useRef } from "react";

// Update these totals when the photographer's real figures change.
const statistics = [
  { value: 1537, duration: 2600, steepness: 7.5, label: "Bearbeitete Bilder", detail: "Spielmomente. Ausgewählt und bearbeitet." },
  { value: 41, duration: 2600, steepness: 7.5, label: "Fotografierte Spiele", detail: "Vom Anwurf bis zum letzten Jubel." },
  { value: 34, duration: 2500, steepness: 3, label: "Teams vor der Kamera", detail: "Mannschaften und ihre Spielmomente." },
];
const formatNumber = new Intl.NumberFormat("de-DE");

export function Statistics() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const numbers = section.querySelectorAll<HTMLElement>("[data-stat-number]");
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let started = false;
    const updateNumber = (number: HTMLElement, value: number) => {
      const slots = number.querySelectorAll<HTMLElement>("[data-digit]");
      const characters = formatNumber.format(value).padStart(slots.length, " ");
      slots.forEach((slot, index) => {
        const current = slot.querySelector<HTMLElement>("[data-digit-current]")!;
        if (current.textContent !== characters[index]) current.textContent = characters[index];
      });
    };
    const render = (progress: number) => {
      numbers.forEach((number, index) => {
        updateNumber(number, Math.floor(statistics[index].value * progress));
      });
    };
    const finish = () => {
      cancelAnimationFrame(frame);
      render(1);
    };
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting) || started) return;
      started = true;
      observer.disconnect();
      if (preference.matches) { finish(); return; }
      // Briefly show zero; frame timestamps can precede performance.now().
      const start = performance.now() + 90;
      const tick = (now: number) => {
        const elapsed = Math.max(0, now - start);
        let running = false;
        numbers.forEach((number, index) => {
          const stat = statistics[index];
          const progress = Math.min(1, Math.max(0, elapsed / stat.duration));
          // Normalize elapsed time to 0..1, ease that percentage, then scale
          // to any total. No thresholds depend on the number of pictures.
          const fraction = -Math.expm1(-stat.steepness * progress)
            / -Math.expm1(-stat.steepness);
          const value = progress === 1 ? stat.value : Math.floor(stat.value * fraction);
          updateNumber(number, value);
          if (progress < 1) running = true;
        });
        if (running) frame = requestAnimationFrame(tick);
      };
      render(0);
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.3 });
    if (!preference.matches) render(0);
    observer.observe(section);
    const onPreferenceChange = () => { if (preference.matches) finish(); };
    preference.addEventListener("change", onPreferenceChange);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      preference.removeEventListener("change", onPreferenceChange);
    };
  }, []);

  return (
    <section ref={sectionRef} aria-labelledby="statistiken" className="border-t border-court/15 bg-paper py-16 desktop:py-24">
      <div className="mx-auto w-[min(1180px,calc(100%_-_2_*_clamp(20px,5vw,48px)))]">
        <h2 id="statistiken" className="mb-10 desktop:mb-14">Spielmomente in Zahlen.</h2>
        <dl className="m-0 grid gap-9 desktop:grid-cols-[1.35fr_1fr_1fr] desktop:gap-0">
          {statistics.map((stat, index) => (
            <div key={stat.label} className={`flex flex-col border-t border-court/15 pt-6 desktop:pt-0 desktop:border-t-0 ${index > 0 ? "desktop:border-l desktop:pl-10" : "desktop:pr-10"}`}>
              <dt className="order-2 mt-3 text-xl font-semibold">{stat.label}</dt>
              <dd className="order-1 m-0 font-display text-[clamp(5rem,15vw,8rem)] leading-[.9] font-extrabold tracking-[-.03em] text-accent tabular-nums">
                <span aria-hidden="true" data-stat-number className="stat-number">
                  {Array.from(formatNumber.format(stat.value)).map((character, digitIndex) => (
                    <span key={digitIndex} data-digit className={character === "." ? "stat-digit stat-separator" : "stat-digit"}>
                      <span data-digit-current>{character}</span>
                    </span>
                  ))}
                </span>
                <span className="sr-only">{formatNumber.format(stat.value)}</span>
              </dd>
              <dd className="order-3 m-0 mt-2 max-w-[28ch] text-base text-muted">{stat.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}