import type { APIRoute } from "astro";
import { courses } from "../data/courses";
import { details, serviceLink } from "../data/services";
import { home, courseLink } from "../data/site";
import { cases, caseLink } from "../data/cases";

export const GET: APIRoute = ({ site }) => {
  const url = (path: string) => new URL(path, site).href;
  const lines = [
    "# CloudOps Lab",
    "",
    "> AWS training and cloud engineering services with anonymized AWS case studies, plus bilingual SRE, Google Cloud and Microsoft Azure lessons. Interactive course exercises run in the browser.",
    "",
  ];
  for (const en of [false, true]) {
    lines.push(
      "## " + (en ? "English" : "简体中文"),
      "",
      "- [CloudOps Lab](" + url(home(en)) + ")",
      "- [" + (en ? "Course library" : "课程目录") + "](" + url(home(en) + "courses/") + ")",
      "",
    );
    for (const c of courses(en)) {
      lines.push(
        "### " + c.name,
        "",
        c.description,
        "",
        ...c.lessons.map((l, i) => "- [" + l.title + "](" + url(courseLink(en, c.id, i + 1)) + ")"),
        "",
      );
    }
    lines.push(
      "### " + (en ? "Services" : "技术服务"),
      "",
      ...details(en).map((s) => "- [" + s.title + "](" + url(serviceLink(en, s.index)) + ")"),
      "",
      "### " + (en ? "Anonymized case studies" : "脱敏项目案例"),
      "",
      ...cases(en).map(
        (c) => "- [" + c.title + "](" + url(caseLink(en, c.slug)) + ") — " + c.kind + " · " + c.stack,
      ),
      "",
    );
  }
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
