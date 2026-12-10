"use client";

import { useEffect, useRef, useState } from "react";

type Photo = { src: string; srcSet: string; alt: string; width: number; height: number };

export function PhotoGallery({ photos }: { photos: Photo[] }) {
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const thumbnails = useRef<(HTMLImageElement | null)[]>([]);
  const busy = useRef(false);
  const directionRef = useRef(0);
  const ignoreClickUntil = useRef(0);
  const animations = useRef(new Set<Animation>());
  const isOpen = active !== null;
  const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const play = (element: HTMLElement, frames: Keyframe[], duration: number) => {
    const animation = element.animate(frames, { duration, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" });
    animations.current.add(animation);
    return animation.finished.then(() => {}, () => {}).finally(() => { animations.current.delete(animation); });
  };
  const thumbnailTransform = (index: number) => {
    const image = imageRef.current;
    const thumbnail = thumbnails.current[index];
    if (!image || !thumbnail) return "scale(.85)";
    const target = thumbnail.getBoundingClientRect();
    const large = image.getBoundingClientRect();
    return `translate(${target.left - large.left}px, ${target.top - large.top}px) scale(${target.width / large.width}, ${target.height / large.height})`;
  };
  const photo = active === null ? null : photos[active];
  const move = async (direction: number) => {
    if (active === null || busy.current) return;
    if (reducedMotion()) { setActive((active + direction + photos.length) % photos.length); return; }
    busy.current = true;
    directionRef.current = direction;
    if (imageRef.current) await play(imageRef.current, [
      { transform: "translateY(0)", opacity: 1 },
      { transform: `translateY(${-direction * 22}%) scale(.97)`, opacity: 0 },
    ], 170);
    setActive((current) => current === null ? null : (current + direction + photos.length) % photos.length);
  };
  const close = async () => {
    if (active === null || busy.current) return;
    if (reducedMotion()) { setActive(null); return; }
    busy.current = true;
    const tasks: Promise<void>[] = [];
    if (imageRef.current) tasks.push(play(imageRef.current, [
      { transform: "none", opacity: 1 },
      { transform: thumbnailTransform(active), opacity: 1 },
    ], 420));
    if (dialogRef.current) {
      tasks.push(play(dialogRef.current, [{ backgroundColor: "rgba(7,12,22,.68)" }, { backgroundColor: "transparent" }], 420));
      dialogRef.current.querySelectorAll<HTMLElement>(".lightbox-toolbar, .lightbox-bottom").forEach((control) => {
        tasks.push(play(control, [{ opacity: 1 }, { opacity: 0 }], 140));
      });
    }
    await Promise.all(tasks);
    setActive(null);
    busy.current = false;
  };

  useEffect(() => {
    if (active === null || !directionRef.current || !imageRef.current) return;
    const direction = directionRef.current;
    directionRef.current = 0;
    void play(imageRef.current, [
      { transform: `translateY(${direction * 22}%) scale(.97)`, opacity: 0 },
      { transform: "none", opacity: 1 },
    ], 340).then(() => { busy.current = false; });
  }, [active]);

  useEffect(() => {
    if (!isOpen) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    const previousGutter = root.style.scrollbarGutter;
    root.style.scrollbarGutter = "stable";
    root.style.overflow = "hidden";
    dialog.showModal();
    closeRef.current?.focus({ preventScroll: true });
    if (!reducedMotion() && imageRef.current && active !== null) {
      busy.current = true;
      void play(dialog, [{ backgroundColor: "transparent" }, { backgroundColor: "rgba(7,12,22,.68)" }], 440);
      void play(imageRef.current, [
        { transform: thumbnailTransform(active), opacity: 1 },
        { transform: "none", opacity: 1 },
      ], 520).then(() => { busy.current = false; });
    }
    return () => {
      animations.current.forEach((animation) => animation.cancel());
      busy.current = false;
      root.style.overflow = previousOverflow;
      root.style.scrollbarGutter = previousGutter;
      if (dialog.open) dialog.close();
    };
  }, [isOpen]);

  return (
    <>
      <ul className="motion-gallery m-0 grid list-none grid-cols-2 gap-2.5 p-0 desktop:grid-cols-3 desktop:gap-3.5">
        {photos.map((item, index) => (
          <li key={item.src}>
            <button type="button" className="block w-full cursor-zoom-in border-0 bg-transparent p-0 text-left" aria-label={`Bild ${index + 1} groß ansehen: ${item.alt}`} aria-haspopup="dialog" onClick={() => setActive(index)}>
              <img ref={(element) => { thumbnails.current[index] = element; }} src={item.src} srcSet={item.srcSet} sizes="(min-width: 900px) 33vw, 50vw" width={item.width} height={item.height} alt={item.alt} loading="lazy" decoding="async" />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialogRef}
        className="photo-lightbox"
        aria-label="Bilder groß ansehen"
        onClose={() => setActive(null)}
        onCancel={(event) => { event.preventDefault(); void close(); }}
        onClick={(event) => {
          if (performance.now() < ignoreClickUntil.current) return;
          const target = event.target as HTMLElement;
          if (target === event.currentTarget || target.hasAttribute("data-lightbox-backdrop")) void close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
          if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
        }}
      >
        {photo && (
          <div className="lightbox-layout" data-lightbox-backdrop>
            <div className="lightbox-toolbar">
              <span className="text-sm font-medium tracking-wider text-paper/70">Alexsportsphotos</span>
              <button ref={closeRef} type="button" className="lightbox-control" aria-label="Bildansicht schließen" onClick={() => void close()}>Schließen <span aria-hidden="true" className="ml-2 text-2xl leading-none">&times;</span></button>
            </div>
            <figure
              className="lightbox-image-area"
              data-lightbox-backdrop
              onPointerDown={(event) => { if (event.pointerType === "touch") touchStart.current = { x: event.clientX, y: event.clientY }; }}
              onPointerCancel={() => { touchStart.current = null; }}
              onPointerUp={(event) => {
                const start = touchStart.current;
                touchStart.current = null;
                if (!start) return;
                const x = event.clientX - start.x;
                const y = event.clientY - start.y;
                                if (Math.max(Math.abs(x), Math.abs(y)) > 45) {
                  ignoreClickUntil.current = performance.now() + 400;
                  const delta = Math.abs(y) > Math.abs(x) ? y : x;
                  void move(delta < 0 ? 1 : -1);
                }
              }}
            >
              <img ref={imageRef} key={photo.src} src={photo.src} width={photo.width} height={photo.height} alt={photo.alt} className="lightbox-image" draggable={false} decoding="async" />
            </figure>
            <div className="lightbox-bottom">
              <div className="lightbox-navigation">
                <button type="button" className="lightbox-control" aria-label="Vorheriges Bild" onClick={() => move(-1)}>Zurück</button>
                <span aria-live="polite" aria-atomic="true" className="min-w-16 text-center text-sm text-paper/70 tabular-nums">{active! + 1} / {photos.length}</span>
                <button type="button" className="lightbox-control" aria-label="Nächstes Bild" onClick={() => move(1)}>Weiter</button>
              </div>
              <p className="m-0 max-w-[70ch] text-center text-sm text-paper/70">{photo.alt}</p>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}