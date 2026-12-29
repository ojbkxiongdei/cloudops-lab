import { courses, reference } from "./courses";
import { serviceLink, details, serviceSlugs } from "./services";
import { courseLink, home, root, faq } from "./site";
import { cases, caseLink } from "./cases";
import { captures } from "./caseMedia";

export const routes = [
  "",
  "courses/",
  ...courses(false).flatMap((c) => c.lessons.map((_, n) => "learn/" + c.id + "/" + (n + 1) + "/")),
  ...serviceSlugs.map((slug) => "services/" + slug + "/"),
  ...cases(false).map((c) => "cases/" + c.slug + "/"),
];

export function alternates(path: string) {
  return [
    { code: "zh-CN", url: home(false) + path },
    { code: "en", url: home(true) + path },
    { code: "x-default", url: home(false) + path },
  ];
}

type Page = { en: boolean; path: string; title: string; description: string; site: URL; image: string };
export function graph({ en, path, title, description, site, image }: Page) {
  const absolute = (part: string) => new URL(part, site).href;
  const homepage = absolute(home(en));
  const canonical = homepage + path;
  const base = absolute(root);
  const publisher = { "@id": base + "#publisher" };
  const website = { "@id": base + "#website" };
  const language = en ? "en" : "zh-CN";
  const list = courses(en);
  const [kind, slug, n] = path.split("/");
  const crumbs = [[en ? "Home" : "首页", homepage]];
  const page: Record<string, unknown> = {
    "@type": kind === "courses" ? "CollectionPage" : "WebPage",
    "@id": canonical + "#page",
    url: canonical,
    name: title,
    description,
    inLanguage: language,
    isPartOf: website,
    publisher,
    image,
  };
  const nodes: Record<string, unknown>[] = [
    {
      "@type": "Organization",
      ...publisher,
      name: "CloudOps Lab",
      url: base,
      logo: absolute(root + "mark.svg"),
    },
    {
      "@type": "WebSite",
      ...website,
      name: "CloudOps Lab",
      url: base,
      publisher,
      inLanguage: ["zh-CN", "en"],
    },
    page,
  ];
  const courseNode = (course: (typeof list)[number]) => {
    const url = homepage + "courses/#" + course.id;
    return {
      "@type": "Course",
      "@id": url,
      url,
      name: course.name,
      description: course.description,
      provider: publisher,
      inLanguage: language,
      isAccessibleForFree: true,
      hasPart: course.lessons.map((lesson, i) => ({
        "@type": "LearningResource",
        "@id": absolute(courseLink(en, course.id, i + 1)) + "#lesson",
        name: lesson.title,
        url: absolute(courseLink(en, course.id, i + 1)),
        position: i + 1,
      })),
    };
  };
  if (kind === "courses" || kind === "learn")
    crumbs.push([en ? "Courses" : "全部课程", homepage + "courses/"]);
  if (kind === "courses") {
    page.mainEntity = {
      "@type": "ItemList",
      itemListElement: list.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: courseNode(c),
      })),
    };
  } else if (kind === "learn") {
    const course = list.find((c) => c.id === slug)!;
    const i = Number(n) - 1;
    const node = courseNode(course);
    crumbs.push([course.name, node.url], [course.lessons[i].title, canonical]);
    page.mainEntity = {
      ...node.hasPart[i],
      description,
      inLanguage: language,
      isAccessibleForFree: true,
      learningResourceType: en ? "Lesson" : "课程讲义",
      isPartOf: { "@id": node.url },
      citation: reference(course, i),
      publisher,
    };
    nodes.push(node);
  } else if (kind === "cases") {
    const project = cases(en).find((item) => item.slug === slug)!;
    crumbs.push([en ? "Case studies" : "项目案例", homepage + "#cases"], [title, canonical]);
    page.mainEntity = {
      "@type": "Article",
      "@id": canonical + "#article",
      headline: title,
      url: canonical,
      description,
      inLanguage: language,
      articleSection: project.kind,
      image: captures(project.slug, en).map((shot) => absolute(shot.src)),
      mainEntityOfPage: { "@id": canonical + "#page" },
      about: { "@id": absolute(serviceLink(en, project.service)) + "#service" },
      author: publisher,
      publisher,
    };
  } else if (kind === "services") {
    const service = details(en).find((s) => s.slug === slug)!;
    crumbs.push([en ? "Services" : "技术服务", homepage + "#services"], [service.name, canonical]);
    page.mainEntity = {
      "@type": "Service",
      "@id": canonical + "#service",
      name: service.title,
      serviceType: service.name,
      url: canonical,
      description,
      provider: publisher,
      audience: { "@type": "Audience", audienceType: service.audience },
    };
  } else {
    page.hasPart = [
      { "@type": "WebPageElement", name: en ? "Courses" : "实战课程", url: homepage + "#courses" },
      {
        "@type": "WebPageElement",
        name: en ? "Services" : "技术服务",
        url: homepage + "#services",
        about: details(en).map((item) => ({
          "@type": "Service",
          "@id": absolute(serviceLink(en, item.index)) + "#service",
          name: item.name,
          url: absolute(serviceLink(en, item.index)),
          provider: publisher,
        })),
      },
      {
        "@type": "WebPageElement",
        name: en ? "Case studies" : "项目案例",
        url: homepage + "#cases",
        hasPart: cases(en).map((item) => ({
          "@type": "Article",
          "@id": absolute(caseLink(en, item.slug)) + "#article",
          headline: item.title,
          url: absolute(caseLink(en, item.slug)),
        })),
      },
      {
        "@type": "WebPageElement",
        name: en ? "Common questions" : "常见问题",
        url: homepage + "#faq",
        hasPart: faq(en).map(([name, text]) => ({
          "@type": "Question",
          name,
          acceptedAnswer: { "@type": "Answer", text },
        })),
      },
    ];
  }
  if (crumbs.length > 1) {
    page.breadcrumb = {
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map(([name, item], i) => ({
        "@type": "ListItem",
        position: i + 1,
        name,
        item,
      })),
    };
  }
  return { "@context": "https://schema.org", "@graph": nodes };
}
