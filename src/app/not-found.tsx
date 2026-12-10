import { ButtonLink } from "@/components/button-link";

export default function NotFound() {
return (
<main id="inhalt" className="flex-1 legal-copy py-14 pb-[90px] mx-auto w-[min(1180px,calc(100%_-_2_*_clamp(20px,5vw,48px)))]">
  <h1>Diese Seite gibt es nicht</h1>
  <p className="text-[1.3rem] leading-[1.45] desktop:text-2xl">Sucht ihr eine Galerie? Die findet ihr unter „Galerien“. Prüft sonst, ob der Link vollständig ist, auch mit dem Schrägstrich am Ende.</p>
  <div className="mt-7 flex flex-wrap gap-3"><ButtonLink href="https://galerie.alexsportsphotos.de/" variant="ink">Zu den Galerien</ButtonLink><ButtonLink href="/" variant="outline">Zur Startseite</ButtonLink></div>
</main>
);
}
