import { Link } from "@tanstack/react-router";
import { legal } from "@/content/legal";

export function LegalView({ kind }: { kind: "imprint" | "privacy" }) {
  const page = legal[kind];
  return (
    <section className="section-wrap legal">
      <div className="section-kicker"><span className="accent-line" /> {page.eyebrow.toUpperCase()}</div>
      <h1>{page.title}</h1>
      <p className="page-lead">{page.lead}</p>
      {page.sections.map((block) => (
        <article key={block.h}><h2>{block.h}</h2>{block.p.map((text) => <p key={text.slice(0, 48)}>{text}</p>)}</article>
      ))}
      {kind === "imprint" ? <Link className="text-link" to="/datenschutz">Datenschutz</Link> : <Link className="text-link" to="/impressum">Impressum</Link>}
    </section>
  );
}
