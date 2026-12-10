import { ButtonLink } from "@/components/button-link";
import { CourtLines } from "@/components/court-lines";

export function Hero() {
  return (
    <section className="motion-hero flex flex-col bg-court text-paper desktop:grid desktop:grid-cols-[1.1fr_1fr]">
      <div className="relative flex items-center overflow-hidden px-6 pt-[38px] pb-[34px] desktop:px-14 desktop:pt-16 desktop:pb-14">
        <CourtLines className="top-1/2 -right-[100px] h-[78%] w-auto -translate-y-1/2 opacity-[.16] desktop:right-0" />
        <div className="relative w-full">
          <hgroup>
            <p className="mb-[22px] text-[.8rem] font-semibold tracking-[.14em] text-accent uppercase desktop:mb-7 desktop:text-[.9rem]">Handballfotografie aus Augsburg</p>
            <h1 className="text-[clamp(3.1rem,10vw,5.6rem)] leading-[.98] tracking-[-.015em] desktop:text-[clamp(4rem,6.6vw,7rem)]">
              <span className="block">Euer Spiel.</span>{" "}
              <span className="block">Die Bilder noch</span>{" "}
              <span className="block">vor dem Duschen.</span>
            </h1>
          </hgroup>
          <p className="mt-[22px] max-w-[41ch] text-[1.05rem] leading-[1.55] text-[#d4d8e0] desktop:mt-7 desktop:text-[1.2rem]">Handballfotos für euer Team. Vom Jugendspiel bis zur Jugendbundesliga – in Bayern und Baden-Württemberg.</p>
          <div className="mt-[30px] flex flex-wrap gap-3.5">
            <ButtonLink href="/#kontakt">Spiel anfragen</ButtonLink>
            <ButtonLink href="/#bilder" variant="ghost">Bilder ansehen</ButtonLink>
          </div>
          <ul className="m-0 list-none p-0 mt-7 flex flex-wrap gap-x-5 gap-y-3 border-t border-[#354159] pt-[22px] text-[.9rem] text-[#c7ced9] desktop:mt-[42px] desktop:gap-x-7 desktop:text-[.95rem]">
            <li>Ab <strong className="text-paper">70 €</strong> pro Spiel</li>
            <li>Rund <strong className="text-paper">130</strong> bearbeitete Bilder</li>
          </ul>
        </div>
      </div>
      <figure className="motion-hero-photo relative m-0 h-[520px] desktop:h-auto desktop:min-h-[740px]">
        <img className="absolute inset-0 h-full w-full object-cover object-[50%_38%]" src="/img/hero-1600.jpg" srcSet="/img/hero-800.jpg 800w, /img/hero-1600.jpg 1600w" sizes="(min-width: 900px) 48vw, 100vw" width="1600" height="2000" alt="Spieler von Frisch Auf! Göppingen mit der Nummer 6 holt im Sprung zum Wurf aus" fetchPriority="high" decoding="async" />
      </figure>
    </section>
  );
}
