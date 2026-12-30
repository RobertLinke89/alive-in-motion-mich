import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, ArrowDown, Plus, Minus, Menu, X, MoveUpRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import hero from "@/assets/nature-dance-couple.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "M³ — Spür, dass du lebst. | Michél Meier" },
    { name: "description", content: "Food. Move. Repeat. Ganzheitliches Performance Coaching mit Michél Meier. Für mehr Energie, freie Bewegung und einen klaren Kopf." },
    { property: "og:title", content: "M³ — Spür, dass du lebst." },
    { property: "og:description", content: "Drei Säulen. Ein Körper. Dein Leben. Performance Coaching mit Michél Meier." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

const booking = "https://cal.com/michelmeier/30min";
const whatsapp = "https://wa.me/4917699016640?text=Hallo%20Mich%C3%A9l%2C%20ich%20interessiere%20mich%20f%C3%BCr%20ein%20kostenloses%20Erstgespr%C3%A4ch.";
const origin = "https://webseite-snowy.vercel.app";
const programs = [
  { number: "01", mark: "M¹", title: "FOOD", label: "ENERGIE BEGINNT IN DIR.", subtitle: "Metabolismus & Zellenergie", image: "/images/moodboard/mood-kitchen-day@2x.jpg", description: "Nicht weniger essen. Mehr vom Leben haben. Wir schauen auf deinen Stoffwechsel, deine Ernährung und die Energie, die dir im Alltag fehlt.", detail: "Dein Fundament für echte Energie", points: ["Ernährung, die in deinen Alltag passt", "Stoffwechsel und individuelle Versorgung", "Ein klarer nächster Schritt statt Diät-Chaos"] },
  { number: "02", mark: "M²", title: "MOVE", label: "DEIN KÖRPER WILL LEBEN.", subtitle: "Biomechanik & Schmerzfreiheit", image: "/images/mod-training-v2.jpg", description: "Bewegung ist kein Muss. Sie ist Freiheit. Wir trainieren saubere Bewegungen, stabile Gelenke und Belastbarkeit — Technik vor Gewicht.", detail: "Wieder deinem Körper vertrauen", points: ["Bewegungs- und Gelenk-Screening", "Kontrolle und Mobilität vor Intensität", "Individuelles Performance Training"] },
  { number: "03", mark: "M³", title: "REPEAT", label: "KLARER KOPF. VOLLES LEBEN.", subtitle: "Mindset & neuronale Klarheit", image: "/images/moodboard/mood-books-day@2x.jpg", description: "Raus aus dem Autopiloten. Rein in deinen Rhythmus. Schlaf, Stress und Routinen bilden das Fundament für einen Kopf, der wieder mit dir arbeitet.", detail: "Deinen eigenen Rhythmus finden", points: ["Schlaf und Regeneration verstehen", "Stress bewusster steuern", "Routinen, die bleiben — ohne Selbstoptimierungsdruck"] },
];
const faqs = [
  { question: "Muss ich schon fit sein?", answer: "Nein. Wir starten dort, wo du heute stehst — nach einer Pause, mit wenig Energie oder mit sportlichen Ambitionen. Im Erstgespräch klären wir, welcher Hebel für dich sinnvoll ist." },
  { question: "Wie läuft das kostenlose Erstgespräch ab?", answer: "In rund 20 Minuten per Telefon oder Video sprechen wir über deinen Alltag, deine Hürden und deine Ziele. Du bekommst eine erste Einschätzung. Unverbindlich und ohne Druck. Für die Buchung ist ein 30-Minuten-Zeitfenster reserviert." },
  { question: "Geht das auch online?", answer: "Ja. Ernährungsbegleitung und mentale Routinen lassen sich digital begleiten. Beim Personal Training kombinieren wir je nach Wohnort persönliche Termine mit digitaler Begleitung." },
  { question: "Was, wenn ich Schmerzen habe?", answer: "Dann ist das unser Startpunkt. Über M² schauen wir auf Bewegungsqualität und Belastbarkeit, bevor wir Intensität erhöhen. Coaching ersetzt keine medizinische Diagnose oder Behandlung; neue oder starke Beschwerden gehören ärztlich abgeklärt." },
];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);
  const program = selected === null ? undefined : programs[selected];
  return (
    <div className="site-shell" data-testid={ready ? "site-ready" : "site-loading"}>
      <header className="site-header">
        <a className="wordmark" href="#" aria-label="M³ Startseite">M<sup>3</sup><span className="brand-dot">.</span></a>
        <nav className="desktop-nav" aria-label="Hauptnavigation"><a href="#philosophie">Die Philosophie</a><a href="#saeulen">Die 3 Säulen</a><a href="#michel">Michél</a></nav>
        <a className="header-book" href={booking} target="_blank" rel="noreferrer">Lass uns reden <ArrowUpRight size={17} /></a>
        <button className="mobile-toggle" aria-label={menuOpen ? "Menü schließen" : "Menü öffnen"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </header>
      {menuOpen && <nav className="mobile-nav" aria-label="Mobile Navigation">{[["Die Philosophie", "#philosophie"], ["Die 3 Säulen", "#saeulen"], ["Michél", "#michel"]].map(([label, url]) => <a key={url} href={url} onClick={() => setMenuOpen(false)}>{label}<ArrowUpRight /></a>)}</nav>}
      <main>
        <section className="hero" aria-labelledby="hero-title">
          <img className="hero-photo" src={hero.url} alt="Ein Paar verbindet Tanzfitness und freies Körpergewichtstraining auf einer Wiese am Bergsee" width={1792} height={1008} fetchPriority="high" />
          <div className="hero-shade" />
          <div className="hero-topline"><span><i /> PERFORMANCE COACHING MIT MICHÉL MEIER</span><span className="hero-coordinate">KÖRPER. KOPF. LEBEN.</span></div>
          <div className="hero-content"><p className="eyebrow">NICHT NUR FUNKTIONIEREN.</p><h1 id="hero-title">SPÜR, DASS<br />DU <em>LEBST.</em></h1><p className="hero-description">Mehr Energie. Freie Bewegung. Ein klarer Kopf.<br />Dein Körper ist nicht dein Limit. Er ist dein Anfang.</p><a className="button-primary" href={whatsapp} target="_blank" rel="noreferrer">Dein erster Schritt <ArrowUpRight size={21} /></a><span className="hero-note">Kostenloses Erstgespräch. Echt. Unverbindlich.</span></div>
          <div className="hero-bottom"><a href="#philosophie"><span>ES STECKT MEHR IN DIR.</span><ArrowDown size={17} /></a><span>FOOD <span className="tiny-cross">×</span> MOVE <span className="tiny-cross">×</span> REPEAT</span><span className="hero-index">01 — 03</span></div>
        </section>
        <div className="statement-strip"><span>WENIGER AUTOPILOT.</span><span className="strip-star">✳</span><span>MEHR GÄNSEHAUT.</span><span className="strip-star">✳</span><span>MEHR DU.</span><span className="strip-star">✳</span><span>FOOD. MOVE. REPEAT.</span></div>
        <section className="philosophy section-wrap" id="philosophie"><div className="section-kicker"><span className="accent-line" /> DIE PHILOSOPHIE</div><div className="philosophy-grid"><h2>DU BIST NICHT HIER,<br />UM NUR <span className="outline-type">ZU</span><br /><span className="outline-type">FUNKTIONIEREN.</span></h2><div className="philosophy-copy"><span className="small-star">✳</span><p>Du bist hier, um zu fühlen.<br />Um dich zu bewegen. Um das<br />Leben in dir laut werden zu lassen.</p><p className="body-copy">Gesundheit ist kein Häkchen auf deiner To-do-Liste. Sie ist das Fundament für alles, was du sein kannst. Wir verbinden Ernährung, Bewegung und Mindset. Nicht für einen perfekten Körper. Für ein Leben, das sich nach dir anfühlt.</p><a className="text-link" href="#saeulen">Entdecke das M³ Prinzip <ArrowUpRight size={18} /></a></div></div></section>
        <section className="pillars section-wrap" id="saeulen"><div className="section-heading"><div><div className="section-kicker"><span className="accent-line" /> DAS M³ PRINZIP</div><h2>DREI SÄULEN.<br /><span className="muted-heading">EIN GANZES DU.</span></h2></div><p>Alles hängt zusammen.<br />Dein nächster Schritt beginnt dort,<br />wo dein Körper dich braucht.</p></div><div className="pillar-grid">{programs.map((p, index) => <button className={`pillar-card pillar-${index}`} key={p.title} onClick={() => setSelected(index)} aria-label={`${p.mark} ${p.title} entdecken`}><img src={`${origin}${p.image}`} alt={p.subtitle} loading="lazy" /><div className="card-shade" /><div className="card-top"><span>{p.mark}</span><span>{p.number} / 03</span></div><div className="card-bottom"><p>{p.label}</p><h3>{p.title}<span className="card-arrow"><ArrowUpRight size={25} /></span></h3><span className="card-subtitle">{p.subtitle}</span><div className="card-explore">Entdecke deine Möglichkeiten <ArrowUpRight size={16} /></div></div></button>)}</div><div className="pillars-foot"><span>KEINE SCHABLONE. KEIN QUICK FIX. DEIN SYSTEM.</span><span>Leistung durch Gesundheit. <span className="text-primary">Nicht umgekehrt.</span></span></div></section>
        <section className="coach-section" id="michel"><div className="coach-image"><img src={`${origin}/images/michel-trainer.jpg?v=26`} alt="Michél Meier, dein Performance Coach" loading="lazy" /><span className="image-caption">MICHÉL MEIER · DEIN COACH</span></div><div className="coach-copy"><div className="section-kicker"><span className="accent-line" /> KEIN GURU. EIN MENSCH.</div><h2>ICH KENNE<br />DAS <em>FEUER.</em><br />UND DEN STILLSTAND.</h2><p>30+ Jahre Bewegung. Breakdance, Bühne, Weltmeistertitel. Und dann ein Bandscheibenvorfall, der alles verändert hat.</p><p className="body-copy">Ich weiß, wie es sich anfühlt, wenn dein Körper nicht mehr mitspielt. Mein Weg zurück begann nicht mit mehr Härte. Sondern mit Verständnis. Genau das bringe ich in dein Coaching: Erfahrung, Präzision und einen ehrlichen Blick auf dich.</p><a href={whatsapp} target="_blank" rel="noreferrer" className="text-link">Lerne mich kennen <ArrowUpRight size={19} /></a><span className="coach-signature">Michél.</span></div></section>
        <section className="faq-section section-wrap"><div><div className="section-kicker"><span className="accent-line" /> GUT ZU WISSEN</div><h2>KEINE AUSREDEN.<br /><span className="muted-heading">ECHTE ANTWORTEN.</span></h2></div><div className="faq-list">{faqs.map((faq, i) => <div className="faq-item" key={faq.question}><button onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i} aria-controls={`faq-${i}`}>{faq.question}{openFaq === i ? <Minus size={20} /> : <Plus size={20} />}</button><div id={`faq-${i}`} hidden={openFaq !== i}><p>{faq.answer}</p></div></div>)}</div></section>
        <section className="final-cta"><div className="section-kicker">DEIN LEBEN WARTET NICHT.</div><h2>WENIGER IRGENDWANN.<br />MEHR <span>JETZT.</span></h2><a className="button-dark" href={booking} target="_blank" rel="noreferrer">Lass uns deinen Anfang finden <MoveUpRight size={22} /></a><p>Ein Gespräch. Kein Druck. Vielleicht der Anfang von mehr.</p><span className="cta-decoration" aria-hidden="true">✳</span></section>
      </main>
      <footer className="site-footer"><div className="footer-top"><a className="wordmark" href="#" aria-label="Zurück nach oben">M<sup>3</sup><span className="brand-dot">.</span></a><p>FOOD. MOVE. REPEAT.<br /><span>Leistung durch Gesundheit.</span></p><a className="footer-back" href="#">ZURÜCK NACH OBEN <ArrowUpRight size={16} /></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Michél Meier</span><div><a href={`${origin}/impressum`} target="_blank" rel="noreferrer">Impressum</a><a href={`${origin}/datenschutz`} target="_blank" rel="noreferrer">Datenschutz</a></div><span>MIT KÖRPER. MIT KOPF. MIT HERZ.</span></div></footer>
      <Dialog open={!!program} onOpenChange={(open) => { if (!open) setSelected(null); }}><DialogContent className="program-dialog">{program && <><span className="section-kicker text-primary">{program.mark} {program.title}</span><DialogTitle className="program-title">{program.detail}</DialogTitle><DialogDescription className="program-description">{program.description}</DialogDescription><ul>{program.points.map(point => <li key={point}><ArrowUpRight size={17} />{point}</li>)}</ul><a className="button-primary" href={whatsapp} target="_blank" rel="noreferrer">Kostenlos darüber sprechen <ArrowUpRight size={19} /></a><p className="dialog-note">Wir finden gemeinsam heraus, was zu dir passt.</p></>}</DialogContent></Dialog>
    </div>
  );
}
