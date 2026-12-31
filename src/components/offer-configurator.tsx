import { contact } from "@/content/content";
import { getRouteApi, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, Sparkles, SlidersHorizontal } from "lucide-react";
import { configuredOffer } from "@/content/configurator";
import { imageProps } from "@/content/images";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MovementFinder } from "./movement-finder";
import { Kicker } from "./site";

const home = getRouteApi("/");

export function OfferConfigurator() {
  const search = home.useSearch();
  const navigate = home.useNavigate();
  const mode = search.mode === "ai" ? "ai" : "self";
  const { pillar, options, selected } = configuredOffer(search.area, search.offer);
  function choose(next: { mode?: string; area?: string; offer?: string }) {
    void navigate({ search: (previous) => ({ ...previous, ...next }), resetScroll: false });
  }

  return <section className="offer-configurator section-wrap block" id="module" aria-labelledby="configurator-title">
    <div className="section-heading"><div><Kicker>DEIN WEG MIT M³</Kicker><h2 id="configurator-title">NICHT ALLES.<br /><span className="muted-heading">DAS PASSENDE.</span></h2></div><p>Wähle einen Baustein oder beschreib dein Ziel.<br />Kein fertiges Paket: deinen Weg, Umfang und Preis<br />klären wir persönlich im kostenlosen Erstgespräch.</p></div>
    <Tabs value={mode} onValueChange={(value) => choose({ mode: value })} className="configurator-tabs">
      <TabsList aria-label="Weg zur passenden Begleitung" className="configurator-tablist">
        <TabsTrigger className="configurator-tab" value="self"><SlidersHorizontal size={18} /> Selbst zusammenstellen</TabsTrigger>
        <TabsTrigger className="configurator-tab" value="ai"><Sparkles size={18} /> Kurz beschreiben</TabsTrigger>
      </TabsList>
      <TabsContent value="self" forceMount className="configurator-content">
        <div className="configurator-grid">
          <div className="configurator-choices">
            <fieldset><legend>01 · Dein Bereich</legend><div className="configurator-areas">
              <button type="button" aria-pressed={pillar === "m1"} onClick={() => choose({ area: "m1", offer: "ernaehrungscoaching" })}><span>M¹</span> Metabolismus</button>
              <button type="button" aria-pressed={pillar === "m2"} onClick={() => choose({ area: "m2", offer: "schmerzfrei" })}><span>M²</span> Movement</button>
            </div></fieldset>
            <fieldset><legend>02 · Dein Baustein</legend><div className="configurator-options">{options.map((offer, i) => <button type="button" key={offer.slug} aria-pressed={selected.slug === offer.slug} onClick={() => choose({ offer: offer.slug })}><span className="configurator-option-number">0{i + 1}</span><span>{offer.title.replace(/^M[¹²] /, "")}</span>{selected.slug === offer.slug && <Check size={18} />}</button>)}</div></fieldset>
            <p className="finder-note">Die Auswahl ist eine Orientierung, keine Buchung. Du musst dich noch nicht festlegen.</p>
          </div>
          <article className="configurator-preview" aria-live="polite" aria-atomic="true">
            <div className="configurator-photo"><img {...imageProps(selected.image, "(max-width: 700px) 88vw, 45vw")} alt="" loading="lazy" /><span>DEINE AUSWAHL · {pillar === "m1" ? "M¹" : "M²"}</span></div>
            <div className="configurator-preview-copy"><h3>{selected.title}</h3><p>{selected.kicker}</p><p className="configurator-summary">{selected.outcome}</p><span className="configurator-price">Individuell nach Umfang</span><div className="configurator-links"><a className="button-primary" href={contact.cal} onClick={() => window.__lovableEvents?.track?.("project.contact_clicked", { channel: "calendar", source: "configurator", offer: selected.slug })} target="_blank" rel="noreferrer">Auswahl mit Michél besprechen <ArrowUpRight size={18} /></a><Link className="text-link" to="/$slug" params={{ slug: selected.slug }}>Baustein im Detail <ArrowUpRight size={17} /></Link></div><p className="finder-note">Buche ein 15-Minuten-Erstgespräch und besprich deine Auswahl mit Michél. Die Auswahl wird nicht an den Kalender übertragen.</p></div>
          </article>
        </div>
      </TabsContent>
      <TabsContent value="ai" forceMount className="configurator-content"><MovementFinder /></TabsContent>
    </Tabs>
    <div className="configurator-philosophy"><span className="configurator-mark">M³</span><div><h3>DIE BASIS, DIE ALLES VERBINDET.</h3><p>Mental Performance ist die Philosophie hinter jedem Baustein: Ernährung, Bewegung und mentale Klarheit als ein System. Keine eigenen M³-Pakete.</p></div><Link className="text-link" to="/$slug" params={{ slug: "mental-performance" }}>Philosophie entdecken <ArrowUpRight size={18} /></Link></div>
  </section>;
}