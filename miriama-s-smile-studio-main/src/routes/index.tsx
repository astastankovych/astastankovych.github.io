import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  Sparkles, ShieldCheck, Heart, ArrowRight, ArrowUpRight,
  Phone, Mail, Instagram, Facebook, Star, Quote, Clock, Menu, X,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import sorriadentLogo from "@/assets/sorriadentlogo.svg";
import portraitHero from "@/assets/portrait-hero.png";
import portraitAbout from "@/assets/portrait-about.png";
import equipmentImg from "@/assets/equipment.jpg";
import resultCleaning from "@/assets/result-cleaning.jpg";
import resultGbt from "@/assets/result-gbt.jpg";
import resultWhitening from "@/assets/result-whitening.jpg";
import purewhiteningLogo from "@/assets/purewhiteninglogo.png";
import blanconeLogo from "@/assets/logoBlancone.svg";
import blanconeResult from "@/assets/blanconeresult.jpg";

const BOOKING_URL = "https://dhhajciova.xdent.cz/wizard/clinic-selection";
const GOOGLE_MAPS_URL = "https://www.google.com/maps/place/Dentálna+hygienička+Bc.Miriama+Hajčiová/@48.7151877,21.2524079,17z/data=!3m1!4b1!4m6!3m5!1s0x473ee1fae2903547:0x8165b0f71eacb29c!8m2!3d48.7151878!4d21.2572842!16s%2Fg%2F11ldmq5t0z?entry=ttu&g_ep=EgoyMDI2MDUyNS4wIKXMDSoASAFQAw%3D%3D";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SORRIADENT — Dentálna hygiena Košice | Bc. Miriama Hajčiová" },
      { name: "description", content: "Privátna zubná ambulancia v Košiciach. Profesionálna dentálna hygiena, GBT protokol, bielenie Purewhitening a Blancone. 15 rokov skúseností." },
      { property: "og:title", content: "SORRIADENT — Dentálna hygiena Košice" },
      { property: "og:description", content: "Privátna zubná ambulancia v Košiciach. S láskou a maximálnou starostlivosťou." },
      { property: "og:url", content: "/" },
      { property: "og:image", content: "/assets/portrait-hero.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/assets/portrait-hero.png" },
      { name: "robots", content: "index,follow" },
    ],
    links: [
      { rel: "canonical", href: "/" },
      { rel: "sitemap", href: "/sitemap.xml" },
      { rel: "icon", href: "/assets/favicon.svg", type: "image/svg+xml" },
    ],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Dentist",
        name: "SORRIADENT — Bc. Miriama Hajčiová",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Mlynárska 2285/3",
          postalCode: "040 01",
          addressLocality: "Košice",
          addressCountry: "SK",
        },
        telephone: "+421907345600",
        email: "hajciovamiriama@gmail.com",
        priceRange: "€€",
      }),
    }],
  }),
  component: Index,
});

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuPanelRef = useRef<HTMLDivElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const headerOpaque = scrolled || menuOpen;

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${headerOpaque ? "bg-background/95 backdrop-blur-md border-b border-border/60" : "bg-transparent"}`}>
      <div className="mx-auto max-w-7xl px-6 md:px-10 h-20 flex items-center justify-between">
        <a href="#top" aria-label="SORRIADENT">
          <img src={sorriadentLogo} alt="SORRIADENT" className="h-35 w-auto mix-blend-multiply mb-4" />
        </a>
        <nav className="hidden md:flex items-center gap-8 text-[0.78rem] tracking-[0.2em] uppercase text-foreground/70">
          <a href="#about" className="hover:text-primary transition-colors">O mne</a>
          <a href="#services" className="hover:text-primary transition-colors">Služby</a>
          <a href="#services" className="hover:text-primary transition-colors">CENNIK</a>
          <a href="#results" className="hover:text-primary transition-colors">Výsledky</a>
          <a href="#reviews" className="hover:text-primary transition-colors">Recenzie</a>
          <a href="#contact" className="hover:text-primary transition-colors">Kontakt</a>
          <span className="ml-4 flex items-center gap-3">
            <a href="http://facebook.com/mimka.mitrova" aria-label="Facebook" className="w-8 h-8 grid place-items-center border border-border hover:border-primary hover:text-primary transition-colors">
              <Facebook size={16} strokeWidth={1.5} />
            </a>
            <a href="https://www.instagram.com/toothfairy_mimka/" aria-label="Instagram" className="w-8 h-8 grid place-items-center border border-border hover:border-primary hover:text-primary transition-colors">
              <Instagram size={16} strokeWidth={1.5} />
            </a>
          </span>
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          className="md:hidden inline-flex items-center justify-center w-11 h-11 border border-border text-foreground relative z-[60]"
          aria-label={menuOpen ? "Zavrieť menu" : "Otvoriť menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} strokeWidth={1.6} /> : <Menu size={20} strokeWidth={1.6} />}
        </button>
      </div>

      {typeof document !== "undefined" && createPortal(
        <div
          className={`md:hidden fixed inset-0 z-[9999] transition-opacity duration-200 isolate ${menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"}`}
          aria-hidden={!menuOpen}
          style={{ willChange: "transform" }}
        >
          <div
            className="absolute inset-0 bg-black/80"
            onClick={closeMenu}
            aria-hidden="true"
          />

          <div
            id="mobile-menu"
            ref={menuPanelRef}
            className={`absolute right-0 top-0 h-full w-1/2 min-w-[240px] max-w-[420px] bg-background border-l border-border/90 shadow-2xl transform transition-transform duration-300 ease-out z-[10000] ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
            style={{ willChange: "transform" }}
          >
            <div className="pt-6 px-6 pb-6 flex items-center justify-end">
              <button
                type="button"
                aria-label="Zavrieť menu"
                onClick={closeMenu}
                className="w-11 h-11 grid place-items-center rounded-full border border-border bg-background text-foreground hover:text-primary hover:border-primary transition-colors"
              >
                <X size={20} strokeWidth={1.6} />
              </button>
            </div>
            <div className="px-6 pb-6 flex flex-col gap-5 text-[0.92rem] tracking-[0.16em] uppercase text-foreground">
              <a href="#about" onClick={closeMenu} className="py-2 text-foreground/90 hover:text-primary transition-colors">O mne</a>
              <a href="#services" onClick={closeMenu} className="py-2 text-foreground/90 hover:text-primary transition-colors">Služby</a>
              <a href="#services" onClick={closeMenu} className="py-2 text-foreground/90 hover:text-primary transition-colors">CENNIK</a>
              <a href="#results" onClick={closeMenu} className="py-2 text-foreground/90 hover:text-primary transition-colors">Výsledky</a>
              <a href="#reviews" onClick={closeMenu} className="py-2 text-foreground/90 hover:text-primary transition-colors">Recenzie</a>
              <a href="#contact" onClick={closeMenu} className="py-2 text-foreground/90 hover:text-primary transition-colors">Kontakt</a>
              <div className="pt-2 flex items-center gap-3">
                <a href="http://facebook.com/mimka.mitrova" aria-label="Facebook" className="w-10 h-10 grid place-items-center border border-border hover:border-primary hover:text-primary transition-colors">
                  <Facebook size={16} strokeWidth={1.5} />
                </a>
                <a href="https://www.instagram.com/toothfairy_mimka/" aria-label="Instagram" className="w-10 h-10 grid place-items-center border border-border hover:border-primary hover:text-primary transition-colors">
                  <Instagram size={16} strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative pt-32 md:pt-36 pb-20 md:pb-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 md:px-10 grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-20 items-center">
        <div>
          <Reveal>
            <span className="eyebrow">Privátna zubná ambulancia · Košice</span>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-6 font-serif text-[2.6rem] leading-[1.05] sm:text-[3.4rem] lg:text-[4.4rem] tracking-tight text-foreground">
              Váš úsmev <br />
              <em className="not-italic text-primary">je v dobrých</em> rukách.
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-7 max-w-lg text-base md:text-lg text-foreground/70 leading-relaxed">
              Profesionálna dentálna hygiena v Košiciach — s láskou, pokojom
              a maximálnou starostlivosťou o každý detail.
            </p>
          </Reveal>
          <Reveal delay={360}>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a href={BOOKING_URL} className="btn-primary">
                Objednať sa <ArrowRight size={18} />
              </a>
              <a href="#services" className="btn-ghost">Zistiť viac o ošetreniach</a>
            </div>
          </Reveal>
          <Reveal delay={480}>
            <div className="mt-14 flex items-center gap-8 text-[0.72rem] tracking-[0.2em] uppercase text-foreground/55">
              <div className="flex items-center gap-2"><div className="w-8 h-px bg-foreground/30" /> 15 rokov praxe</div>
              <div className="hidden sm:flex items-center gap-2 text-primary">★★★★★
                <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener" className="ml-2 inline-flex items-center gap-3 group" aria-label="Otvoriť v Google Maps">
                  <span className="text-foreground/55 group-hover:text-primary transition-colors">Google</span>
                  <span className="w-8 h-8 grid place-items-center rounded-full border border-border text-primary transition-transform duration-200 ease-in-out group-hover:translate-x-1">
                    <ArrowUpRight size={14} strokeWidth={1.25} />
                  </span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative">
          <div className="relative aspect-[4/5] w-full max-w-[520px] ml-auto bg-background">
            <div className="absolute -inset-6 bg-accent/60 -z-10 translate-x-4 translate-y-4" />
            <img
              src={portraitHero}
              alt="Bc. Miriama Hajčiová, dentálna hygienička"
              width={1024} height={1280}
              className="w-full h-full object-contain object-center shadow-[0_30px_80px_-30px_rgba(21,95,115,0.35)]"
            />
            <div className="absolute -bottom-6 -left-6 bg-background border border-border px-5 py-4 max-w-[200px] hidden md:block">
              <p className="font-serif text-2xl text-primary leading-none">15+</p>
              <p className="mt-2 text-xs tracking-[0.18em] uppercase text-foreground/60">rokov venovaných úsmevom</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Trust() {
  const items = [
    { icon: Clock, label: "15 rokov skúseností", sub: "Prešovská univerzita · 2007–2010" },
    { icon: Star, label: "5.0 hodnotenie na Google", sub: "Desiatky spokojných pacientov" },
    { icon: Heart, label: "Pre deti aj dospelých", sub: "Individuálny prístup ku každému" },
  ];
  return (
    <section className="border-y border-border bg-warm">
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-14 grid md:grid-cols-3 gap-10 md:gap-6">
        {items.map((it, i) => (
          <Reveal key={it.label} delay={i * 120}>
            <div className="flex items-start gap-5">
              <it.icon size={28} strokeWidth={1.25} className="text-primary mt-1 shrink-0" />
              <div>
                {it.label.includes("Google") ? (
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-serif text-xl text-foreground">{it.label}</p>
                      <p className="mt-1 text-sm text-foreground/60">{it.sub}</p>
                    </div>
                    <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener" className="ml-4 inline-flex items-center" aria-label="Otvoriť v Google Maps">
                      <span className="w-8 h-8 grid place-items-center rounded-full border border-border hover:bg-primary/10 transition-colors">
                        <ArrowUpRight size={16} strokeWidth={1.25} />
                      </span>
                    </a>
                  </div>
                ) : (
                  <>
                    <p className="font-serif text-xl text-foreground">{it.label}</p>
                    <p className="mt-1 text-sm text-foreground/60">{it.sub}</p>
                  </>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10 grid lg:grid-cols-2 gap-14 lg:gap-24 items-center">
        <Reveal>
          <div className="relative aspect-[4/5] max-w-[480px] bg-background">
            <div className="absolute -inset-5 border border-primary/30 -z-10 -translate-x-4 -translate-y-4" />
              <img src={portraitAbout} alt="Miriama — portrét" width={1024} height={1280}
                loading="lazy"
                className="w-full h-full object-contain object-center" />
          </div>
        </Reveal>
        <Reveal delay={150}>
          <span className="eyebrow">O mne</span>
          <h2 className="mt-5 font-serif text-4xl md:text-5xl leading-[1.1] tracking-tight">
            Som Miriama — a zuby<br /> milujem od detstva.
          </h2>
          <div className="mt-8 space-y-5 text-foreground/75 leading-relaxed">
            <p>
              Vyštudovala som dentálnu hygienu na Prešovskej univerzite v rokoch
              2007–2010 a odvtedy sa tejto práci venujem už 15 rokov. Vždy som
              vedela, že chcem pomáhať ľuďom — a ústne zdravie je niečo,
              čo ovplyvňuje celý život človeka.
            </p>
            <p>
              Pracujem v súkromnej ambulancii pri doktorovi Mudr. Gramata Emilián v Košiciach a každého
              pacienta beriem individuálne. Svoju prácu robím s maximálnym
              nasadením a láskou — pre mňa je to <em className="text-primary not-italic">poslanie</em>, nie len povolanie.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-8 max-w-md">
            <div>
              <p className="font-serif text-3xl text-primary">2007</p>
              <p className="text-xs tracking-[0.2em] uppercase text-foreground/55 mt-1">Začiatok cesty</p>
            </div>
            <div>
              <p className="font-serif text-3xl text-primary">1 : 1</p>
              <p className="text-xs tracking-[0.2em] uppercase text-foreground/55 mt-1">Individuálny prístup</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const services = [
  {
    n: "01",
    title: "Profesionálna dentálna hygiena",
    desc: "Komplexné ošetrenie 60 minút: vstupné vyšetrenie, ultrazvukové odstránenie zubného kameňa, ručné čistenie kyrietami a škrabkami, air flow pieskovanie a leštenie. Výsledok — čisté, hladké zuby.",
    price: [{ a: "Dospelý", b: "45 € / 60 min" }, { a: "Dieťa", b: "35 € / 30 min" }],
    note: "Cena sa môže líšiť podľa individuálneho stavu.",
  },
  {
    n: "02",
    title: "GBT protokol — Guided Biofilm Therapy",
    desc: "Moderná metóda čistenia s detekčným roztokom, ktorý presne ukáže, kde sa nachádza biofilm. Inštruktáž priamo v ústach, air flow a ručné čistenie. Maximálna presnosť, maximálny výsledok.",
    image: resultGbt,
  },
  {
    n: "03",
    title: "Profesionálne bielenie — Purewhitening",
    titleDisplay: (
      <>
        Profesionálne bielenie — Purewhitening
          
      </>
    ),
    desc: "Najúčinnejšie profesionálne bielenie na trhu. Viditeľný výsledok už po jednej návšteve — bezpečne, šetrne, s pravidelnou kontrolou.",
    image: resultWhitening,
    price: [{ a: "Purewhitening", aDisplay: (
      <a href="https://purewhitening.cz" target="_blank" rel="noopener" className="inline-block align-middle">
        <span className="inline-flex h-6 rounded-[16px] overflow-hidden">
          <img src={purewhiteningLogo} alt="Purewhitening" className="h-full w-auto object-contain" />
        </span>
      </a>
    ), b: "330 €" }],
  },
  {
    n: "04",
    title: "Bielenie Blancone",
    desc: "Ďalšie možnosti bielenia — rýchle bielenie počas návštevy alebo bielenie počas liečby neviditeľným strojčekom (alignery).",
    titleDisplay: (
      <>
        Bielenie — BlancOne
      </>
    ),
    price: [{ a: "15 min", b: "40 €" }, { a: "30 min", b: "80 €" }],
    brandDisplay: (
      <div className="mt-5">
        <a href="https://blancone.eu/sk/" target="_blank" rel="noopener" className="inline-flex items-center gap-2 text-primary">
          <img src={blanconeLogo} alt="Blancone" className="h-7 w-auto object-contain" />
        </a>
      </div>
    ),
  },
];

function Services() {
  return (
    <section id="services" className="py-28 md:py-36 bg-accent/40">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="max-w-2xl">
          <Reveal><span className="eyebrow">Služby</span></Reveal>
          <Reveal delay={120}>
            <h2 className="mt-5 font-serif text-4xl md:text-5xl tracking-tight">Čo pre vás urobím</h2>
          </Reveal>
          <Reveal delay={220}>
            <p className="mt-6 text-foreground/65 leading-relaxed">
              Každé ošetrenie navrhujem na mieru. Bez tlaku, bez stresu —
              len pokojná, dôkladná starostlivosť o vaše zdravie.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-px bg-border border border-border">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 100}>
              <article className="bg-background p-8 md:p-12 h-full flex flex-col group transition-colors duration-500 hover:bg-warm">
                <div className="flex items-start justify-between gap-6">
                  <span className="font-serif text-sm tracking-[0.3em] text-primary">{s.n}</span>
                  <Sparkles size={18} strokeWidth={1.25} className="text-primary/50" />
                </div>
                <h3 className="mt-6 font-serif text-2xl md:text-[1.7rem] leading-tight">{s.titleDisplay ?? s.title}</h3>
                {s.image && (
                  <div className="mt-6 flex items-center justify-center">
                    <img src={s.image} alt="" loading="lazy" width={1280} height={800}
                      className="max-h-[420px] w-full h-auto object-contain transition-transform duration-[1200ms] group-hover:scale-[1.02]" />
                  </div>
                )}
                <p className="mt-6 text-foreground/70 leading-relaxed text-[0.95rem]">{s.desc}</p>
                {s.price && (
                  <div className="mt-7 border-t border-border pt-5 space-y-2">
                    {s.price.map((p) => (
                      <div key={p.a} className="flex items-baseline justify-between gap-4">
                        <span className="text-sm text-foreground/60">{'aDisplay' in p ? p.aDisplay : p.a}</span>
                        <span className="font-serif text-lg text-primary">{p.b}</span>
                      </div>
                    ))}
                    {s.note && <p className="text-xs text-foreground/50 italic pt-2">{s.note}</p>}
                  </div>
                )}
                {s.brandDisplay}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { n: "01", t: "Objednáte sa online", d: "Jednoducho a rýchlo cez rezervačný systém — vyberiete si termín, ktorý vám vyhovuje." },
    { n: "02", t: "Prídete na ošetrenie", d: "V príjemnom prostredí privátnej ambulancie. Bez stresu a zbytočného čakania." },
    { n: "03", t: "Odídete s úsmevom", d: "S čistými, hladkými zubami — a s radosťou, ktorá vydrží." },
  ];
  return (
    <section className="py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <div className="max-w-xl">
            <Reveal><span className="eyebrow">Postup</span></Reveal>
            <Reveal delay={120}>
              <h2 className="mt-5 font-serif text-4xl md:text-5xl tracking-tight">Ako to prebieha?</h2>
            </Reveal>
          </div>
          <Reveal delay={220}>
            <a href={BOOKING_URL} className="btn-primary">Objednať sa <ArrowRight size={18} /></a>
          </Reveal>
        </div>
        <div className="grid md:grid-cols-3 gap-px bg-border border border-border">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 130}>
              <div className="bg-background p-10 md:p-12 h-full">
                <p className="font-serif text-5xl text-primary/30">{s.n}</p>
                <h3 className="mt-6 font-serif text-2xl">{s.t}</h3>
                <p className="mt-4 text-foreground/65 leading-relaxed">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Results() {
  const items = [
    { img: resultCleaning, t: "Odstránenie zubného kameňa", s: "Pred a po" },
    { img: resultGbt, t: "GBT protokol", s: "Detekcia · čistenie · výsledok" },
    { img: resultWhitening, t: "Bielenie Purewhitening", tDisplay: (
        <>
          Bielenie
          <a href="https://purewhitening.cz" target="_blank" rel="noopener" className="inline-block ml-2 align-middle">
            <span className="inline-flex h-6 rounded-[20px] overflow-hidden">
              <img src={purewhiteningLogo} alt="Purewhitening" className="h-full w-auto object-contain" />
            </span>
          </a>
        </>
      ), s: "Posun A2 → A1" },
    { img: blanconeResult, tDisplay: (
        <>
          Bielenie
          <a href="https://blancone.eu/sk/" target="_blank" rel="noopener" className="inline-block ml-2 align-middle">
            <span className="inline-flex h-5 overflow-hidden">
              <img src={blanconeLogo} alt="Blancone" className="h-full w-auto object-contain" />
            </span>
          </a>
        </>
      ), s: "Pred a po" },
  ];
  return (
    <section id="results" className="py-28 md:py-36 bg-warm">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="max-w-2xl">
          <Reveal><span className="eyebrow">Výsledky</span></Reveal>
          <Reveal delay={120}>
            <h2 className="mt-5 font-serif text-4xl md:text-5xl tracking-tight">Výsledky hovoria za seba.</h2>
          </Reveal>
        </div>
        <div className="mt-14 grid md:grid-cols-4 gap-6 md:gap-8">
          {items.map((it, i) => (
            <Reveal key={it.t} delay={i * 130}>
              <figure className="group">
                <div className="w-full flex items-center justify-center">
                  <img src={it.img} alt={it.t} loading="lazy" width={1024} height={1280}
                    className="w-full h-auto object-contain transition-transform duration-[1400ms] group-hover:scale-[1.02]" />
                </div>
                <figcaption className="mt-5">
                  <p className="font-serif text-xl">{it.tDisplay ?? it.t}</p>
                  <p className="mt-1 text-xs tracking-[0.2em] uppercase text-foreground/55">{it.s}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}



function Equipment() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10 grid lg:grid-cols-[1fr_1fr] gap-12 lg:gap-20 items-center">
        <Reveal>
          <div className="w-full max-w-[680px] mx-auto bg-background overflow-hidden">
            <div className="aspect-[4/5] w-full flex items-center justify-center">
              <img
                src={equipmentImg}
                alt="Woodpecker PT-B ultrazvukové zariadenie"
                loading="lazy"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <span className="eyebrow">Vybavenie</span>
          <h2 className="mt-5 font-serif text-4xl md:text-5xl tracking-tight">
            Moderné vybavenie<br /> pre váš komfort.
          </h2>
          <p className="mt-6 text-foreground/70 leading-relaxed">
            Na ošetrenie používam prístroj <strong className="text-foreground">Woodpecker PT-B</strong> — moderné zariadenie,
            ktoré zabezpečuje šetrnejšie a účinnejšie ultrazvukové čistenie.
            Vaše pohodlie a bezbolestnosť sú pre mňa na prvom mieste.
          </p>
          <div className="mt-6 flex items-center gap-3 text-primary">
            <ShieldCheck size={20} strokeWidth={1.25} />
            <span className="text-sm tracking-[0.18em] uppercase">Šetrné · presné · bezbolestné</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Reviews() {
  const r = [
    { n: "Radka", t: "Som neskutočne nadšená, že v Košiciach máme tak skvelú dentálnu hygieničku. Perfektné, dôkladne vyčistí zuby, bezbolestné a všetko vysvetlí. Za mňa 10/10." },
    { n: "Marián Mitro", t: "Jej práca v KE nemá konkurenciu. Človek tu zistí, že dobre odvedená práca nemusí byť bolestivá. Dávam 10/10." },
    { n: "Lucia Sauliková", t: "Najlepšia a najprecíznejšia dentálna hygienička v Košiciach. Všetko pekne vysvetlí, robí dôsledne, jemne a bezbolestne. Môžem len odporúčať." },
  ];
  return (
    <section id="reviews" className="py-28 md:py-36 bg-accent/40">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="max-w-2xl">
          <Reveal><span className="eyebrow">Recenzie · Google</span></Reveal>
          <Reveal delay={120}>
            <h2 className="mt-5 font-serif text-4xl md:text-5xl tracking-tight">Čo hovoria moji pacienti.</h2>
          </Reveal>
          <div className="mt-4">
            <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener" className="inline-flex items-center gap-3 text-primary" aria-label="Otvoriť recenzie na Google">
              <span className="font-serif text-lg">5.0 hodnotenie na Google — Desiatky spokojných pacientov</span>
              <span className="w-8 h-8 grid place-items-center rounded-full border border-border text-primary transition-transform duration-200 ease-in-out group-hover:translate-x-1">
                <ArrowUpRight size={18} strokeWidth={1.25} />
              </span>
            </a>
          </div>
        </div>
        <div className="mt-14 grid md:grid-cols-3 gap-6 md:gap-8">
          {r.map((rev, i) => (
            <Reveal key={rev.n} delay={i * 120}>
              <blockquote className="bg-background p-8 md:p-10 h-full border border-border/70 relative">
                <Quote size={28} strokeWidth={1} className="text-primary/40 absolute top-6 right-6" />
                <div className="flex gap-0.5 text-primary">
                  {Array.from({ length: 5 }).map((_, k) => <Star key={k} size={14} fill="currentColor" strokeWidth={0} />)}
                </div>
                <p className="mt-5 text-foreground/80 leading-relaxed text-[0.97rem]">“{rev.t}”</p>
                <footer className="mt-6 pt-5 border-t border-border text-sm">
                  <p className="font-serif text-lg">{rev.n}</p>
                  <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener" className="text-xs tracking-[0.2em] uppercase text-foreground/50 mt-1 inline-flex items-center gap-2" aria-label="Otvoriť recenziu na Google">
                    <span className="w-7 h-7 grid place-items-center rounded-full border border-border text-primary transition-transform duration-200 ease-in-out group-hover:translate-x-1">
                      <ArrowUpRight size={12} strokeWidth={1.25} />
                    </span>
                    <span>Google recenzia</span>
                  </a>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-start">
          <Reveal>
            <span className="eyebrow">Kontakt</span>
            <h2 className="mt-5 font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
              Príďte za<br /><em className="not-italic text-primary">krásnym úsmevom</em>.
            </h2>
            <div className="mt-10 space-y-5 text-foreground/80">
              <a href="https://maps.google.com/?q=Mlynárska+2285/3+Košice" className="flex items-start gap-4 group" aria-label="Otvoriť adresu v Google Maps">
                <span className="w-8 h-8 grid place-items-center rounded-full border border-border text-primary transition-transform duration-200 ease-in-out group-hover:translate-x-1">
                  <ArrowUpRight size={16} strokeWidth={1.25} />
                </span>
                <span className="group-hover:text-primary transition-colors">Mlynárska 2285/3, 040 01 Košice</span>
              </a>
              <a href="tel:+421907345600" className="flex items-start gap-4 group">
                <Phone size={20} strokeWidth={1.25} className="text-primary mt-0.5" />
                <span className="group-hover:text-primary transition-colors">+421 907 345 600</span>
              </a>
              <a href="mailto:hajciovamiriama@gmail.com" className="flex items-start gap-4 group">
                <Mail size={20} strokeWidth={1.25} className="text-primary mt-0.5" />
                <span className="group-hover:text-primary transition-colors">hajciovamiriama@gmail.com</span>
              </a>
              <div className="flex items-center gap-4 pt-2">
                <a href="#" aria-label="Facebook" className="w-10 h-10 grid place-items-center border border-border hover:border-primary hover:text-primary transition-colors"><Facebook size={16} strokeWidth={1.5} /></a>
                <a href="#" aria-label="Instagram" className="w-10 h-10 grid place-items-center border border-border hover:border-primary hover:text-primary transition-colors"><Instagram size={16} strokeWidth={1.5} /></a>
              </div>
            </div>
            <div className="mt-10">
              <a href={BOOKING_URL} className="btn-primary">
                Objednať sa online <ArrowUpRight size={18} />
              </a>
            </div>
          </Reveal>
          <Reveal delay={180}>
            <div className="aspect-[4/3] w-full overflow-hidden border border-border">
              <iframe
                title="Mapa SORRIADENT Košice"
                src="https://www.google.com/maps?q=Mlyn%C3%A1rska%202285%2F3%2C%20040%2001%20Ko%C5%A1ice&output=embed"
                className="w-full h-full grayscale-[0.4]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border py-12 bg-background">
      <div className="mx-auto max-w-7xl px-6 md:px-10 flex flex-col md:flex-row gap-6 md:items-center md:justify-between">
        <img src={sorriadentLogo} alt="SORRIADENT" className="h-40 w-auto mix-blend-multiply" />
        <p className="text-xs tracking-[0.18em] uppercase text-foreground/55">
          © 2025 Bc. Miriama Hajčiová · Dentálna hygienička · Košice
        </p>
        <div className="flex items-center gap-3">
          <a href="#" aria-label="Facebook" className="hover:text-primary transition-colors"><Facebook size={18} strokeWidth={1.5} /></a>
          <a href="#" aria-label="Instagram" className="hover:text-primary transition-colors"><Instagram size={18} strokeWidth={1.5} /></a>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Trust />
        <About />
        <Services />
        <Process />
        <Results />
        <Equipment />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
