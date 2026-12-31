import { createFileRoute } from "@tanstack/react-router";
import { LegalView } from "@/components/legal-page";

export const Route = createFileRoute("/datenschutz")({
  staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: "Datenschutz | M³ Michél Meier" },
    { name: "description", content: "Informationen zu Kontaktanfragen, KI-Bewegungsfinder und der Nutzung dieser Website." },
    { property: "og:title", content: "Datenschutz | M³ Michél Meier" },
    { property: "og:description", content: "Informationen zu Kontaktanfragen, KI-Bewegungsfinder und der Nutzung dieser Website." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => <LegalView kind="privacy" />,
});
