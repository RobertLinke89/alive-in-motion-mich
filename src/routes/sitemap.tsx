import { createFileRoute, Link } from "@tanstack/react-router";
import { modules, pillars } from "@/content/content";
import { posts } from "@/content/posts";
import { byOfferOrder } from "@/content/configurator";
import { Kicker } from "@/components/site";

export const Route = createFileRoute("/sitemap")({
  staticData: { sitemap: false },
  head: () => ({ meta: [
    { title: "Sitemap — Alle Säulen, Module und Eingänge | M³" },
    { name: "description", content: "Alle Säulen, Module und Eingänge des M³ Systems – ohne Umwege." },
    { property: "og:title", content: "Sitemap — Alle Säulen, Module und Eingänge | M³" },
    { property: "og:description", content: "Alle Säulen, Module und Eingänge des M³ Systems – ohne Umwege." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Sitemap,
});

function Sitemap() {
  return (
    <section className="section-wrap legal sitemap">
      <Kicker>VERZEICHNIS</Kicker>
      <h1>M³ System-Sitemap</h1>
      <p className="page-lead">Alle Säulen, Module und Eingänge – ohne Umwege.</p>
      <div className="grid-3">
          <nav aria-label="System"><h2>System</h2><Link to="/">Startseite</Link><Link to="/90-tage-challenge">90-Tage-Challenge</Link><Link to="/ueber-mich">Über Michél</Link><Link to="/" hash="faq">FAQ</Link><Link to="/kontakt">Kontakt</Link><Link to="/buchen">Booking</Link><Link to="/impressum">Impressum</Link><Link to="/datenschutz">Datenschutz</Link></nav>
        <nav aria-label="Module"><h2>Säulen &amp; Philosophie</h2>{pillars.map((p) => <div key={p.id}><Link className="sitemap-strong" to="/$slug" params={{ slug: p.slug }}>{p.mark} {p.name}</Link>{modules.filter((m) => m.pillar === p.id).sort(byOfferOrder).map((m) => <Link key={m.slug} to="/$slug" params={{ slug: m.slug }}>{m.title}</Link>)}</div>)}</nav>
        <nav aria-label="Journal"><h2>Journal</h2><Link className="sitemap-strong" to="/blog">Alle Texte</Link>{posts.map((p) => <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }}>{p.title}</Link>)}</nav>
      </div>
    </section>
  );
}
