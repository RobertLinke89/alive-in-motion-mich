import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { contact } from "@/content/content";
import { Faq, Kicker, PageHero } from "@/components/site";

export const Route = createFileRoute("/buchen")({
  head: () => ({ meta: [
    { title: "Booking — 1:1 High-Performance Begleitung | M³ Michél Meier" },
    { name: "description", content: "Täglicher direkter Zugriff auf Michél Meier: 30 Tage 1:1 Begleitung über Stoffwechsel, Biomechanik und Regeneration." },
    { property: "og:title", content: "Booking — 1:1 High-Performance Begleitung | M³ Michél Meier" },
    { property: "og:description", content: "Täglicher direkter Zugriff auf Michél Meier: 30 Tage 1:1 Begleitung über Stoffwechsel, Biomechanik und Regeneration." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Booking,
});

const included = [
  { t: "360° Diagnostik & Kickoff", d: "Blutbild, Stoffwechsel- & Bewegungsanalyse" },
  { t: "Täglicher 1:1 Direktdraht", d: "Tägliche Feedback-Schleife via WhatsApp & Voice" },
  { t: "Wöchentliche Strategy Calls", d: "Deep-Dive Video-Calls zur Progression" },
];
const roadmap = [
  { t: "Tag 01: 360° Baseline & Zieldefinition", d: "Ausführliche Anamnese, Bewegungs- & Lebensstilanalyse." },
  { t: "Tag 02–07: Akuter Reset & Engpass-Beseitigung", d: "Sofortige Entlastung des primären Energie-Lecks." },
  { t: "Tag 08–21: Progressive Adaption & Festigung", d: "Tägliches Finetuning von Ernährung, Reizen und Regeneration." },
  { t: "Tag 22–30: Leistungs-Stabilisierung & Zukunfts-Plan", d: "Feste Verankerung im Kalender und Übergang in Autonomie." },
];
const questions = [
  { q: "Warum beträgt die Mindestabnahme 30 Tage?", a: "Biologische Adaptionsprozesse (Zellstoffwechsel, Gelenk-Gewebe, Neuroplastizität) benötigen mindestens 3 bis 4 Wochen konsistenter Reize. Alles darunter ist Symptombekämpfung, keine nachhaltige Transformation." },
  { q: "Kann die Begleitung nach 30 Tagen verlängert werden?", a: "Ja. Viele Klienten verlängern im 30-Tage-Takt oder wechseln im Anschluss in den flexiblen M³ System Hold Modus zur langfristigen Absicherung." },
  { q: "Wie läuft die tägliche Kommunikation ab?", a: "Über einen direkten, priorisierten WhatsApp-Kanal mit schnellen Feedback-Schleifen und Sprachnachrichten, ergänzt durch geplante Video-Deep-Dives via Cal.com." },
];

function Booking() {
  return (
    <>
      <PageHero kicker="EXKLUSIVE 1:1 BEGLEITUNG · MICHÉL MEIER" title={<>1:1 High-Performance Begleitung. <em>Täglicher Zugriff.</em></>} lead="Täglicher direkter Zugriff auf Michél Meier. Kein Standard-Trainingsplan und keine distanzierte Betreuung. Ein ganzheitlich synchronisiertes System über Stoffwechsel, Biomechanik und neuronale Regeneration.">
        <div className="cta-row">
          <a className="button-primary" href={contact.wa("Hallo Michél, ich interessiere mich für die 30-Tage Begleitung für 150€/Tag.")} target="_blank" rel="noreferrer">Schreib mir <ArrowUpRight size={19} /></a>
          <a className="text-link" href={contact.cal} target="_blank" rel="noreferrer">30 Min. Slot buchen (Cal.com) <ArrowUpRight size={17} /></a>
        </div>
      </PageHero>
      <section className="section-wrap block-plain grid-2">
        <div className="tile tile-accent"><span className="tile-badge">DIE KONDITIONEN</span><p className="price">150 € <span>/ Tag</span></p><p><strong>Mindestabnahme: 30 Tage (4.500 €)</strong></p><p>Feste Limitierung auf maximal 3 Klienten parallel, um kompromisslose Betreuungsqualität und messbare Resultate zu garantieren.</p><ul className="detail-list">{included.map((i) => <li key={i.t}><strong>{i.t}</strong><span>{i.d}</span></li>)}</ul></div>
        <div className="tile"><span className="tile-badge">DER 30-TAGE-ABLAUF</span><h3>Strukturierter Fahrplan, null Raten</h3><p>Jeder Tag hat ein klares Ziel – von der Diagnostik bis zur gefestigten Routine:</p><ul className="detail-list">{roadmap.map((i) => <li key={i.t}><strong>{i.t}</strong><span>{i.d}</span></li>)}</ul></div>
      </section>
      <section className="faq-section section-wrap block"><div><Kicker>HÄUFIGE FRAGEN</Kicker><h2>WICHTIGE<br /><span className="muted-heading">RAHMENBEDINGUNGEN.</span></h2></div><Faq items={questions} /></section>
    </>
  );
}
