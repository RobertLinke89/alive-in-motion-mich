import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { challenge, challengeChecks, challengeFaqs, challengeIncluded, challengeRegistration, challengeRules } from "@/content/challenge";
import { contact } from "@/content/content";
import { posts } from "@/content/posts";
import { shareImage } from "@/content/images";
import { ChallengeBlueprint } from "@/components/challenge";
import { Faq, Kicker, PageHero, PostCard } from "@/components/site";

export const Route = createFileRoute("/90-tage-challenge")({
  staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: "90-Tage-Challenge — Food. Move. Repeat. | M³" },
    { name: "description", content: "4. Januar bis 31. März 2027: persönlicher Trainingsplan, Ernährung und Gruppenbegleitung mit Michél. 99 € pro Monat für 3 Monate." },
    { property: "og:title", content: "90 Tage. Klarer Plan. | M³ Michél Meier" },
    { property: "og:description", content: "Food. Move. Repeat. Dein Plan für Januar–März 2027. 99 €/Monat, 3 Monate. Kick-off am 2. Januar um 19 Uhr." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { property: "og:image", content: shareImage(challenge.image) },
    { name: "twitter:image", content: shareImage(challenge.image) },
  ] }),
  component: ChallengePage,
});

function ChallengePage() {
  return <>
    <PageHero kicker="FOOD · MOVE · REPEAT · MIT MICHÉL" title={<>90 Tage.<br /><em>Klarer Plan.</em></>} lead="Nicht perfekt starten — sondern mit einem Plan, der auch an einem ganz normalen Dienstag funktioniert." image={challenge.image} alt="Michél Meier beim Training">
      <div className="cta-row"><Link className="button-primary" to="/90-tage-challenge" hash="schedule">Deinen Plan erstellen <ArrowUpRight size={19} /></Link><Link className="text-link" to="/90-tage-challenge" hash="pricing">99 € / Monat · Alle Details <ArrowUpRight size={17} /></Link></div>
    </PageHero>
    <dl className="challenge-facts"><div><dt>ZEITRAUM</dt><dd>{challenge.period}</dd></div><div><dt>KICK-OFF ZOOM</dt><dd>{challenge.kickoff}</dd></div><div><dt>WÖCHENTLICH</dt><dd>Samstag · 19 Uhr</dd></div><div><dt>INVESTITION</dt><dd>99 € / Monat · 3 Monate</dd></div></dl>
    <section className="section-wrap block-plain"><div className="section-heading"><div><Kicker>NICHT PERFEKT. SONDERN MACHBAR.</Kicker><h2>FÜR EINEN GANZ<br /><span className="muted-heading">NORMALEN DIENSTAG.</span></h2></div><p>Keine Crash-Diät. Kein Einheitsplan.<br />Kein Körpervergleich.<br />Drei klare Bausteine für 90 Tage.</p></div><div className="grid-3">{[
      { mark: "01 · M¹ FOOD", title: "Konstante Energie.", text: "Einfacher Wochenbaukasten und sinnvolle LifePlus-Supplementierung — ohne Verbotslisten.", slug: "metabolism" },
      { mark: "02 · M² MOVE", title: "Spürbare Kraft.", text: "2–4× pro Woche saubere Progression im Studio oder zuhause plus realistische Alltagsbewegung.", slug: "movement" },
      { mark: "03 · M³ REPEAT", title: "Fortschritt, der bleibt.", text: "Kurze Wochenchecks und Samstags-Zooms — gemessen allein am eigenen Startpunkt.", slug: "mental-performance" },
    ].map((item) => <div className="tile tile-accent" key={item.mark}><span className="tile-badge">{item.mark}</span><h3>{item.title}</h3><p>{item.text}</p><Link className="text-link" to="/$slug" params={{ slug: item.slug }}>Säule entdecken <ArrowUpRight size={16} /></Link></div>)}</div></section>
    <section className="section-wrap block"><Kicker>DEIN FAHRPLAN · SCHRITT FÜR SCHRITT</Kicker><h2 className="block-title">VOM ANFANG ZUM NEUEN STANDARD.</h2><p className="page-text">Das sind unsere Schwerpunkte, keine Ergebnisgarantie. Dein Fortschritt richtet sich nach deinem Ausgangspunkt und Alltag.</p><ol className="steps"><li><span>TAG 14 · FUNDAMENT</span><h3>Energie. Rhythmus. Anfang.</h3><p>Ernährungsroutinen aufbauen und die ersten Trainingseinheiten verlässlich im Kalender verankern.</p></li><li><span>TAG 45 · DYNAMIK</span><h3>Kraft &amp; saubere Technik.</h3><p>Trainingsfortschritt dokumentieren, Technik festigen und Erholung bewusst einplanen.</p></li><li><span>TAG 90 · NEUER STANDARD</span><h3>Routinen statt Willenskraft.</h3><p>Mit einem persönlichen System weitergehen, das auch in engen Arbeitswochen tragfähig bleibt.</p></li></ol></section>
    <section className="section-wrap block" id="schedule"><div className="section-heading"><div><Kicker>PERSÖNLICHER BLUEPRINT · DREI KLICKS</Kicker><h2>STELL DIR DEINEN<br /><span className="muted-heading">90-TAGE-PLAN ZUSAMMEN.</span></h2></div><p>Dein Fokus. Dein Zeitbudget. Dein Ort.<br />Sieh direkt deinen konkreten Einstieg.</p></div><ChallengeBlueprint /><div className="challenge-details"><details><summary>Check-ins: Vier Punkte. Freiwillig &amp; privat.</summary><p>Gewicht, Fotos und Umfänge bleiben privat. Für die Gruppe reicht: „Das lief gut / Das war schwierig / Das probiere ich nächste Woche.“</p><ul className="detail-list">{challengeChecks.map((item) => <li key={item.title}><strong>{item.title}</strong><span>{item.text}</span></li>)}</ul></details><details><summary>Spielregeln: 7 klare Basics. Kein Detox-Theater.</summary><ol>{challengeRules.map((rule) => <li key={rule}>{rule}</li>)}</ol></details></div></section>
    <section className="section-wrap block challenge-pricing" id="pricing"><div className="challenge-price-copy"><Kicker>EIN PREIS · ALLES DRIN</Kicker><h2>90-TAGE-<br />CHALLENGE.</h2><p>{challenge.period}</p><p className="price">99 € <span>/ Monat</span></p><p><strong>3 Monate · 297 € insgesamt</strong><br />Klarer Rahmen für Januar, Februar und März.</p><a className="button-primary" href={challengeRegistration} target="_blank" rel="noreferrer">Platz anfragen — 99 €/Monat <ArrowUpRight size={20} /></a><p className="challenge-small">Anmeldung und Zahlungsdetails direkt mit Michél — keine Zahlung auf dieser Seite.</p><a className="text-link" href={contact.cal} target="_blank" rel="noreferrer">Kostenloses Vorgespräch <ArrowUpRight size={17} /></a></div><div className="challenge-included"><h3>IM PREIS ENTHALTEN</h3>{challengeIncluded.map((item) => <div key={item.title}><Check size={20} /><div><h4>{item.title}</h4><p>{item.text}</p></div></div>)}</div></section>
    <section className="section-wrap block-plain"><div className="section-heading"><div><Kicker>M³ JOURNAL · WISSEN VOR DEM START</Kicker><h2>VERSTEHEN.<br /><span className="muted-heading">DANN LOSLEGEN.</span></h2></div><Link className="text-link" to="/blog">Alle Texte <ArrowUpRight size={17} /></Link></div><div className="grid-3">{posts.filter((post) => ["warum-das-fundament-zuerst-kommt", "technik-vor-gewicht", "willenskraft-ist-endlich"].includes(post.slug)).map((post) => <PostCard post={post} key={post.slug} />)}</div></section>
    <section className="faq-section section-wrap block"><div><Kicker>KLARHEIT VOR DEM START</Kicker><h2>WICHTIGE<br /><span className="muted-heading">FRAGEN.</span></h2></div><Faq items={challengeFaqs} /></section>
    <section className="final-cta"><Kicker>DEIN ANFANG IST EINE ENTSCHEIDUNG.</Kicker><h2>NICHT IRGENDWANN.<br /><span>AM 4. JANUAR.</span></h2><a className="button-dark" href={challengeRegistration} target="_blank" rel="noreferrer">Mit Michél starten <ArrowUpRight size={22} /></a><p>90 Tage. Dein Plan. Gemeinsam dranbleiben.</p><span className="cta-decoration" aria-hidden="true">✳</span></section>
  </>;
}