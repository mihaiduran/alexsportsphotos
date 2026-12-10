import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { CourtLines } from "@/components/court-lines";

export const metadata: Metadata = { title: "Datenschutz", description: "Datenschutzerklärung von Alexsportsphotos", alternates: { canonical: "/datenschutz" }, robots: { index: false, follow: true }, openGraph: { title: "Datenschutz | Alexsportsphotos", description: "Datenschutzerklärung von Alexsportsphotos", url: "/datenschutz" }, twitter: { title: "Datenschutz | Alexsportsphotos", description: "Datenschutzerklärung von Alexsportsphotos" } };

export default function Page() {
  return (
<main id="inhalt" className="flex-1 legal-copy py-14 pb-[90px] mx-auto w-[min(1180px,calc(100%_-_2_*_clamp(20px,5vw,48px)))]">
  <h1>Datenschutz</h1>
  <h2>Verantwortlicher</h2>
  <p>Alexandru Petru Grosu, Alexsportsphotos, Offinger Straße 1, 86156 Augsburg<br />E-Mail: <a href="mailto:kontakt@alexsportsphotos.de">kontakt@alexsportsphotos.de</a></p>
  <h2>Kurz gesagt</h2>
  <p>Diese Website setzt keine Cookies, nutzt kein Tracking und keine Analyse-Tools. Schriften und Bilder liegen auf dem eigenen Server. Es werden keine Inhalte von Google, Instagram oder anderen Anbietern nachgeladen.</p>
  <h2>Hosting</h2>
  <p>Die Website liegt bei Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA. Beim Aufruf verarbeitet Cloudflare technisch notwendige Daten wie IP-Adresse, Zeitpunkt und aufgerufene Seite, um die Website auszuliefern und vor Angriffen zu schützen. Rechtsgrundlage ist mein berechtigtes Interesse an einer sicheren und schnellen Website (Art. 6 Abs. 1 lit. f DSGVO). Cloudflare ist nach dem EU-US Data Privacy Framework zertifiziert.</p>
  <h2>Kontakt per E-Mail oder Instagram</h2>
  <p>Wenn ihr mir schreibt, verarbeite ich eure Angaben (zum Beispiel Name, Verein, Termin), um die Anfrage zu beantworten und den Auftrag durchzuführen (Art. 6 Abs. 1 lit. b DSGVO). E-Mails an kontakt@alexsportsphotos.de werden von IONOS SE (Montabaur) an mein Postfach bei Google weitergeleitet. Für Nachrichten über Instagram gelten zusätzlich die Datenschutzbestimmungen von Meta. Anfragen lösche ich, wenn sie erledigt sind und keine Aufbewahrungspflicht besteht.</p>
  <h2>Galerien</h2>
  <p>Die Galerien liegen bei Pixieset Media Inc., Vancouver, Kanada. Wenn ihr eine Galerie öffnet oder dort Bilder herunterladet, verarbeitet Pixieset die dafür nötigen Daten in meinem Auftrag. Für Kanada gibt es einen Angemessenheitsbeschluss der EU-Kommission.</p>
  <h2>Fotos bei Spielen</h2>
  <p>Bei Spielen und Turnieren fotografiere ich im Auftrag von Vereinen und Veranstaltern. Wer nicht auf veröffentlichten Bildern erscheinen möchte, kann sich jederzeit bei mir melden. Ich entferne die betreffenden Bilder dann umgehend.</p>
  <h2>Eure Rechte</h2>
  <p>Ihr habt das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Außerdem könnt ihr euch bei einer Datenschutz-Aufsichtsbehörde beschweren, in Bayern beim Bayerischen Landesamt für Datenschutzaufsicht (BayLDA), Promenade 18, 91522 Ansbach.</p>
  <p>Stand: November 2026</p>
</main>
  );
}
