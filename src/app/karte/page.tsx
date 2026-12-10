import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { CourtLines } from "@/components/court-lines";

export const metadata: Metadata = { title: "Alexandru Grosu", description: "Handball-Fotograf aus Augsburg. Kontakt speichern, Spiel anfragen, Galerien.", alternates: { canonical: "/karte" }, robots: { index: false, follow: true }, openGraph: { title: "Alexandru Grosu | Alexsportsphotos", description: "Handball-Fotograf aus Augsburg. Kontakt speichern, Spiel anfragen, Galerien.", url: "/karte" }, twitter: { title: "Alexandru Grosu | Alexsportsphotos", description: "Handball-Fotograf aus Augsburg. Kontakt speichern, Spiel anfragen, Galerien." } };

export default function Page() {
  return (
<main id="inhalt" className="flex-1 min-h-screen pt-14 pb-[72px] relative overflow-hidden bg-court-deep text-paper [&>svg]:top-1/2 [&>svg]:right-0 [&>svg]:h-[125%] [&>svg]:w-auto [&>svg]:-translate-y-1/2 [&>svg]:opacity-25 [&>svg]:desktop:opacity-40">
  <CourtLines />
  <div className="mx-auto w-[min(1180px,calc(100%_-_2_*_clamp(20px,5vw,48px)))] relative max-w-[520px] [&>h1]:mb-4 [&>h1]:text-[clamp(3.2rem,13vw,5.2rem)] [&>h1]:leading-[.9]">
    <h1>Alexandru Grosu</h1>
    <p className="text-[1.3rem] leading-[1.45] desktop:text-2xl">Handball-Fotograf aus Augsburg. Die meisten Bilder sind direkt nach Abpfiff online.</p>
    <div className="mt-7 flex flex-wrap gap-3 flex-col [&>a]:text-center">
      <ButtonLink href="/alexsportsphotos.vcf" download variant="primary">Kontakt speichern</ButtonLink>
      <ButtonLink href="https://galerie.alexsportsphotos.de/" variant="ghost">Zu den Galerien</ButtonLink>
      <ButtonLink href="/" variant="ghost">Zur Website</ButtonLink>
    </div>
    <h2 className="mt-11 text-[2rem]">Spiel anfragen</h2>
    <div className="mt-7 flex flex-wrap gap-3 flex-col [&>a]:text-center">
      
      <ButtonLink href="https://ig.me/m/alexsportsphotos.de" variant="primary">Auf Instagram schreiben</ButtonLink>
      <ButtonLink href="mailto:kontakt@alexsportsphotos.de?subject=Spiel%20anfragen&amp;body=Verein%20und%20Mannschaft%3A%20%0D%0ADatum%20und%20Anwurf%3A%20%0D%0AHalle%3A%20%0D%0A" variant="ghost">Mail schreiben</ButtonLink>
    </div>
  </div>
</main>
  );
}
