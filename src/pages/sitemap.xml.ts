import type { APIRoute } from "astro";
import { routes, alternates } from "../data/search";
import { home } from "../data/site";

export const GET: APIRoute = ({ site }) => {
  const urls = routes.flatMap((path) => {
    const links = alternates(path)
      .map(
        ({ code, url }) =>
          '<xhtml:link rel="alternate" hreflang="' + code + '" href="' + new URL(url, site) + '"/>',
      )
      .join("");
    return [false, true].map(
      (en) => "<url><loc>" + new URL(home(en) + path, site) + "</loc>" + links + "</url>",
    );
  });
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
      urls.join("\n") +
      "\n</urlset>",
    { headers: { "Content-Type": "application/xml" } },
  );
};
