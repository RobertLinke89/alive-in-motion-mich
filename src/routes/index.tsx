import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, MoveUpRight } from "lucide-react";
import hero from "@/assets/michel-erfurt-originalface.webp.asset.json";
import { contact, faqs, modules, pillars, process, wa } from "@/content/content";
import { posts } from "@/content/posts";
import { byTier } from "@/content/tierSort";
import { imageProps } from "@/content/images";
import { Faq, Kicker, OfferCard, PostCard } from "@/components/site";
import { MovementFinder } from "@/components/movement-finder";
import { ChallengeTeaser } from "@/components/challenge";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: "M³ — Spür, dass du lebst. | Michél Meier" },
    { name: "description", content: "Food. Move. Repeat. Stoffwechsel, Bewegung und mentale Routinen als ein System. Performance Coaching mit Michél Meier." },
    { property: "og:title", content: "M³ — Spür, dass du lebst." },
    { property: "og:description", content: "Drei Säulen. Ein System. Leistung beginnt mit Gesundheit." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { property: "og:image", content: new URL(hero.url, "https://alive-in-motion-mich.lovable.app").href },
    { name: "twitter:image", content: new URL(hero.url, "https://alive-in-motion-mich.lovable.app").href },
  ] }),
  component: Index,
});

const cards = [
  { slug: "metabolism", number: "01", mark: "M¹", title: "FOOD", label: "ENERGIE BEGINNT IN DIR.", subtitle: "Metabolismus & Zellenergie", image: "/images/moodboard/mood-kitchen-day@2x.jpg" },
  { slug: "movement", number: "02", mark: "M²", title: "MOVE", label: "DEIN KÖRPER WILL LEBEN.", subtitle: "Biomechanik & Schmerzfreiheit", image: "/images/michel-work-training.jpg" },
  { slug: "mental-performance", number: "03", mark: "M³", title: "REPEAT", label: "KLARER KOPF. VOLLES LEBEN.", subtitle: "Mindset & neuronale Klarheit", image: "/images/moodboard/mood-books-day@2x.jpg" },
];

function Index() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-media"><img className="hero-photo" src={hero.url} alt="Michél im schwarzen Poloshirt vor einer künstlerischen Erfurter Stadtsilhouette" width={3200} height={1800} fetchPriority="high" /><div className="hero-shade" /></div>
        <div className="hero-content"><p className="eyebrow">LEISTUNG BEGINNT MIT GESUNDHEIT.</p><h1 id="hero-title">SPÜR, DASS<br />DU <em>LEBST.</em></h1><p className="hero-description">Härteres Training nützt nichts, wenn das Fundament brennt.<br />Stoffwechsel, Bewegung und Routinen — in der richtigen Reihenfolge.</p><a className="button-primary" href={wa.talk} target="_blank" rel="noreferrer">Dein erster Schritt <ArrowUpRight size={21} /></a><span className="hero-note">Kostenloses Erstgespräch. Echt. Unverbindlich.</span><Link className="hero-challenge-link" to="/90-tage-challenge">90-Tage-Challenge · 99 €/Monat <ArrowUpRight size={17} /></Link></div>
      </section>
      <div className="statement-strip"><span>WENIGER AUTOPILOT.</span><span className="strip-star">✳</span><span>MEHR GÄNSEHAUT.</span><span className="strip-star">✳</span><span>MEHR DU.</span><span className="strip-star">✳</span><span>FOOD. MOVE. REPEAT.</span></div>
      <ChallengeTeaser />
      <section className="philosophy section-wrap" id="philosophie"><Kicker>M³ SYSTEM</Kicker><div className="philosophy-grid"><h2>GESUNDHEIT IST<br />KEIN <span className="outline-type">ISOLIERTER</span><br /><span className="outline-type">MUSKEL.</span></h2><div className="philosophy-copy"><span className="small-star">✳</span><p>Drei Säulen. Feste Reihenfolge.<br />Kein Angebotskatalog.</p><p className="body-copy">Stoffwechsel, Bewegung und mentale Routinen bedingen einander. Der Einstieg ordnet dich in dieses System ein — du musst die Säule nicht vorher kennen.</p><Link className="text-link" to="/" hash="saeulen">Entdecke das M³ Prinzip <ArrowUpRight size={18} /></Link></div></div></section>
      <section className="pillars section-wrap" id="saeulen"><div className="section-heading"><div><Kicker>DREI SÄULEN. EIN SYSTEM.</Kicker><h2>SO ARBEITET<br /><span className="muted-heading">MICHÉL.</span></h2></div><p>Alles hängt zusammen.<br />Dein nächster Schritt beginnt dort,<br />wo dein Körper dich braucht.</p></div><div className="pillar-grid">{cards.map((p, index) => <Link className={`pillar-card pillar-${index}`} key={p.slug} to="/$slug" params={{ slug: p.slug }} aria-label={`${p.mark} ${p.title} entdecken`}><img {...imageProps(p.image, "(max-width: 600px) 90vw, 30vw")} alt={p.subtitle} loading="lazy" /><div className="card-shade" /><div className="card-top"><span>{p.mark}</span><span>{p.number} / 03</span></div><div className="card-bottom"><p>{p.label}</p><h3>{p.title}<span className="card-arrow"><ArrowUpRight size={25} /></span></h3><span className="card-subtitle">{p.subtitle}</span><div className="card-explore">Säule öffnen <ArrowUpRight size={16} /></div></div></Link>)}</div><div className="pillars-foot"><span>KEINE SCHABLONE. KEIN QUICK FIX. DEIN SYSTEM.</span><span>Leistung durch Gesundheit. <span className="text-primary">Nicht umgekehrt.</span></span></div></section>
      <MovementFinder />
      <section className="block section-wrap" id="module">
        <div className="section-heading"><div><Kicker>ANGEBOTE NACH SÄULE</Kicker><h2>DEINE MÖGLICHKEITEN<br /><span className="muted-heading">MIT M³.</span></h2></div><p>Kostenlos orientieren. Individuell begleiten.<br />Umfang und Preis klären wir persönlich —<br />in M¹, M² und M³.</p></div>
        {pillars.map((pillar) => (
          <div className="module-group" key={pillar.id}>
            <div className="module-group-head"><h3><em>{pillar.mark}</em> {pillar.name}</h3><Link className="text-link" to="/$slug" params={{ slug: pillar.slug }}>Säule öffnen <ArrowUpRight size={17} /></Link></div>
            <div className="grid-4">{modules.filter((m) => m.pillar === pillar.id).sort(byTier).map((m) => <OfferCard key={m.slug} module={m} />)}</div>
          </div>
        ))}
      </section>
      <section className="block section-wrap">
        <Kicker>ABLAUF</Kicker>
        <h2 className="block-title">SO ARBEITEN WIR ZUSAMMEN.</h2>
        <ol className="steps steps-5">{process.map((step) => <li key={step.n}><span>{step.n}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
      </section>
      <section className="coach-section" id="michel"><div className="coach-image"><img {...imageProps("/images/michel-trainer.jpg")} alt="Michél Meier, dein Performance Coach" loading="lazy" /><span className="image-caption">MICHÉL MEIER · DEIN COACH</span></div><div className="coach-copy"><Kicker>HINTER M³ STECKT MEHR ALS TRAINING.</Kicker><h2>ICH KENNE<br />DAS <em>FEUER.</em><br />UND DEN STILLSTAND.</h2><p>30+ Jahre Bewegung. Breakdance, Bühne, Weltmeisterschaft — und das Leben dazwischen. Alleinerziehender Vater. Ein Bandscheibenvorfall, der ihn fast gestoppt hätte.</p><p className="body-copy">Michél kennt den Moment, in dem der Körper nicht mitzieht, obwohl der Kopf will. Und er weiß, wann jemand Verständnis braucht — und wann einen klaren Impuls. Ohne Dogma. Ohne Show. Mit dem Ziel, dass du irgendwann ohne ihn weiterkommst.</p><Link to="/ueber-mich" className="text-link">Mehr über Michél <ArrowUpRight size={19} /></Link><span className="coach-signature">Michél.</span></div></section>
      <section className="block-plain section-wrap">
        <div className="section-heading"><div><Kicker>JOURNAL</Kicker><h2>AUS DEM<br /><span className="muted-heading">SYSTEM.</span></h2></div><Link className="text-link" to="/blog">Alle Texte <ArrowUpRight size={17} /></Link></div>
        <div className="grid-3">{posts.slice(0, 3).map((post) => <PostCard key={post.slug} post={post} />)}</div>
      </section>
      <section className="faq-section section-wrap block" id="faq"><div><Kicker>KLARHEIT VORAB</Kicker><h2>HÄUFIGE<br /><span className="muted-heading">FRAGEN.</span></h2></div><Faq items={faqs.filter((f) => f.pillar === "all")} /></section>
      <section className="final-cta"><div className="section-kicker">DEIN LEBEN WARTET NICHT.</div><h2>WENIGER IRGENDWANN.<br />MEHR <span>JETZT.</span></h2><a className="button-dark" href={contact.cal} target="_blank" rel="noreferrer">Lass uns deinen Anfang finden <MoveUpRight size={22} /></a><p>Veränderung beginnt mit einer Entscheidung. 20 Minuten Orientierung – direkt mit Michél.</p><span className="cta-decoration" aria-hidden="true">✳</span></section>
    </>
  );
}
