import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { ArrowUpRight, Menu, Minus, Plus, X } from "lucide-react";
import { contact, modules, pillars, wa } from "@/content/content";
import type { posts } from "@/content/posts";
import { imageProps } from "@/content/images";

export type Pillar = (typeof pillars)[number];
export type Module = (typeof modules)[number];
export type Post = (typeof posts)[number];

export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-");
  return `${d ?? ""}.${m ?? ""}.${y ?? ""}`;
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const links = (
    <>
      <Link to="/" hash="saeulen" onClick={close}>System{open && <ArrowUpRight />}</Link>
      <Link to="/" hash="module" onClick={close}>Konfigurator{open && <ArrowUpRight />}</Link>
      <Link className="nav-challenge" to="/90-tage-challenge" onClick={close}>90-Tage-Challenge{open && <ArrowUpRight />}</Link>
      <Link to="/blog" onClick={close}>Journal{open && <ArrowUpRight />}</Link>
      <Link to="/ueber-mich" onClick={close}>Michél{open && <ArrowUpRight />}</Link>
      <Link to="/kontakt" onClick={close}>Kontakt{open && <ArrowUpRight />}</Link>
    </>
  );
  return (
    <>
      <header className="site-header">
        <Link className="wordmark" to="/" aria-label="M³ Startseite" onClick={close}><span className="wordmark-letter">M</span><sup>3</sup></Link>
        <nav className="desktop-nav" aria-label="Hauptnavigation">{!open && links}</nav>
        <Link className="header-book" to="/buchen" onClick={close}>Erstgespräch <ArrowUpRight size={17} /></Link>
        <button className="mobile-toggle" aria-label={open ? "Menü schließen" : "Menü öffnen"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </header>
      {open && <nav className="mobile-nav" aria-label="Mobile Navigation">{links}</nav>}
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <Link className="wordmark" to="/" aria-label="M³ Startseite"><span className="wordmark-letter">M</span><sup>3</sup></Link>
          <p className="footer-line">Leistung beginnt mit Gesundheit.</p>
          <p className="body-copy">M³ vereint Stoffwechsel (M¹), Biomechanik (M²) und Mindset (M³) zu einem alltagstauglichen System.</p>
        </div>
        <nav aria-label="Säulen">
          <h2>System</h2>
          {pillars.map((p) => <Link key={p.slug} to="/$slug" params={{ slug: p.slug }}>{p.mark} {p.name}</Link>)}
          <Link to="/blog">Journal</Link>
        </nav>
        <nav aria-label="Kontakt">
          <h2>Kontakt</h2>
          <a href={wa.talk} target="_blank" rel="noreferrer">WhatsApp Erstgespräch</a>
          <Link to="/kontakt">Kontakt</Link>
          <Link to="/buchen">Erstgespräch & Begleitung</Link>
          <Link to="/90-tage-challenge">90-Tage-Challenge · 99 €/Monat</Link>
          <Link to="/ueber-mich">Über Michél</Link>
        </nav>
        <nav aria-label="Social Media">
          <h2>Folgen</h2>
          <a href={contact.instagram} target="_blank" rel="noreferrer">Instagram</a>
          <a href={contact.facebook} target="_blank" rel="noreferrer">Facebook</a>
          <a href={contact.youtube} target="_blank" rel="noreferrer">YouTube</a>
        </nav>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Michél Meier · M³ Performance &amp; Gesundheit</span>
        <div><Link to="/impressum">Impressum</Link><Link to="/datenschutz">Datenschutz</Link><Link to="/sitemap">Sitemap</Link></div>
        <span>MIT KÖRPER. MIT KOPF. MIT HERZ.</span>
      </div>
    </footer>
  );
}

export function Kicker({ children }: { children: ReactNode }) {
  return <div className="section-kicker"><span className="accent-line" /> {children}</div>;
}

export function PageHero({ kicker, title, lead, image, alt, children }: { kicker: ReactNode; title: ReactNode; lead?: ReactNode; image?: string; alt?: string; children?: ReactNode }) {
  return (
    <section className={image ? "page-hero" : "page-hero page-hero-plain"}>
      <div className="page-hero-copy">
        <Kicker>{kicker}</Kicker>
        <h1>{title}</h1>
        {lead && <p className="page-lead">{lead}</p>}
        {children}
      </div>
      {image && <div className="page-hero-media"><img {...imageProps(image)} alt={alt ?? ""} fetchPriority="high" /></div>}
    </section>
  );
}

export function CtaRow({ waHref = wa.talk, waLabel = "Schreib mir" }: { waHref?: string; waLabel?: string }) {
  return (
    <div className="cta-row">
      <a className="button-primary" href={waHref} target="_blank" rel="noreferrer">{waLabel} <ArrowUpRight size={19} /></a>
      <a className="text-link" href={contact.cal} target="_blank" rel="noreferrer">30 Min. Slot buchen (Cal.com) <ArrowUpRight size={17} /></a>
      <Link className="text-link" to="/90-tage-challenge">90-Tage-Challenge <ArrowUpRight size={17} /></Link>
    </div>
  );
}

export function Faq({ items }: { items: readonly { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="faq-list">
      {items.map((faq, i) => (
        <div className="faq-item" key={faq.q}>
          <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} aria-controls={`faq-${i}`}>{faq.q}{open === i ? <Minus size={20} /> : <Plus size={20} />}</button>
          <div id={`faq-${i}`} hidden={open !== i}><p>{faq.a}</p></div>
        </div>
      ))}
    </div>
  );
}

export function OfferCard({ module }: { module: Module }) {
  return (
    <Link className="offer-card" to="/$slug" params={{ slug: module.slug }}>
      <div className="offer-media"><img {...imageProps(module.image, "(max-width: 600px) 90vw, (max-width: 1000px) 45vw, 30vw")} alt="" loading="lazy" /><span>{module.priceLabel}</span></div>
      <div className="offer-body">
        <p className="offer-badge">{module.badge}</p>
        <h3>{module.title}</h3>
        <p>{module.kicker}</p>
        <span className="offer-more">Details <ArrowUpRight size={15} /></span>
      </div>
    </Link>
  );
}

export function PostCard({ post }: { post: Post }) {
  const pillar = pillars.find((p) => p.id === post.pillar);
  return (
    <Link className="offer-card" to="/blog/$slug" params={{ slug: post.slug }}>
      <div className="offer-media"><img {...imageProps(post.image, "(max-width: 600px) 90vw, (max-width: 1000px) 45vw, 30vw")} alt="" loading="lazy" />{pillar && <span>{pillar.mark} {pillar.name}</span>}</div>
      <div className="offer-body">
        <p className="offer-badge">{formatDate(post.date)} · {post.minutes} Min.</p>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <span className="offer-more">Lesen <ArrowUpRight size={15} /></span>
      </div>
    </Link>
  );
}

export function CtaBand({ lead = "20 Minuten. Einordnung, Priorität, nächster Schritt." }: { lead?: string }) {
  return (
    <section className="final-cta">
      <div className="section-kicker">DEIN LEBEN WARTET NICHT.</div>
      <h2>BEREIT, DEINE <span>GESUNDHEIT</span><br />NEU ZU STRUKTURIEREN?</h2>
      <a className="button-dark" href={wa.talk} target="_blank" rel="noreferrer">Kostenloses Erstgespräch <ArrowUpRight size={22} /></a>
      <p>{lead} <a className="cta-inline" href={contact.cal} target="_blank" rel="noreferrer">30 Min. Slot buchen (Cal.com) →</a></p>
      <p>Lieber gemeinsam starten? <Link className="cta-inline" to="/90-tage-challenge">90-Tage-Challenge · 99 €/Monat →</Link></p>
      <span className="cta-decoration" aria-hidden="true">✳</span>
    </section>
  );
}

export function PageNotFound() {
  return (
    <section className="section-wrap page-missing">
      <Kicker>404</Kicker>
      <h1>DIESE SEITE GIBT ES NICHT.</h1>
      <p className="page-lead">Der Link ist veraltet oder falsch geschrieben.</p>
      <Link className="button-primary" to="/">Zur Startseite <ArrowUpRight size={19} /></Link>
    </section>
  );
}

export function PageError() {
  return (
    <section className="section-wrap page-missing">
      <Kicker>Fehler</Kicker>
      <h1>DIESE SEITE KONNTE NICHT GELADEN WERDEN.</h1>
      <p className="page-lead">Bitte lade die Seite neu oder geh zurück zur Startseite.</p>
      <a className="button-primary" href="/">Zur Startseite <ArrowUpRight size={19} /></a>
    </section>
  );
}
