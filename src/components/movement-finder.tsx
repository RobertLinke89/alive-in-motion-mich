import { useEffect, useRef, useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { wa } from "@/content/content";
import { imageProps } from "@/content/images";
import { Kicker } from "@/components/site";
import { findMovement } from "@/lib/finder.functions";
import { findOption, finderWhatsApp, GOAL_MAX, GOAL_MIN } from "@/lib/finder";

const ideas = [
  "Ich bin ständig müde, obwohl ich genug schlafe.",
  "Mein Rücken bremst mich beim Training.",
  "Ich will stärker und explosiver werden.",
  "Meine Pläne halten nie länger als zwei Wochen.",
  "Abends komme ich nicht runter.",
  "Wir wollen zu zweit starten.",
];

const FALLBACK = "Der Finder ist gerade nicht erreichbar. Schreib Michél direkt — er ordnet dich persönlich ein.";

export function MovementFinder() {
  const [goal, setGoal] = useState("");
  const ask = useServerFn(findMovement);
  const finder = useMutation({ mutationFn: (text: string) => ask({ data: { goal: text } }) });

  const trimmed = goal.trim();
  const tooShort = trimmed.length < GOAL_MIN;
  const result = finder.data;
  const answer = result?.ok ? result.answer : null;
  const pick = findOption(answer?.slug);
  const second = findOption(answer?.alternative);
  const error = finder.isError ? FALLBACK : result && !result.ok ? result.error : null;

  // The recommendation slides in piece by piece when it arrives.
  const card = useRef<HTMLElement>(null);
  const shownSlug = answer?.slug;
  useEffect(() => {
    const el = card.current;
    if (!el || !shownSlug || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    void import("animejs").then(({ animate, stagger }) => {
      if (cancelled) return;
      animate(el, { opacity: [0, 1], translateY: [30, 0], duration: 700, ease: "out(4)" });
      animate(el.querySelectorAll(".finder-body > *"), { opacity: [0, 1], translateX: [24, 0], duration: 650, delay: stagger(70, { start: 150 }), ease: "out(3)" });
    });
    return () => { cancelled = true; };
  }, [shownSlug, answer?.reason]);

  function submit(event: FormEvent) {
    event.preventDefault();
    if (tooShort || finder.isPending) return;
    window.__lovableEvents?.track?.("project.finder_submitted");
    finder.mutate(trimmed);
  }

  return (
    <section className="finder section-wrap block" id="finder" aria-labelledby="finder-title">
      <div className="finder-intro">
        <Kicker>KI-BEWEGUNGSFINDER</Kicker>
        <h2 id="finder-title">WO FÄNGST<br /><span className="muted-heading">DU AN?</span></h2>
        <p>Sag in deinen Worten, was du willst oder was dich bremst. Der Finder ordnet dich in M¹, M² oder M³ ein und zeigt dir das passende Angebot.</p>
      </div>
      <div className="finder-panel">
        <form onSubmit={submit}>
          <label htmlFor="finder-goal">Dein Ziel</label>
          <textarea id="finder-goal" value={goal} onChange={(e) => setGoal(e.target.value)} maxLength={GOAL_MAX} rows={4} placeholder="z. B. Ich will wieder schmerzfrei mit meinen Kindern toben können." />
          <div className="finder-ideas" role="group" aria-label="Beispiele">
            {ideas.map((idea) => <button type="button" key={idea} onClick={() => setGoal(idea)}>{idea}</button>)}
          </div>
          <div className="finder-actions">
            <button className="button-primary" type="submit" disabled={tooShort || finder.isPending}>{finder.isPending ? "Finder sortiert …" : "Passendes Angebot finden"} <Sparkles size={19} /></button>
            <span>{goal.length} / {GOAL_MAX}</span>
          </div>
          <p className="finder-note">KI-Einordnung, kein Ersatz für ein Gespräch oder ärztlichen Rat. Dein Text wird zur Auswertung an einen KI-Dienst gesendet — bitte keine sensiblen Angaben.</p>
        </form>
        <div className="finder-result" aria-live="polite">
          {finder.isPending && <p className="finder-wait">Einen Moment — dein Ziel wird eingeordnet.</p>}
          {!finder.isPending && error && <div className="finder-error" role="alert"><p>{error}</p><a className="text-link" href={wa.talk} target="_blank" rel="noreferrer">Michél schreiben <ArrowUpRight size={17} /></a></div>}
          {!finder.isPending && answer && pick && (
            <article className="finder-card" ref={card}>
              <div className="finder-media"><img {...imageProps(pick.image)} alt="" loading="lazy" /><span>{pick.priceLabel ?? "Säule"}</span></div>
              <div className="finder-body">
                <p className="offer-badge">DEINE EMPFEHLUNG · {pick.mark}</p>
                <h3>{pick.title}</h3>
                <p className="finder-kicker">{pick.kicker}</p>
                <p>{answer.reason}</p>
                <p className="finder-step"><strong>Dein erster Schritt</strong>{answer.firstStep}</p>
                <p className="finder-note">Beim Öffnen von WhatsApp werden dein abgesendetes Ziel und diese Empfehlung in die Nachricht übernommen. Du kannst sie vor dem Senden bearbeiten.</p>
                <div className="finder-links">
                  <Link className="button-primary" to="/$slug" params={{ slug: pick.slug }}>{pick.kind === "pillar" ? "Säule öffnen" : "Angebot ansehen"} <ArrowUpRight size={19} /></Link>
                  <a className="text-link" href={finderWhatsApp(finder.variables ?? "", pick.title)} onClick={() => window.__lovableEvents?.track?.("project.contact_clicked", { channel: "whatsapp", source: "finder", offer: pick.slug })} target="_blank" rel="noreferrer">Mit Michél besprechen <ArrowUpRight size={17} /></a>
                </div>
                {second && <p className="finder-second">Auch passend: <Link to="/$slug" params={{ slug: second.slug }}>{second.title}</Link></p>}
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
