import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { contact, audience, audits, compass, faqs, modules, pillars, startProof, wa } from "@/content/content";
import { posts } from "@/content/posts";
import { byOfferOrder } from "@/content/configurator";
import { shareImage, imageProps } from "@/content/images";
import { resolveSlug } from "@/content/resolve";
import { CtaBand, CtaRow, Faq, Kicker, OfferCard, PageError, PageHero, PageNotFound, PostCard, type Module, type Pillar } from "@/components/site";

export const Route = createFileRoute("/$slug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const found = resolveSlug(params.slug);
    if (!found) throw notFound();
    if (found.canonical !== params.slug) throw redirect({ to: "/$slug", params: { slug: found.canonical }, statusCode: 301 });
    return found;
  },
  head: ({ params }) => {
    const pillar = pillars.find((p) => p.slug === params.slug);
    const module = modules.find((m) => m.slug === params.slug);
    const title = pillar ? `${pillar.mark} ${pillar.name} — ${pillar.title} | M³` : module ? `${module.title} | M³ Michél Meier` : "M³ — Michél Meier";
    const description = pillar ? pillar.lead : module ? module.kicker : "Leistung beginnt mit Gesundheit.";
    return { meta: [
      { title }, { name: "description", content: description },
      { property: "og:title", content: title }, { property: "og:description", content: description },
      { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
      ...((pillar || module) ? [{ property: "og:image", content: shareImage((pillar ?? module)!.image) }, { name: "twitter:image", content: shareImage((pillar ?? module)!.image) }] : []),
      ...(pillar || module ? [] : [{ name: "robots", content: "noindex" }]),
    ] };
  },
  component: SlugPage,
  notFoundComponent: PageNotFound,
  errorComponent: PageError,
});

function SlugPage() {
  const { slug } = Route.useParams();
  const pillar = pillars.find((p) => p.slug === slug);
  if (pillar) return <PillarView pillar={pillar} />;
  const module = modules.find((m) => m.slug === slug);
  if (module) return <ModuleView module={module} />;
  return <PageNotFound />;
}

const pillarWa: Record<Pillar["id"], string> = { m1: wa.start, m2: wa.start, m3: wa.mental };

function PillarView({ pillar }: { pillar: Pillar }) {
  const offers = modules.filter((m) => m.pillar === pillar.id).sort(byOfferOrder);
  const audit = audits.find((a) => a.id === pillar.id);
  const entry = compass.find((c) => c.id === pillar.id);
  const proofs = startProof.filter((p) => p.pillar === pillar.id);
  const people = audience.filter((p) => p.pillar === pillar.id);
  const texts = posts.filter((p) => p.pillar === pillar.id).slice(0, 3);
  const questions = faqs.filter((f) => f.pillar === pillar.id || f.pillar === "all");
  return (
    <>
      <PageHero kicker={`${pillar.mark} · ${pillar.name} · ${pillar.label}`} title={pillar.title} lead={pillar.lead} image={pillar.image} alt={`${pillar.mark} ${pillar.name}`}>
        <p className="hero-quote">„{pillar.quote}“</p>
        <CtaRow waHref={pillarWa[pillar.id]} />
      </PageHero>
      <section className="section-wrap block-plain split">
        <div><Kicker>{pillar.id === "m3" ? "BASIS & PHILOSOPHIE" : "EINORDNUNG"}</Kicker><h2 className="block-title">{pillar.id === "m3" ? "DIE HALTUNG HINTER DEM GANZEN SYSTEM." : "WANN DIESE SÄULE ZUERST KOMMT."}</h2><p className="page-text">{pillar.body}</p></div>
        <ul className="check-list">{pillar.signals.map((s) => <li key={s}><ArrowUpRight size={17} />{s}</li>)}</ul>
      </section>
      {"prompts" in pillar && (
        <section className="section-wrap block">
          <Kicker>SCHNELLTEST</Kicker><h2 className="block-title">DREI FRAGEN. KEIN NACHDENKEN ERLAUBT.</h2><p className="page-text">Zehn Sekunden pro Frage. Die erste Antwort zählt.</p>
          <div className="grid-3">{pillar.prompts.map((p, i) => <div className="tile" key={p.q}><span className="tile-number">0{i + 1}</span><h3>{p.q}</h3><p>{p.hint}</p></div>)}</div>
        </section>
      )}
      {audit && pillar.id !== "m3" && (
        <section className="section-wrap block grid-2" id="einstieg">
          <div className="tile tile-accent"><span className="tile-badge">{audit.badge}</span><h3>{audit.title}</h3><p>{audit.text}</p><p><strong>{audit.focus}</strong></p><ul className="check-list">{audit.points.map((p) => <li key={p}><ArrowUpRight size={17} />{p}</li>)}</ul></div>
          {entry && <div className="tile tile-media"><img {...imageProps(entry.image)} alt="" loading="lazy" /><div><span className="tile-badge">WANN DIESE SÄULE ZUERST KOMMT</span><h3>{entry.title}</h3><p>{entry.text}</p></div></div>}
        </section>
      )}
      {offers.length > 0 ? <section className="section-wrap block" id="module">
        <Kicker>PASSENDE MODULE</Kicker><h2 className="block-title">DEINE MÖGLICHKEITEN IN {pillar.mark}.</h2>
        <div className="grid-4">{offers.map((m) => <OfferCard key={m.slug} module={m} />)}</div>
      </section> : <section className="section-wrap block" id="module"><Kicker>KEINE PAKETE. EIN SYSTEM.</Kicker><h2 className="block-title">DEIN EINSTIEG IST PERSÖNLICH.</h2><p className="page-text">Mental Performance verbindet alle Bausteine. Im kostenlosen Erstgespräch ordnen wir dein Ziel ein — und klären, wo du mit M¹ oder M² sinnvoll ansetzt.</p><Link className="button-primary" to="/buchen">Kostenloses Erstgespräch <ArrowUpRight size={19} /></Link><Link className="text-link" to="/" hash="module">Deinen Baustein finden <ArrowUpRight size={18} /></Link></section>}
      <section className="section-wrap block">
        <Kicker>GRUNDLAGE</Kicker><h2 className="block-title">WAS WIR ZUGRUNDE LEGEN.</h2>
        <div className="grid-4">{pillar.science.map((s) => <div className="tile tile-photo" key={s.title}><img {...imageProps(s.image)} alt="" loading="lazy" /><h3>{s.title}</h3><p>{s.text}</p></div>)}</div>
      </section>
      <section className="coach-section">
        <div className="coach-image"><img {...imageProps(pillar.experience.image)} alt="Michél Meier" loading="lazy" /><span className="image-caption">ERFAHRUNG · MICHÉL MEIER</span></div>
        <div className="coach-copy"><Kicker>PRAXIS-ERFAHRUNG</Kicker><h2 className="experience-title">{pillar.experience.title}</h2><p className="body-copy">{pillar.experience.text}</p><p className="hero-quote">„{pillar.experience.quote}“</p><Link to="/ueber-mich" className="text-link">Mehr über Michél <ArrowUpRight size={19} /></Link></div>
      </section>
      <section className="section-wrap block-plain">
        <Kicker>ARBEITSWEISE</Kicker><h2 className="block-title">SO SETZEN WIR DAS UM.</h2>
        <div className="grid-3">{pillar.principles.map((p, i) => <div className="tile" key={p.title}><span className="tile-number">0{i + 1}</span><h3>{p.title}</h3><p>{p.text}</p></div>)}</div>
      </section>
      {proofs.length > 0 && (
        <section className="section-wrap block">
          <Kicker>BEGRÜNDUNG</Kicker><h2 className="block-title">WARUM DAS STIMMT.</h2>
          <div className="grid-2">{proofs.map((p) => <div className="tile tile-media" key={p.title}><img {...imageProps(p.image)} alt="" loading="lazy" /><div><h3>{p.title}</h3><p>{p.text}</p></div></div>)}</div>
        </section>
      )}
      {people.length > 0 && (
        <section className="section-wrap block">
          <Kicker>ZIELGRUPPEN UND PRAXIS</Kicker><h2 className="block-title">FÜR WEN DIESE SÄULE GEBAUT IST.</h2>
          <div className="grid-2">{people.map((p) => (
            <div className="tile" key={p.title}>
              <div className="persona"><img {...imageProps(p.image)} alt={p.persona} loading="lazy" /><div><span className="tile-badge">{p.persona}</span><h3>{p.title}</h3></div></div>
              <div className="chat"><p className="chat-client">{p.dailyLife}</p><p className="chat-michel">{p.approach}</p></div>
            </div>
          ))}</div>
        </section>
      )}
      {texts.length > 0 && (
        <section className="section-wrap block">
          <div className="section-heading"><div><Kicker>VERTIEFENDE ARTIKEL</Kicker><h2>MEHR AUS DEM<br /><span className="muted-heading">JOURNAL.</span></h2></div><Link className="text-link" to="/blog">Alle Texte <ArrowUpRight size={17} /></Link></div>
          <div className="grid-3">{texts.map((p) => <PostCard key={p.slug} post={p} />)}</div>
        </section>
      )}
      <section className="faq-section section-wrap block" id="faq"><div><Kicker>FAQ</Kicker><h2>FRAGEN ZU<br /><span className="muted-heading">DIESER SÄULE.</span></h2></div><Faq items={questions} /></section>
      <CtaBand />
    </>
  );
}

function ModuleView({ module }: { module: Module }) {
  const pillar = pillars.find((p) => p.id === module.pillar);
  const related = modules.filter((m) => m.pillar === module.pillar && m.slug !== module.slug).sort(byOfferOrder);
  return (
    <>
      <PageHero kicker={`${module.badge} · ${module.priceLabel}`} title={module.title} lead={module.kicker} image={module.image} alt={module.title}>
        <p className="page-text">{module.text}</p>
        <div className="tag-row">{module.tags.map((t) => <span key={t}>{t}</span>)}</div>
        <CtaRow waHref={module.wa} />
      </PageHero>
      <section className="section-wrap block-plain grid-2">
        <div className="tile tile-accent"><span className="tile-badge">DAS RESULTAT</span><h3>{module.outcome}</h3><p><strong>Investition: Individuell nach Umfang</strong></p><p>Umfang und Preis werden vor einer Zusammenarbeit persönlich abgestimmt.</p></div>
        <div className="tile"><span className="tile-badge">FÜR WEN</span><h3>Wenn das hier sitzt, sitzt das Modul.</h3><ul className="check-list">{module.forWhom.map((f) => <li key={f}><ArrowUpRight size={17} />{f}</li>)}</ul><p>→ Persönliche Begleitung durch Michél</p></div>
      </section>
      <section className="section-wrap block">
        <Kicker>ABLAUF</Kicker><h2 className="block-title">SO ARBEITEN WIR ZUSAMMEN.</h2>
        <ol className="steps">{module.steps.map((s, i) => <li key={s.title}><span>0{i + 1}</span><h3>{s.title}</h3><p>{s.text}</p></li>)}</ol>
      </section>
      <section className="section-wrap block grid-2">
        <div className="tile"><span className="tile-badge">WAS ENTHALTEN IST</span><h3>Was wir konkret machen.</h3><ul className="check-list">{module.includes.map((f) => <li key={f}><ArrowUpRight size={17} />{f}</li>)}</ul></div>
        {pillar && <div className="tile"><span className="tile-badge">SÄULEN-KONTEXT</span><h3>Teil von {pillar.mark} {pillar.name}</h3><p>{pillar.subline}</p><Link className="text-link" to="/$slug" params={{ slug: pillar.slug }}>Säule öffnen <ArrowUpRight size={17} /></Link></div>}
      </section>
      {related.length > 0 && (
        <section className="section-wrap block">
          <Kicker>PASSENDE MODULE</Kicker><h2 className="block-title">WEITER IN {pillar?.mark ?? "M³"}.</h2>
          <div className="grid-4">{related.map((m) => <OfferCard key={m.slug} module={m} />)}</div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
