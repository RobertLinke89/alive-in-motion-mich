import { createFileRoute } from "@tanstack/react-router";
import { LegalView } from "@/components/legal-page";

export const Route = createFileRoute("/datenschutz")({
  head: () => ({ meta: [
    { title: "Datenschutz " },
    { name: "description", content: " M³ Michél Meier|Welche Daten beim Besuch dieser Website verarbeitet werden — und welche nicht." },
    { property: "og:title", content: "Datenschutz " },
    { property: "og:description", content: " M³ Michél Meier|Welche Daten beim Besuch dieser Website verarbeitet werden — und welche nicht." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => <LegalView kind="privacy" />,
});
