import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { pillars } from "@/content/content";
import { posts } from "@/content/posts";
import { shareImage, imageProps } from "@/content/images";
import { CtaBand, formatDate, Kicker, PageError, PageNotFound, PostCard } from "@/components/site";

export const Route = createFileRoute("/blog/$slug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const post = posts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return { slug: post.slug };
  },
  head: ({ params }) => {
    const post = posts.find((p) => p.slug === params.slug);
    const title = post ? `${post.title} | M³ Journal` : "M³ Journal";
    const description = post ? post.excerpt : "Texte aus dem M³ System.";
    return { meta: [
      { title }, { name: "description", content: description },
      { property: "og:title", content: title }, { property: "og:description", content: description },
      { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" },
      ...(post ? [{ property: "og:image", content: shareImage(post.image) }, { name: "twitter:image", content: shareImage(post.image) }] : []),
      ...(post ? [] : [{ name: "robots", content: "noindex" }]),
    ] };
  },
  component: Article,
  notFoundComponent: PageNotFound,
  errorComponent: PageError,
});

function Article() {
  const { slug } = Route.useParams();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return <PageNotFound />;
  const pillar = pillars.find((p) => p.id === post.pillar);
  const related = posts.filter((p) => p.pillar === post.pillar && p.slug !== post.slug).slice(0, 3);
  return (
    <>
      <article className="article">
        <header className="article-head section-wrap">
          <Kicker>JOURNAL · {formatDate(post.date)} · {post.minutes} MIN. LESEZEIT</Kicker>
          <h1>{post.title}</h1>
          <p className="page-lead">{post.excerpt}</p>
        </header>
        <img className="article-image" {...imageProps(post.image, "(max-width: 600px) 100vw, 90vw")} alt="" fetchPriority="high" />
        <div className="article-body">
          {post.sections.map((s, i) => <section key={i}>{"h" in s && <h2>{s.h}</h2>}<p>{s.p}</p></section>)}
          {pillar && <div className="tile tile-accent"><span className="tile-badge">SÄULEN-KONTEXT</span><h3>{pillar.mark} {pillar.name} — {pillar.title}</h3><p>{pillar.subline}</p><Link className="text-link" to="/$slug" params={{ slug: pillar.slug }}>Säule öffnen <ArrowUpRight size={17} /></Link></div>}
          <Link className="text-link" to="/blog">Alle Texte <ArrowUpRight size={17} /></Link>
        </div>
      </article>
      {related.length > 0 && (
        <section className="section-wrap block">
          <Kicker>JOURNAL</Kicker><h2 className="block-title">WEITERE TEXTE ZU DIESER SÄULE.</h2>
          <div className="grid-3">{related.map((p) => <PostCard key={p.slug} post={p} />)}</div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
