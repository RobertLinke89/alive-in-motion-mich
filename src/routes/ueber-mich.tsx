import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { about } from "@/content/content";
import { shareImage, imageProps } from "@/content/images";
import { CtaBand, CtaRow, Kicker, PageHero } from "@/components/site";

export const Route = createFileRoute("/ueber-mich")({
  staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: "Über Michél Meier — Vom Weltmeistertitel zum M³ System" },
    { name: "description", content: "30+ Jahre Bewegung, Breakdance-Weltmeister, Bandscheibenvorfall und der Weg zurück: wie aus Michéls Erfahrung das M³ System entstand." },
    { property: "og:title", content: "Über Michél Meier — Vom Weltmeistertitel zum M³ System" },
    { property: "og:description", content: "30+ Jahre Bewegung, Breakdance-Weltmeister, Bandscheibenvorfall und der Weg zurück: wie aus Michéls Erfahrung das M³ System entstand." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { property: "og:image", content: shareImage("/images/michel-portrait.jpg") },
    { name: "twitter:image", content: shareImage("/images/michel-portrait.jpg") },
  ] }),
  component: About,
});

const highlights = ["Breakdance Weltmeister (IDO 2006 / 2007)", "C6/C7 Bandscheibenvorfall erfolgreich überwunden", "Alleinerziehender Vater im High-Performance-Alltag"];

function About() {
  return (
    <>
      <PageHero kicker="MICHÉL MEIER" title={about.headline} lead={about.intro} image="/images/michel-portrait.jpg" alt="Michél Meier – Gründer & Personal Trainer">
        <p className="hero-quote">„{about.quote}“</p>
        <CtaRow waLabel="Erstgespräch" />
      </PageHero>
      <section className="section-wrap block-plain split">
        <div><Kicker>PROFIL &amp; CODEX</Kicker><h2 className="block-title">30+ JAHRE BEWEGUNGSERFAHRUNG.</h2><p className="page-text">{about.bio}</p></div>
        <div><ul className="check-list">{highlights.map((h) => <li key={h}><ArrowUpRight size={17} />{h}</li>)}</ul><p className="page-text">→ Keine Dogmen. Reine Praxis.</p></div>
      </section>
      <section className="section-wrap block">
        <Kicker>STATIONEN</Kicker><h2 className="block-title">30+ JAHRE BEWEGUNG &amp; PERFORMANCE.</h2>
        <ol className="timeline">{about.stations.map((s) => <li key={s.years}><span>{s.years}</span><div><h3>{s.title}</h3><p>{s.text}</p></div></li>)}</ol>
      </section>
      <section className="section-wrap block">
        <Kicker>WERTE &amp; HALTUNG</Kicker><h2 className="block-title">WOFÜR MICHÉL STEHT.</h2>
        <div className="grid-4">{about.values.map((v, i) => <div className="tile" key={v.title}><span className="tile-number">0{i + 1}</span><h3>{v.title}</h3><p>{v.text}</p></div>)}</div>
      </section>
      <section className="coach-section">
        <div className="coach-image"><img {...imageProps("/images/michel-trainer.jpg")} alt="Michél Meier beim Training" loading="lazy" /><span className="image-caption">2006 / 2007 · IDO WORLD CHAMPION</span></div>
        <div className="coach-copy"><Kicker>AUTHENTIZITÄT</Kicker><h2 className="experience-title">Hinter M³ steckt mehr als Training.</h2><p className="body-copy">Michél ist kein Trainer, der ein System von der Stange verkauft. Er kommt aus 30+ Jahren Bewegung &amp; Erfahrung: Breakdance, Bühne, Weltmeisterschaft — und aus dem Leben dazwischen. Alleinerziehender Vater. Ein Bandscheibenvorfall im Halswirbelbereich, der ihn fast gestoppt hätte. Jahre, in denen Disziplin allein nicht mehr gereicht hat.</p><p className="body-copy">Genau deshalb sitzt M³. Er kennt den Moment, in dem der Körper nicht mitzieht, obwohl der Kopf will. Und er kennt den anderen: wenn jemand Verständnis braucht — und wann einen klaren Impuls. Ohne Dogma. Ohne Show. Mit dem Ziel, dass du irgendwann ohne ihn weiterkommst.</p><p className="hero-quote">„{about.quote}“</p><p className="body-copy">IDO World Champion · Master Personal Trainer i. A. · 30+ Jahre Bewegung</p></div>
      </section>
      <div className="spacer" />
      <CtaBand lead="Direkt mit Michél arbeiten." />
    </>
  );
}
