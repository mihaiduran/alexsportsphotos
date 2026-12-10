import { PhotoGallery } from "@/components/photo-gallery";
import { ButtonLink } from "@/components/button-link";
import { CourtLines } from "@/components/court-lines";

export function Services() {
  return (
<section className="relative py-[clamp(56px,9vw,120px)] bg-paper text-court" aria-labelledby="leistung">
    <div className="mx-auto w-[min(1180px,calc(100%_-_2_*_clamp(20px,5vw,48px)))] grid gap-7 desktop:grid-cols-[4fr_7fr] desktop:items-start desktop:gap-16 [&>h2]:desktop:text-[clamp(2.6rem,4vw,3.6rem)]">
      <h2 id="leistung">Das bekommt euer Team</h2>
      <ul className="m-0 list-none p-0 [&>li]:relative [&>li]:max-w-[62ch] [&>li]:border-b-2 [&>li]:border-court/15 [&>li]:py-[18px] [&>li]:pl-[26px] [&>li]:desktop:py-[22px] [&>li]:desktop:text-[1.35rem] [&>li]:desktop:leading-[1.45] [&>li:first-child]:pt-0 [&>li]:before:absolute [&>li]:before:top-[30px] [&>li]:before:left-0 [&>li]:before:h-[3px] [&>li]:before:w-3 [&>li]:before:bg-court [&>li]:before:content-[''] [&>li:first-child]:before:top-3">
        <li><strong>Rund 130 bearbeitete Bilder pro Spiel.</strong> Aktion, Jubel, Bank und Mannschaftsfoto.</li>
        <li><strong>Die meisten online direkt nach Abpfiff.</strong> Ich bearbeite schon während des Spiels. Gibt es in der Halle kein Internet, kommen sie am selben Tag.</li>
        <li><strong>Kurze Videoclips</strong> für euren Instagram-Kanal.</li>
        <li><strong>Ein Link fürs ganze Team.</strong> Jeder lädt seine Bilder selbst in voller Qualität herunter.</li>
        <li><strong>Nutzung inklusive</strong> für Verein, Website und Social Media, mit Namensnennung.</li>
      </ul>
    </div>
  </section>
  );
}

export function Process() {
  return (
<section className="relative py-[clamp(56px,9vw,120px)] bg-court-mid text-paper" aria-labelledby="ablauf">
    <div className="mx-auto w-[min(1180px,calc(100%_-_2_*_clamp(20px,5vw,48px)))]">
      <h2 id="ablauf">So läuft's</h2>
      <ol className="mt-11 grid list-none gap-9 p-0 desktop:grid-cols-3 desktop:gap-10 [&>li]:relative [&>li]:border-t-2 [&>li]:border-paper/30 [&>li]:pt-[22px] [&_h3]:mb-2.5 [&_h3]:text-[2.1rem] [&_p]:max-w-[38ch] [&_p]:text-[1.2rem] [&_p]:leading-normal [&_p]:desktop:text-[1.3rem]">
        <li><span className="mb-3.5 block font-display text-[4.5rem] leading-[.8] font-extrabold text-paper/45">1</span><h3>Anfragen</h3><p>Schreibt mir Datum, Mannschaft und Halle, per Instagram oder Mail. Ich melde mich schnell zurück, meistens noch am selben Tag, und sage euch, ob ich Zeit habe und was es kostet.</p></li>
        <li><span className="mb-3.5 block font-display text-[4.5rem] leading-[.8] font-extrabold text-paper/45">2</span><h3>Spieltag</h3><p>Ich bin vor dem Anwurf in der Halle, mache schon beim Aufwärmen ein paar Bilder und fotografiere dann das ganze Spiel. Ihr müsst euch um nichts kümmern.</p></li>
        <li><span className="mb-3.5 block font-display text-[4.5rem] leading-[.8] font-extrabold text-paper/45">3</span><h3>Nach Abpfiff</h3><p>Ihr bekommt den Galerie-Link und teilt ihn im Team. Die meisten Bilder sind dann schon drin.</p></li>
      </ol>
    </div>
  </section>
  );
}

export function Gallery() {
  return (
<section className="relative py-[clamp(56px,9vw,120px)] bg-court text-paper [&_h2]:mb-9" aria-labelledby="bilder">
    <div className="mx-auto w-[min(1180px,calc(100%_-_2_*_clamp(20px,5vw,48px)))]">
      <h2 id="bilder">Impressionen aus den letzten Spielen</h2>
      <figure className="m-0">
      <PhotoGallery photos={[{"src":"/img/fag-1-1600.jpg","srcSet":"/img/fag-1-800.jpg 800w, /img/fag-1-1600.jpg 1600w","alt":"Göppinger Spieler mit der Nummer 6 springt über den Abwehrspieler zum Wurf","width":1600,"height":2000},{"src":"/img/fag-2-1600.jpg","srcSet":"/img/fag-2-800.jpg 800w, /img/fag-2-1600.jpg 1600w","alt":"Spieler wirft im Fallen auf das Tor, der Torwart streckt sich","width":1600,"height":2000},{"src":"/img/fag-3-1600.jpg","srcSet":"/img/fag-3-800.jpg 800w, /img/fag-3-1600.jpg 1600w","alt":"Torwart springt mit ausgebreiteten Armen gegen einen Wurf aus dem Rückraum","width":1600,"height":2000},{"src":"/img/fag-4-1600.jpg","srcSet":"/img/fag-4-800.jpg 800w, /img/fag-4-1600.jpg 1600w","alt":"Zweikampf am Kreis zwischen Göppingen und der Abwehr in Rot","width":1600,"height":2000},{"src":"/img/fag-5-1600.jpg","srcSet":"/img/fag-5-800.jpg 800w, /img/fag-5-1600.jpg 1600w","alt":"Göppinger Spieler mit der Nummer 11 holt im Sprung zum Wurf aus","width":1600,"height":2000},{"src":"/img/fag-6-1600.jpg","srcSet":"/img/fag-6-800.jpg 800w, /img/fag-6-1600.jpg 1600w","alt":"Göppinger A-Jugend-Spieler läuft mit dem Ball auf die Abwehr zu","width":1600,"height":2000}]} />
      <figcaption className="mt-[18px] text-base opacity-75">Frisch Auf! Göppingen, B- und A-Jugend, November 2026</figcaption>
      </figure>
      <div id="galerien" className="mt-7 flex flex-wrap gap-3">
        <ButtonLink href="https://galerie.alexsportsphotos.de/" variant="ghost">Vollständige Spielgalerien ansehen</ButtonLink>
      </div>
    </div>
  </section>
  );
}

export function About() {
  return (
<section className="relative py-[clamp(56px,9vw,120px)] bg-paper text-court" aria-labelledby="ich">
    <div className="mx-auto w-[min(1180px,calc(100%_-_2_*_clamp(20px,5vw,48px)))] grid gap-7 desktop:grid-cols-[4fr_7fr] desktop:items-start desktop:gap-16 [&>h2]:desktop:text-[clamp(2.6rem,4vw,3.6rem)]">
      <h2 id="ich">Ich bin Alex</h2>
      <div>
        <p className="text-[1.3rem] leading-[1.45] desktop:text-2xl">Ich komme aus Augsburg und spiele selbst Handball. Seit 2025 fotografiere ich Handballspiele, seit Mai 2026 als Alexsportsphotos, vom Jugendspiel bis zur Jugendbundesliga.</p>
        <p className="text-[1.3rem] leading-[1.45] desktop:text-2xl">Meine Bilder bearbeite ich direkt in der Halle auf dem iPad. Deshalb sind die meisten online, wenn ihr aus der Kabine kommt.</p>
      </div>
    </div>
  </section>
  );
}

export function Pricing() {
  return (
<section className="relative py-[clamp(56px,9vw,120px)] bg-paper text-court" aria-labelledby="preise">
    <div className="mx-auto w-[min(1180px,calc(100%_-_2_*_clamp(20px,5vw,48px)))] grid gap-7 desktop:grid-cols-[4fr_7fr] desktop:items-start desktop:gap-16 [&>h2]:desktop:text-[clamp(2.6rem,4vw,3.6rem)]">
      <h2 id="preise">Preise</h2>
      <div>
        <table className="mb-[22px] w-full border-collapse [&_th]:border-b-2 [&_th]:border-court/15 [&_th]:py-4 [&_th]:pr-4 [&_th]:text-left [&_th]:align-baseline [&_th]:text-[1.15rem] [&_th]:font-medium [&_th]:desktop:text-[1.3rem] [&_td]:border-b-2 [&_td]:border-court/15 [&_td]:py-4 [&_td]:text-right [&_td]:align-baseline [&_td]:font-display [&_td]:text-[2.3rem] [&_td]:leading-none [&_td]:font-extrabold [&_td]:whitespace-nowrap">
          <caption className="sr-only">Preise für Spielfotos</caption>
          <tbody>
            <tr><th scope="row">Ein Spiel</th><td>70 €</td></tr>
            <tr><th scope="row">Mehrere Spiele am selben Tag, günstiger pro Spiel</th><td>auf Anfrage</td></tr>
            <tr><th scope="row">Turniertag oder Quali</th><td>auf Anfrage</td></tr>
          </tbody>
        </table>
        <p className="text-base text-muted desktop:text-[1.1rem]">Alles oben Genannte ist inklusive. Bei längerer Anfahrt kann sich der Preis ändern, das sage ich euch vorher bei der Anfrage.</p>
        <p className="text-base text-muted desktop:text-[1.1rem]">Alle Preise sind Endpreise. Als Kleinunternehmer berechne ich keine Umsatzsteuer (§ 19 UStG).</p>
        <div className="mt-7"><ButtonLink href="#kontakt">Spiel anfragen</ButtonLink></div>
      </div>
    </div>
  </section>
  );
}

export function Experience() {
  return (
<section className="relative py-[clamp(56px,9vw,120px)] bg-court-mid text-paper" aria-labelledby="turniere">
    <div className="mx-auto w-[min(1180px,calc(100%_-_2_*_clamp(20px,5vw,48px)))] grid gap-7 desktop:grid-cols-[4fr_7fr] desktop:items-start desktop:gap-16 [&>h2]:desktop:text-[clamp(2.6rem,4vw,3.6rem)]">
      <h2 id="turniere">Hier war ich schon</h2>
      <div>
        <ul className="m-0 mb-2 list-none p-0 [&>li]:grid [&>li]:gap-0.5 [&>li]:border-b-2 [&>li]:border-paper/20 [&>li]:py-4 [&>li:first-child]:pt-0 [&_strong]:font-display [&_strong]:text-[clamp(1.9rem,3vw,2.6rem)] [&_strong]:leading-none [&_strong]:font-extrabold [&_span]:text-[1.1rem] [&_span]:opacity-80">
          <li><strong>Frisch Auf! Göppingen</strong></li>
          <li><strong>TSV München-Allach</strong></li>
          <li><strong>VfL Günzburg</strong><span>Jugendbundesliga-Derby gegen Göppingen</span></li>
          <li><strong>SG 1871 Augsburg/Gersthofen</strong></li>
        </ul>
        <p className="mt-7 mb-3 text-[1.15rem] font-semibold">Außerdem</p>
        <ul className="m-0 flex list-none flex-wrap gap-x-[26px] gap-y-2.5 p-0 [&>li]:border-l-[3px] [&>li]:border-paper/40 [&>li]:pl-2.5 [&>li]:text-[1.15rem] [&>li]:font-medium"><li>TSV Friedberg</li><li>TSV Haunstetten</li><li>TSV Königsbrunn</li><li>LEW-Cup</li><li>Rasenturniere in Günzburg und Gundelfingen</li><li>Qualis in Kempten, Fürstenfeldbruck, Schwabmünchen und Forstenried</li></ul>
        <p className="text-[1.3rem] leading-[1.45] desktop:text-2xl mt-8">Bei Turnieren und Qualis zahlt ihr einen Preis pro Tag, egal wie viele Spiele es werden. Fragt früh an, dann plane ich den Tag mit euch.</p>
      </div>
    </div>
  </section>
  );
}

export function Galleries() {
  return (
<section className="relative py-[clamp(56px,9vw,120px)] bg-paper text-court" aria-labelledby="galerien">
    <div className="mx-auto w-[min(1180px,calc(100%_-_2_*_clamp(20px,5vw,48px)))] grid gap-7 desktop:grid-cols-[4fr_7fr] desktop:items-start desktop:gap-16 [&>h2]:desktop:text-[clamp(2.6rem,4vw,3.6rem)]">
      <h2 id="galerien">Galerien</h2>
      <div>
        <p className="text-[1.3rem] leading-[1.45] desktop:text-2xl">Schaut euch an, wie ein Spiel bei mir aussieht. Gebuchte Teams bekommen ihren Galerie-Link direkt von mir.</p>
        <p className="text-[1.3rem] leading-[1.45] desktop:text-2xl">Gefällt euch, was ihr seht? Dann reserviert euch gleich ein Spiel.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <ButtonLink href="https://galerie.alexsportsphotos.de/" variant="ink">Zu den Galerien</ButtonLink>
          <ButtonLink href="#kontakt" variant="outline">Spiel reservieren</ButtonLink>
        </div>
      </div>
    </div>
  </section>
  );
}

export function Faq() {
  return (
<section className="relative py-[clamp(56px,9vw,120px)] bg-paper text-court pt-0" aria-labelledby="fragen">
    <div className="mx-auto w-[min(1180px,calc(100%_-_2_*_clamp(20px,5vw,48px)))] grid gap-7 desktop:grid-cols-[4fr_7fr] desktop:items-start desktop:gap-16 [&>h2]:desktop:text-[clamp(2.6rem,4vw,3.6rem)]">
      <h2 id="fragen">Fragen</h2>
      <div className="[&>details]:border-b-2 [&>details]:border-court/15">
        <details className="faq-item"><summary>Wie schnell meldest du dich nach einer Anfrage?</summary><p>So schnell wie möglich, meistens noch am selben Tag. Ihr bekommt von mir eine Zusage oder Absage und den Preis.</p></details>
        <details className="faq-item"><summary>Wie schnell sind die Bilder online?</summary><p>Die meisten direkt nach Abpfiff, weil ich schon während des Spiels bearbeite. Gibt es in der Halle kein Internet, kommen sie am selben Tag.</p></details>
        <details className="faq-item"><summary>Wir haben noch keinen festen Termin. Geht das trotzdem?</summary><p>Ja. Schreibt mir einfach, dass ihr Interesse habt. Ich schaue in euren Spielplan und schlage euch ein passendes Spiel vor.</p></details>
        <details className="faq-item"><summary>Dürfen wir die Bilder posten?</summary><p>Ja, für euren Verein, eure Website und Social Media. Markiert mich dabei bitte: Foto @alexsportsphotos.de. Für Werbung von Sponsoren oder zum Weiterverkaufen sprecht mich vorher an.</p></details>
        <details className="faq-item"><summary>Was kostet die Anfahrt?</summary><p>Das hängt davon ab, wo euer Spiel ist. Ich nenne euch den Betrag vorher, zusammen mit dem Preis.</p></details>
        <details className="faq-item"><summary>Wie bezahlen wir?</summary><p>Bar oder per Überweisung, jeweils vor dem Spiel. Eine Rechnung bekommt ihr auf Wunsch.</p></details>
        <details className="faq-item"><summary>Was ist mit Spielern, die nicht fotografiert werden wollen?</summary><p>Sagt mir vor dem Spiel Bescheid. Bilder, die schon online sind, nehme ich auf Wunsch sofort heraus.</p></details>
      </div>
    </div>
  </section>
  );
}

export function Contact() {
  return (
<section className="relative py-[clamp(56px,9vw,120px)] relative overflow-hidden bg-court-deep text-paper [&>svg]:top-1/2 [&>svg]:right-0 [&>svg]:h-[125%] [&>svg]:w-auto [&>svg]:-translate-y-1/2 [&>svg]:opacity-25 [&>svg]:desktop:opacity-40" id="kontakt" aria-labelledby="anfrage">
    <CourtLines />
    <div className="mx-auto w-[min(1180px,calc(100%_-_2_*_clamp(20px,5vw,48px)))] relative [&>h2]:mb-[22px] [&>h2]:max-w-[11ch] [&>h2]:text-[clamp(3rem,8vw,6.4rem)]">
      <h2 id="anfrage">Euer Spiel anfragen</h2>
      <p className="text-[1.3rem] leading-[1.45] desktop:text-2xl">Schreibt mir Datum, Mannschaft und Halle. Ich melde mich schnell zurück, meistens noch am selben Tag.</p>
      <p className="text-[1.3rem] leading-[1.45] desktop:text-2xl">Noch kein Termin? Schreibt mir einfach, dass ihr Interesse habt. Dann suchen wir zusammen ein Spiel aus.</p>
      <div className="mt-7 flex flex-wrap gap-3">

        <ButtonLink href="https://ig.me/m/alexsportsphotos.de" variant="primary">Auf Instagram schreiben</ButtonLink>
        <ButtonLink href="mailto:kontakt@alexsportsphotos.de?subject=Spiel%20anfragen&amp;body=Datum%3A%20%0D%0AVerein%20und%20Mannschaft%3A%20%0D%0AHalle%3A%20%0D%0A" variant="ghost">Mail schreiben</ButtonLink>
      </div>
      <address className="mt-[22px] font-medium not-italic opacity-85">kontakt@alexsportsphotos.de</address>
    </div>
  </section>
  );
}

