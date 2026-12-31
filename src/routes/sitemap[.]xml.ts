import { createFileRoute } from "@tanstack/react-router";
import { modules, pillars } from "@/content/content";
import { posts } from "@/content/posts";
import { getRouterInstance } from "@tanstack/react-start";

import { isSitemapRouteIncluded, sitemapPathForLocation, sitemapStaticPaths, sitemapXML, type SitemapEntry } from "@/lib/sitemap";

// TODO: If empty, configure the public site origin before publishing.
const BASE_URL = "https://alive-in-motion-mich.lovable.app";

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        if (!BASE_URL) {
          return new Response("Sitemap domain not configured", {
            status: 503,
            headers: { "Cache-Control": "no-store" },
          });
        }
        const router = await getRouterInstance();
        const entries: SitemapEntry[] = sitemapStaticPaths(router).map((path) => ({ path }));
        if (isSitemapRouteIncluded(router.routesById["/$slug"])) {
          for (const item of [...pillars, ...modules]) {
            const location = router.buildLocation({ to: "/$slug", params: { slug: item.slug }, search: () => ({}), hash: "" });
            const path = sitemapPathForLocation(router, location, "/$slug");
            if (path) entries.push({ path });
          }
        }
        if (isSitemapRouteIncluded(router.routesById["/blog/$slug"])) {
          for (const post of posts) {
            const location = router.buildLocation({ to: "/blog/$slug", params: { slug: post.slug }, search: () => ({}), hash: "" });
            const path = sitemapPathForLocation(router, location, "/blog/$slug");
            if (path) entries.push({ path });
          }
        }
        if (entries.length === 0) {
          return new Response(
            'No pages are included in this sitemap. Check route decisions and ancestor exclusions. Setting "exclude-subtree" on the root excludes the entire site.',
            { status: 404, headers: { "Cache-Control": "no-store" } },
          );
        }
        return new Response(sitemapXML(BASE_URL, entries), {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
