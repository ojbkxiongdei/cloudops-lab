import type { APIRoute } from "astro";
import { courses } from "../data/courses";
import { courseLink, home } from "../data/site";

export const GET: APIRoute = ({ site }) => {
  const routes = [false, true].flatMap((en) => [
    home(en),
    home(en) + "courses/",
    ...courses(en).flatMap((course) => course.lessons.map((_, i) => courseLink(en, course.id, i + 1))),
  ]);
  const urls = routes.map((route) => "<url><loc>" + new URL(route, site) + "</loc></url>");
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      urls.join("\n") +
      "\n</urlset>",
    { headers: { "Content-Type": "application/xml" } },
  );
};
