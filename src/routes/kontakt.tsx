import { shareImage } from "@/content/images";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { contact } from "@/content/content";
import { ContactForm } from "@/components/contact-form";
import { CtaRow, Kicker, PageHero } from "@/components/site";

export const Route = createFileRoute("/kontakt")({
  staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: "Kontakt — Erstgespräch mit Michél | M³" },
    { name: "description", content: "15 Minuten Einordnung, Priorität und nächster Schritt. Unverbindlich per Telefon oder Video." },
    { property: "og:title", content: "Kontakt — Erstgespräch mit Michél | M³" },
    { property: "og:description", content: "15 Minuten Einordnung, Priorität und nächster Schritt. Unverbindlich per Telefon oder Video." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { property: "og:image", content: shareImage("/images/moodboard/mood-pushup.jpg") },
    { name: "twitter:image", content: shareImage("/images/moodboard/mood-pushup.jpg") },
  ] }),
  component: Contact,
});

const steps = [
  { t: "Nachricht", d: "Du schreibst kurz, wo es gerade hakt. Über die kurze Anfrage oder direkt im Erstgespräch." },
  { t: "Gespräch", d: "Wir prüfen ehrlich, ob M³ der richtige Hebel ist. Danach eine erste Einschätzung." },
  { t: "Nächster Schritt", d: "Die passende Säule oder das passende Modul. Du entscheidest. Kein Druck." },
];

function Contact() {
  return (
    <>
      <PageHero kicker="KONTAKT" title="Erstgespräch mit Michél." lead="15 Minuten. Einordnung, Priorität, nächster Schritt. Unverbindlich — per Telefon oder Video." image="/images/moodboard/mood-pushup.jpg" alt="Michél Meier beim Training">
        <CtaRow label="Erstgespräch buchen" />
      </PageHero>
      <section className="section-wrap block-plain grid-2">
        <div className="tile tile-accent"><span className="tile-badge">DIREKTKONTAKT</span><h3>Schnell &amp; Unverbindlich</h3><p>Wähle deinen bevorzugten Kanal – direkt und persönlich mit Michél:</p>
          <div className="channels">
            <a href={contact.cal} target="_blank" rel="noreferrer">15-Minuten-Erstgespräch buchen <ArrowUpRight size={17} /></a>
            <a href={`tel:+${contact.phone}`}>Telefon: +49 176 99016640 <ArrowUpRight size={17} /></a>
            <a href={contact.instagram} target="_blank" rel="noreferrer">Instagram: @michelmeiermoves <ArrowUpRight size={17} /></a>
          </div>
          <p><strong>→ Antwort meist innerhalb weniger Stunden</strong></p>
        </div>
        <div className="tile"><span className="tile-badge">STANDORTBESTIMMUNG</span><h3>Bereit für deine Standortbestimmung?</h3><p>Sichere dir dein 15-Minuten-Orientierungsgespräch mit Michél — oder sieh dir die 1:1 Begleitung an.</p><a className="text-link" href={contact.cal} target="_blank" rel="noreferrer">Erstgespräch buchen <ArrowUpRight size={17} /></a></div>
      </section>
      <ContactForm source="contact" />
      <section className="section-wrap block">
        <Kicker>ABLAUF</Kicker><h2 className="block-title">SO LÄUFT ES AB.</h2><p className="page-text">Kein Verkaufsdruck. Ein ehrliches Gespräch auf Augenhöhe, um deine Ist-Situation zu verstehen.</p>
        <ol className="steps">{steps.map((s, i) => <li key={s.t}><span>SCHRITT 0{i + 1}</span><h3>{s.t}</h3><p>{s.d}</p></li>)}</ol>
      </section>
    </>
  );
}
