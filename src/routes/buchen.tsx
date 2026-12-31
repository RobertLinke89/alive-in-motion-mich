import { shareImage } from "@/content/images";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { contact } from "@/content/content";
import { ContactForm } from "@/components/contact-form";
import { ChallengeTeaser } from "@/components/challenge";
import { Faq, Kicker, PageHero } from "@/components/site";

export const Route = createFileRoute("/buchen")({
  staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: "Erstgespräch & 1:1 Begleitung | M³ Michél Meier" },
    { name: "description", content: "Täglicher direkter Zugriff auf Michél Meier: 30 Tage 1:1 Begleitung über Stoffwechsel, Biomechanik und Regeneration." },
    { property: "og:title", content: "Erstgespräch & 1:1 Begleitung | M³ Michél Meier" },
    { property: "og:description", content: "Täglicher direkter Zugriff auf Michél Meier: 30 Tage 1:1 Begleitung über Stoffwechsel, Biomechanik und Regeneration." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { property: "og:image", content: shareImage("/images/michel-portrait.jpg") },
    { name: "twitter:image", content: shareImage("/images/michel-portrait.jpg") },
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
      <PageHero kicker="DEIN EINSTIEG · MICHÉL MEIER" title={<>Erst Klarheit.<br /><em>Dann dein Weg.</em></>} lead="Starte mit einem kostenlosen Erstgespräch oder besprich eine intensive 1:1 Begleitung. Du musst noch kein Modul auswählen. Gemeinsam klärt ihr, welcher Einstieg und welcher Umfang zu dir passen.">
        <div className="cta-row">
          <a className="button-primary" href={contact.wa("Hallo Michél, ich interessiere mich für ein kostenloses Erstgespräch.")} target="_blank" rel="noreferrer">Kostenloses Erstgespräch <ArrowUpRight size={19} /></a>
          <a className="text-link" href={contact.cal} target="_blank" rel="noreferrer">30 Min. Slot buchen (Cal.com) <ArrowUpRight size={17} /></a>
        </div>
      </PageHero>
      <section className="section-wrap block-plain grid-2" aria-label="Deine Einstiegsmöglichkeiten">
        <div className="tile tile-accent"><span className="tile-badge">01 · ERST ORIENTIEREN</span><h3>Kostenloses Erstgespräch</h3><p>Dein Ziel, die passende Säule und ein konkreter nächster Schritt. Unverbindlich und ohne Verkaufsdruck.</p><a className="button-primary" href={contact.cal} target="_blank" rel="noreferrer">30-Minuten-Slot wählen <ArrowUpRight size={19} /></a><p>Andere Module: Umfang und Preis nach persönlicher Abstimmung.</p></div>
        <div className="tile"><span className="tile-badge">02 · INTENSIV BEGLEITEN</span><h3>30 Tage 1:1 mit Michél</h3><p>Täglicher Direktdraht, wöchentliche Strategy Calls und ein auf dich abgestimmter Fahrplan.</p><p><strong>150 € / Tag · mindestens 30 Tage (4.500 €)</strong></p><a className="text-link" href={contact.wa("Hallo Michél, ich möchte die 30-Tage 1:1 Begleitung für 150 € pro Tag (4.500 € insgesamt) besprechen.")} target="_blank" rel="noreferrer">1:1 Begleitung besprechen <ArrowUpRight size={17} /></a></div>
      </section>
      <section className="section-wrap block grid-2">
        <div className="tile tile-accent"><span className="tile-badge">DIE KONDITIONEN</span><p className="price">150 € <span>/ Tag</span></p><p><strong>Mindestabnahme: 30 Tage (4.500 €)</strong></p><p>Feste Limitierung auf maximal 3 Klienten parallel, um kompromisslose Betreuungsqualität und messbare Resultate zu garantieren.</p><ul className="detail-list">{included.map((i) => <li key={i.t}><strong>{i.t}</strong><span>{i.d}</span></li>)}</ul></div>
        <div className="tile"><span className="tile-badge">DER 30-TAGE-ABLAUF</span><h3>Strukturierter Fahrplan, null Raten</h3><p>Jeder Tag hat ein klares Ziel – von der Diagnostik bis zur gefestigten Routine:</p><ul className="detail-list">{roadmap.map((i) => <li key={i.t}><strong>{i.t}</strong><span>{i.d}</span></li>)}</ul></div>
      </section>
      <ContactForm source="booking" />
      <ChallengeTeaser />
      <section className="faq-section section-wrap block"><div><Kicker>HÄUFIGE FRAGEN</Kicker><h2>WICHTIGE<br /><span className="muted-heading">RAHMENBEDINGUNGEN.</span></h2></div><Faq items={questions} /></section>
    </>
  );
}
