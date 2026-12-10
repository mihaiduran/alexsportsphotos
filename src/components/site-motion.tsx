"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Progressive enhancement: content stays readable without JavaScript. */
export function SiteMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dispose = () => {};
    const setup = () => {
      dispose();
      if (preference.matches) return;
      const root = document.documentElement;
      const animations: Animation[] = [];
      const cleanups: (() => void)[] = [];
      const targets = Array.from(document.querySelectorAll<HTMLElement>(
        "main section:not(.motion-hero) h2, main section:not(.motion-hero) li, main section:not(.motion-hero) p, main section:not(.motion-hero) tr, main section:not(.motion-hero) details, main section:not(.motion-hero) address, main section:not(.motion-hero) .motion-button, .legal-copy > *, footer > div"
      ));
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const target = entry.target as HTMLElement;
          target.removeAttribute("data-reveal-pending");
          const siblings = target.parentElement ? Array.from(target.parentElement.children) : [];
          const delay = Math.min(Math.max(siblings.indexOf(target), 0) * 55, 220);
          animations.push(target.animate([
            { opacity: 0, transform: "translateY(24px)" },
            { opacity: 1, transform: "translateY(0)" },
          ], { duration: 750, delay, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" }));
          observer.unobserve(target);
        });
      }, { rootMargin: "0px 0px -24px 0px", threshold: 0 });
      // Do not animate nested paragraphs separately inside cards or accordions.
      const selected = new Set(targets);
      targets.forEach((target) => {
        let parent = target.parentElement;
        while (parent) {
          if (selected.has(parent)) return;
          parent = parent.parentElement;
        }
        if (target.getBoundingClientRect().top > window.innerHeight) target.setAttribute("data-reveal-pending", "");
        observer.observe(target);
      });
      let frame = 0;
      const update = () => {
        frame = 0;
        const distance = root.scrollHeight - window.innerHeight;
        const remaining = distance - window.scrollY;
        const wasComplete = root.hasAttribute("data-scroll-complete");
        const reachedBottom = distance > 20 && remaining <= 3;
        // A reset margin avoids retriggering during small overscroll bounces.
        if (reachedBottom && !wasComplete) root.setAttribute("data-scroll-complete", "");
        else if (wasComplete && (remaining > 80 || distance <= 20)) root.removeAttribute("data-scroll-complete");
        const progress = reachedBottom ? 1 : distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;
        root.style.setProperty("--reading-progress", String(progress));
      };
      const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      update();
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        document.querySelectorAll<HTMLElement>(".motion-gallery li").forEach((card) => {
          let pointerFrame = 0;
          const move = (event: PointerEvent) => {
            cancelAnimationFrame(pointerFrame);
            pointerFrame = requestAnimationFrame(() => {
              const rect = card.getBoundingClientRect();
              const x = (event.clientX - rect.left) / rect.width;
              const y = (event.clientY - rect.top) / rect.height;
              card.style.setProperty("--photo-x", ((x - .5) * 12) + "px");
              card.style.setProperty("--photo-y", ((y - .5) * 12) + "px");
            });
          };
          const leave = () => {
            cancelAnimationFrame(pointerFrame);
            card.style.setProperty("--photo-x", "0px");
            card.style.setProperty("--photo-y", "0px");
          };
          card.addEventListener("pointermove", move);
          card.addEventListener("pointerleave", leave);
          cleanups.push(() => {
            card.removeEventListener("pointermove", move);
            card.removeEventListener("pointerleave", leave);
            leave();
          });
        });
      }
      dispose = () => {
        observer.disconnect();
        animations.forEach((animation) => animation.cancel());
        targets.forEach((target) => target.removeAttribute("data-reveal-pending"));
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        cancelAnimationFrame(frame);
        cleanups.forEach((cleanup) => cleanup());
        root.style.removeProperty("--reading-progress");
        root.removeAttribute("data-scroll-complete");
      };
    };
    setup();
    preference.addEventListener("change", setup);
    return () => { dispose(); preference.removeEventListener("change", setup); };
  }, [pathname]);

  return <div className="reading-progress" aria-hidden="true" />;
}
