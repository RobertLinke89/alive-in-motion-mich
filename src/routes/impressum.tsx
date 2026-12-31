import { createFileRoute } from "@tanstack/react-router";
import { LegalView } from "@/components/legal-page";

export const Route = createFileRoute("/impressum")({
  staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: "Impressum | M³ Michél Meier" },
    { name: "description", content: "Angaben gemäß § 5 DDG für M³ Performance, Michél Meier." },
    { property: "og:title", content: "Impressum | M³ Michél Meier" },
    { property: "og:description", content: "Angaben gemäß § 5 DDG für M³ Performance, Michél Meier." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => <LegalView kind="imprint" />,
});
