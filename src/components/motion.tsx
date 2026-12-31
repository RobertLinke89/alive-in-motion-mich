import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";

/** Everything that glides in when it scrolls into view. Nested matches are skipped, so a card animates as one piece. */
const REVEAL = [
  ".section-kicker", ".section-heading h2", ".section-heading > p", ".philosophy h2", ".philosophy-copy",
  ".pillar-card", ".pillars-foot", ".finder-intro > h2", ".finder-intro > p", ".finder-panel",
  ".module-group-head", ".offer-card", ".block-title", ".experience-title", ".steps li",
  ".configurator-tabs", ".configurator-philosophy",
  ".coach-image", ".coach-copy > *", ".faq-section h2", ".faq-item",
  ".final-cta h2", ".final-cta .button-dark", ".final-cta > p",
  ".tile", ".timeline li", ".page-text", ".article-image", ".article-body section", ".legal article", ".channels a",
  ".footer-grid > *",
  ".challenge-teaser-copy", ".challenge-teaser-media", ".challenge-planner", ".challenge-details", ".challenge-price-copy", ".challenge-included",
].join(",");

type Anime = typeof import("animejs");

function setup({ animate, createAnimatable }: Anime) {
  const undo: (() => void)[] = [];
  const waiting = new Set<HTMLElement>();
  const release = (el: HTMLElement) => {
    el.style.opacity = "";
    el.style.transform = "";
    el.classList.remove("is-revealing");
    waiting.delete(el);
  };

  // Scroll reveals: only what is still below the screen starts hidden, so nothing visible flickers.
  const observer = new IntersectionObserver((entries) => {
    const shown = entries.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement);
    shown.sort((a, b) => {
      const ra = a.getBoundingClientRect();
      const rb = b.getBoundingClientRect();
      return ra.top - rb.top || ra.left - rb.left;
    });
    shown.forEach((el, i) => {
      observer.unobserve(el);
      waiting.delete(el);
      animate(el, { opacity: [0, 1], translateY: [34, 0], duration: 900, delay: Math.min(i * 80, 480), ease: "out(4)", onComplete: () => release(el) });
    });
  }, { rootMargin: "0px 0px -8% 0px" });

  for (const el of document.querySelectorAll<HTMLElement>(REVEAL)) {
    if (el.closest(".hero, .page-hero") || el.parentElement?.closest(REVEAL)) continue;
    if (el.getBoundingClientRect().top < window.innerHeight) continue;
    el.classList.add("is-revealing");
    el.style.opacity = "0";
    el.style.transform = "translateY(34px)";
    waiting.add(el);
    observer.observe(el);
  }
  // A jump (menu link, End key) can skip past hidden pieces: show whatever now lies above the screen.
  let queued = 0;
  const sweep = () => {
    queued = 0;
    for (const el of [...waiting]) {
      if (el.getBoundingClientRect().bottom < 0) { observer.unobserve(el); release(el); }
    }
  };
  const onJump = () => { if (!queued && waiting.size) queued = requestAnimationFrame(sweep); };
  window.addEventListener("scroll", onJump, { passive: true });
  undo.push(() => { window.removeEventListener("scroll", onJump); cancelAnimationFrame(queued); observer.disconnect(); for (const el of [...waiting]) release(el); });

  // Slowly turning stars.
  const stars = document.querySelectorAll<HTMLElement>(".strip-star, .small-star");
  if (stars.length) {
    const spin = animate(stars, { rotate: 360, duration: 9000, loop: true, ease: "linear" });
    undo.push(() => { spin.revert(); });
  }
  const deco = document.querySelector<HTMLElement>(".cta-decoration");
  if (deco) {
    const turn = animate(deco, { rotate: [12, 372], duration: 40000, loop: true, ease: "linear" });
    undo.push(() => { turn.revert(); });
  }

  // The opening photo drifts with the pointer and the scroll position.
  const photo = document.querySelector<HTMLElement>(".hero-photo");
  if (photo) {
    const drift = createAnimatable(photo, { x: 900, y: 900, ease: "out(3)" });
    const move = drift as unknown as { x: (v: number) => void; y: (v: number) => void; revert: () => void };
    let px = 0;
    const apply = () => {
      move.x(px);
      move.y(-Math.min(window.scrollY * 0.06, 26));
    };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      px = (e.clientX / window.innerWidth - 0.5) * -22;
      apply();
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", apply, { passive: true });
    undo.push(() => { window.removeEventListener("pointermove", onPointer); window.removeEventListener("scroll", apply); move.revert(); });
  }

  return () => { for (const fn of undo) fn(); };
}

/** Site-wide motion: scroll reveals, turning stars, the drifting opening photo and the reading-progress line. */
export function SiteMotion() {
  const path = useRouterState({ select: (s) => s.resolvedLocation?.pathname ?? s.location.pathname });
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, [path]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let cleanup = () => {};
    let frame = 0;
    void import("animejs").then((anime) => {
      // The page content hydrates a moment after this component; touching it earlier would clash with React.
      const begun = performance.now();
      const wait = () => {
        if (cancelled) return;
        // React works through the page top to bottom, so the very last element tells us it has finished.
        let last: Element | null = document.querySelector("main");
        while (last?.lastElementChild) last = last.lastElementChild;
        const ready = last ? Object.keys(last).some((key) => key.startsWith("__reactFiber$")) : false;
        if (ready || performance.now() - begun > 4000) cleanup = setup(anime);
        else frame = requestAnimationFrame(wait);
      };
      frame = requestAnimationFrame(wait);
    });
    return () => { cancelled = true; cancelAnimationFrame(frame); cleanup(); };
  }, [path]);

  return <div className="scroll-progress" ref={bar} aria-hidden="true" />;
}
