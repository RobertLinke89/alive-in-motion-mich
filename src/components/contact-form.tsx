import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { submitContact } from "@/lib/contact.functions";
import { contactSchema, type ContactInput } from "@/lib/contact";
import { contact } from "@/content/content";
import { Kicker } from "./site";

export function ContactForm({ source }: { source: "booking" | "contact" }) {
  const send = useServerFn(submitContact);
  const mutation = useMutation({ mutationFn: (data: ContactInput) => send({ data }) });
  const [validation, setValidation] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mutation.isPending) return;
    const fields = new FormData(event.currentTarget);
    const parsed = contactSchema.safeParse({
      name: fields.get("name"), email: fields.get("email"), phone: fields.get("phone"),
      message: fields.get("message"), interest: fields.get("interest"), source,
      privacy: fields.get("privacy") === "on", trap: fields.get("website"),
    });
    if (!parsed.success) { setValidation("Bitte prüfe deine Angaben und bestätige den Datenschutzhinweis."); return; }
    setValidation("");
    mutation.mutate(parsed.data);
  }
  const success = mutation.data?.ok;
  return <section className="section-wrap block inquiry-section" id="anfrage" aria-labelledby="inquiry-title">
    <div><Kicker>DIREKT & UNVERBINDLICH</Kicker><h2 className="block-title" id="inquiry-title">DEIN ANLIEGEN.<br /><span className="muted-heading">DEIN NÄCHSTER SCHRITT.</span></h2><p className="page-text">Lieber schriftlich anfragen? Schreib Michél hier. Umfang und Preis einer Begleitung werden vor einer Zusammenarbeit persönlich abgestimmt. Diese Anfrage ist keine kostenpflichtige Buchung.</p></div>
    <div className="inquiry-panel">
      {success ? <div role="status"><h3>Deine Anfrage ist gespeichert.</h3><p>Danke für dein Vertrauen. Michél kann dich über die angegebenen Kontaktdaten erreichen.</p><a className="text-link" href={contact.cal} target="_blank" rel="noreferrer">Alternativ Erstgespräch buchen <ArrowUpRight size={17} /></a></div> :
      <form onSubmit={submit}>
        <fieldset><legend>Wobei darf Michél dich begleiten?</legend><label className="inquiry-choice"><input type="radio" name="interest" value="orientation" defaultChecked /> Kostenloses Erstgespräch</label><label className="inquiry-choice"><input type="radio" name="interest" value="coaching" /> 1:1 Begleitung besprechen</label></fieldset>
        <div className="inquiry-fields"><label htmlFor={`${source}-name`}>Dein Name<input id={`${source}-name`} name="name" autoComplete="name" required minLength={2} maxLength={100} /></label><label htmlFor={`${source}-email`}>E-Mail<input id={`${source}-email`} name="email" type="email" autoComplete="email" required maxLength={254} /></label></div>
        <label htmlFor={`${source}-phone`}>Telefon (optional)<input id={`${source}-phone`} name="phone" type="tel" autoComplete="tel" maxLength={50} /></label>
        <label htmlFor={`${source}-message`}>Was möchtest du verändern?<textarea id={`${source}-message`} name="message" rows={4} required minLength={8} maxLength={1500} placeholder="Dein Ziel oder deine Frage — bitte ohne Gesundheitsbefunde oder andere sensible Angaben." /></label>
        <div className="inquiry-trap" aria-hidden="true"><label htmlFor={`${source}-website`}>Website<input id={`${source}-website`} name="website" tabIndex={-1} autoComplete="off" /></label></div>
        <label className="inquiry-choice"><input type="checkbox" name="privacy" required /> <span>Ich habe den <Link to="/datenschutz">Datenschutzhinweis</Link> gelesen. Meine Angaben werden zur Bearbeitung meiner Anfrage verwendet.</span></label>
        <p className="finder-note">Bitte keine Diagnosen, Befunde oder anderen sensiblen Angaben senden.</p>
        {(validation || mutation.isError || mutation.data?.ok === false) && <p role="alert">{validation || "Deine Anfrage konnte nicht gespeichert werden. Bitte versuche es erneut oder buche ein Erstgespräch."}</p>}
        <button className="button-primary" type="submit" disabled={mutation.isPending}>{mutation.isPending ? "Anfrage wird gespeichert …" : "Unverbindlich anfragen"} <ArrowUpRight size={19} /></button>
      </form>}
    </div>
  </section>;
}
