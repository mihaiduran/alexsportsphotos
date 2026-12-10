import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { CourtLines } from "@/components/court-lines";

export const metadata: Metadata = { title: "Impressum", description: "Impressum von Alexsportsphotos", alternates: { canonical: "/impressum" }, robots: { index: false, follow: true }, openGraph: { title: "Impressum | Alexsportsphotos", description: "Impressum von Alexsportsphotos", url: "/impressum" }, twitter: { title: "Impressum | Alexsportsphotos", description: "Impressum von Alexsportsphotos" } };

export default function Page() {
  return (
<main id="inhalt" className="flex-1 legal-copy py-14 pb-[90px] mx-auto w-[min(1180px,calc(100%_-_2_*_clamp(20px,5vw,48px)))]">
  <h1>Impressum</h1>
  <h2>Angaben nach § 5 DDG</h2>
  <p>Alexandru Petru Grosu<br />Alexsportsphotos<br />Offinger Straße 1<br />86156 Augsburg</p>
  <h2>Kontakt</h2>
  <p>E-Mail: <a href="mailto:kontakt@alexsportsphotos.de">kontakt@alexsportsphotos.de</a><br />Instagram: <a href="https://www.instagram.com/alexsportsphotos.de/">@alexsportsphotos.de</a></p>
  <h2>Umsatzsteuer</h2>
  <p>Kleinunternehmer nach § 19 UStG. Es wird keine Umsatzsteuer berechnet.</p>
  <h2>Verantwortlich für den Inhalt</h2>
  <p>Alexandru Petru Grosu, Anschrift wie oben.</p>
  <h2>Verbraucherstreitbeilegung</h2>
  <p>Ich bin nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
  <h2>Bildrechte</h2>
  <p>Alle Fotos auf dieser Website: © Alexandru Petru Grosu. Sie dürfen nur mit meiner Erlaubnis verwendet werden. Bei jeder Veröffentlichung bin ich als Urheber zu nennen, zum Beispiel auf Instagram mit „Foto @alexsportsphotos.de“.</p>
</main>
  );
}
