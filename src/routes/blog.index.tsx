import { shareImage } from "@/content/images";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { pillars } from "@/content/content";
import { posts } from "@/content/posts";
import { CtaBand, Kicker, PageHero, PostCard } from "@/components/site";

export const Route = createFileRoute("/blog/")({
  staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: "Journal — Aus dem System | M³ Michél Meier" },
    { name: "description", content: "Texte zu Stoffwechsel, Bewegung und mentaler Leistung — warum M³ in dieser Reihenfolge arbeitet." },
    { property: "og:title", content: "M³ Journal — Aus dem System" },
    { property: "og:description", content: "Kein Hype. Reine Biologie. Texte aus der Praxis von Michél Meier." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { property: "og:image", content: shareImage("/images/blog-fundament.jpg") },
    { name: "twitter:image", content: shareImage("/images/blog-fundament.jpg") },
  ] }),
  component: Blog,
});

function Blog() {
  return (
    <>
      <PageHero kicker="JOURNAL" title="Aus dem System." lead="Drei Säulen. Kein Magazin — warum M³ in dieser Reihenfolge arbeitet.">
        <p className="page-text">Wissen aus der Praxis: kein Hype, reine Biologie. Lesedauer 3–6 Minuten pro Artikel.</p>
      </PageHero>
      {pillars.map((pillar) => (
        <section className="section-wrap block-plain" key={pillar.id}>
          <div className="section-heading"><div><Kicker>{pillar.mark} · {pillar.label}</Kicker><h2>{pillar.name}</h2></div><Link className="text-link" to="/$slug" params={{ slug: pillar.slug }}>Zur Säule <ArrowUpRight size={17} /></Link></div>
          <div className="grid-3">{posts.filter((p) => p.pillar === pillar.id).map((p) => <PostCard key={p.slug} post={p} />)}</div>
        </section>
      ))}
      <CtaBand lead="Vom Wissen zur Umsetzung." />
    </>
  );
}
