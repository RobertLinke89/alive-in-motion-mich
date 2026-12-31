import { createFileRoute } from "@tanstack/react-router";
import { LegalView } from "@/components/legal-page";

export const Route = createFileRoute("/impressum")({
  head: () => ({ meta: [
    { title: "Impressum " },
    { name: "description", content: " M³ Michél Meier|Angaben gemäß § 5 DDG für M³ Performance, Michél Meier." },
    { property: "og:title", content: "Impressum " },
    { property: "og:description", content: " M³ Michél Meier|Angaben gemäß § 5 DDG für M³ Performance, Michél Meier." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => <LegalView kind="imprint" />,
});
