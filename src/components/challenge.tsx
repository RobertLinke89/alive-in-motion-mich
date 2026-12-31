import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Check, Dumbbell, Repeat, Utensils } from "lucide-react";
import { challenge, challengeBlueprint, challengeGoals, challengePlaces, type ChallengeFrequency, type ChallengeGoal, type ChallengePlace } from "@/content/challenge";
import { contact } from "@/content/content";
import { imageProps } from "@/content/images";
import { Kicker } from "./site";

export function ChallengeTeaser() {
  return <section className="challenge-teaser section-wrap" aria-labelledby="challenge-teaser-title">
    <div className="challenge-teaser-copy"><Kicker>DEIN START INS NEUE JAHR · 4. JANUAR 2027</Kicker><h2 id="challenge-teaser-title">90 TAGE.<br /><em>MEHR DU.</em></h2><p>Food. Move. Repeat. Dein persönlicher Trainingsplan, klare Ernährungsroutinen und eine Gruppe, die mitzieht.</p><div className="challenge-teaser-actions"><Link className="button-primary" to="/90-tage-challenge">90-Tage-Challenge entdecken <ArrowUpRight size={20} /></Link><span><strong>{challenge.price} € / Monat</strong><br />3 Monate · {challenge.price * challenge.months} € insgesamt</span></div></div>
    <div className="challenge-teaser-media"><img {...imageProps(challenge.image, "(max-width: 700px) 88vw, 40vw")} alt="Michél beim Training für mehr Kraft und Bewegung" loading="lazy" /><span>DEIN PLAN. DEIN TEMPO. DEIN ANFANG.</span></div>
  </section>;
}

export function ChallengeBlueprint() {
  const [goal, setGoal] = useState<ChallengeGoal>("fatloss");
  const [frequency, setFrequency] = useState<ChallengeFrequency>(3);
  const [place, setPlace] = useState<ChallengePlace>("gym");
  const plan = challengeBlueprint(goal, frequency, place);
  return <div className="challenge-planner">
    <div className="challenge-choices">
      <fieldset><legend>01 · Dein Hauptziel</legend><div className="challenge-choice-grid">{challengeGoals.map((item) => <button type="button" key={item.id} aria-pressed={goal === item.id} onClick={() => setGoal(item.id)}>{item.title}{goal === item.id && <Check size={16} />}</button>)}</div></fieldset>
      <fieldset><legend>02 · Dein Zeitbudget</legend><div className="challenge-choice-grid">{([2, 3, 4] as const).map((value) => <button type="button" key={value} aria-pressed={frequency === value} onClick={() => setFrequency(value)}><strong>{value}× / Woche</strong><small>{value === 2 ? "Minimal" : value === 3 ? "Empfohlen" : "Ambitioniert"}</small></button>)}</div></fieldset>
      <fieldset><legend>03 · Dein Trainingsort</legend><div className="challenge-choice-grid">{challengePlaces.map((item) => <button type="button" key={item.id} aria-pressed={place === item.id} onClick={() => setPlace(item.id)}>{item.title}</button>)}</div></fieldset>
    </div>
    <div className="challenge-plan" aria-live="polite" aria-atomic="true"><span className="tile-badge">DEIN PERSÖNLICHER 90-TAGE-BLUEPRINT</span><h3>{plan.title}</h3><span className="challenge-session-count">{plan.sessions} GEPLANTE EINHEITEN</span><ul className="challenge-plan-list"><li><Utensils size={22} /><div><strong>M¹ Ernährung</strong><p>{plan.food}</p></div></li><li><Dumbbell size={22} /><div><strong>M² Trainingsplan</strong><p>{plan.training}</p></div></li><li><Repeat size={22} /><div><strong>M³ Begleitung</strong><p>Kick-off am 2. Januar, wöchentliche Samstags-Zooms und WhatsApp-Gruppenberatung.</p></div></li></ul><a className="button-primary" href={plan.href} target="_blank" rel="noreferrer">Meinen Plan starten — 99 €/Monat <ArrowUpRight size={18} /></a><p className="challenge-small">Buche dein 15-Minuten-Erstgespräch zur Challenge. Besprich deinen Plan mit Michél; deine Auswahl wird nicht an den Kalender übertragen.</p><a className="text-link" href={contact.cal} target="_blank" rel="noreferrer">Erst ein Vorgespräch <ArrowUpRight size={16} /></a></div>
  </div>;
}