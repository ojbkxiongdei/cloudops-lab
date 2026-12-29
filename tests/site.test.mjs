import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";

const base = (process.env.BASE_PATH || "/cloudops-lab/").replace(/\/?$/, "/");
const pages = readdirSync("dist", { recursive: true }).filter((file) => file.endsWith(".html"));
const read = (file) => readFileSync(join("dist", file), "utf8");
const reviewed = JSON.parse(readFileSync(new URL("./reviewed-media.json", import.meta.url), "utf8"));

test("站点地图仅收录两个语言版本的页面，地址与页面声明一致", () => {
  const sitemap = read("sitemap.xml");
  assert.equal(sitemap.match(/<loc>/g)?.length, pages.length);
  for (const file of pages) {
    const url = read(file).match(/rel="canonical" href="([^"]+)"/)?.[1];
    assert.ok(url && sitemap.includes("<loc>" + url + "</loc>"), file);
  }
});

test("中英文首页、目录及每条路线的课程都能独立访问", () => {
  for (const prefix of ["", "en/"]) {
    const index = read(prefix + "courses/index.html");
    assert.equal((index.match(/data-progress=/g) || []).length, 12);
    for (const course of ["sre", "aws", "gcp", "azure"]) {
      let labs = 0;
      for (let n = 1; n <= 3; n++) {
        const path = prefix + "learn/" + course + "/" + n + "/";
        assert.ok(index.includes('href="' + base + path + '"'));
        const lesson = read(path + "index.html");
        const quiz = lesson.match(/<section id="quiz"[\s\S]*?<\/section>/)?.[0];
        assert.ok(quiz);
        assert.match(quiz, /data-answer="[012]"/);
        assert.equal(quiz.match(/<button\b/g)?.length, 3);
        if (lesson.includes('data-lab="' + course + '"')) labs++;
      }
      assert.equal(labs, 1);
    }
  }
});

test("每个页面都采用站内提交，页面内部链接、锚点和资源在产物中存在", () => {
  assert.equal(pages.length, 58);
  for (const file of pages) {
    const html = read(file);
    assert.ok(!html.includes("mailto:"));
    assert.ok(html.includes("1669186321@qq.com"));
    for (const region of [
      /<footer\b[\s\S]*?<\/footer>/,
      /<dialog\b[^>]*id="contact"[\s\S]*?<\/dialog>/,
    ]) {
      const content = html.match(region)[0];
      assert.match(content, /data-copy="wechat"[^>]*>[\s\S]*?>lhjzqj<\/span>/, file);
      assert.ok(content.includes(file.startsWith("en/") ? "Copy WeChat ID" : "复制微信号"), file);
    }
    assert.ok(html.includes('data-copy="email"'), file);
    assert.match(html, /<form[^>]+method="post"[^>]+action="https:\/\//);
    for (const field of ["category", "email", "message", "website"]) {
      assert.match(html, new RegExp('name="' + field + '"'));
    }
    assert.equal(html.match(/<h1\b/g)?.length, 1);
    for (const [, value] of html.matchAll(/\b(?:src|href)="([^"]+)"/g)) {
      if (/^(https?:|mailto:|data:)/.test(value)) continue;
      const link = new URL(value, "https://localhost" + base + file);
      assert.ok(link.pathname.startsWith(base), file + " " + value);
      const target =
        link.pathname.slice(base.length) + (link.pathname.endsWith("/") ? "index.html" : "");
      assert.ok(existsSync(join("dist", target)), file + " " + value);
      if (link.hash)
        assert.ok(read(target).includes('id="' + link.hash.slice(1) + '"'), file + " " + value);
    }
  }
});

test("每个案例都有首页和服务页入口，咨询类别对应，公开正文不嵌入原件或直接标识符", () => {
  for (const prefix of ["", "en/"]) {
    const list = pages.filter((file) => file.startsWith(prefix + "cases/"));
    assert.equal(list.length, 12);
    const index = read(prefix + "index.html").match(/<section[^>]*id="cases"[\s\S]*?<\/section>/)[0];
    const groups = Array.from(index.matchAll(/data-group="([^"]+)"/g), (m) => m[1]);
    assert.equal(groups.length, list.length);
    assert.equal(groups.filter((g) => g === "aws").length, 8);
    assert.ok(groups.slice(0, 8).every((g) => g === "aws"));
    for (const file of list) {
      const url = base + file.replace(/index\.html$/, "");
      const html = read(file);
      const main = html.match(/<main\b[\s\S]*?<\/main>/)[0];
      assert.ok(index.includes('href="' + url + '"'), file);
      const category = main.match(/data-contact="([123])"[^>]*data-project=/)[1];
      const service = ["cloud-consulting", "student-tutoring", "website-maintenance"][
        Number(category) - 1
      ];
      const path = prefix + "services/" + service + "/";
      assert.ok(main.includes('href="' + base + path + '"'), file);
      assert.ok(read(path + "index.html").includes('href="' + url + '"'), file);
      assert.ok(main.includes("<dl") && main.includes('class="privacy"'), file);
      assert.ok(
        !/<(?:iframe|object|embed|video|audio|source)\b|\bdownload\b|href="https?:|srcset=/i.test(main),
        file,
      );
      const pictures = Array.from(main.matchAll(/<img\b[^>]*src="([^"]+)"[^>]*>/g));
      assert.ok(pictures.length > 0 && main.includes('class="gallery"'), file);
      for (const [tag, path] of pictures) {
        assert.ok(path.startsWith(base + "case-media/"), file);
        assert.ok(Object.hasOwn(reviewed, path.slice((base + "case-media/").length)), file);
        assert.ok(main.includes('href="' + path + '"'), file);
        assert.ok(tag.includes("alt="), file);
      }
      const text = main.replace(/<[^>]+>/g, " ");
      const identifier =
        /@|https?:\/\/|\/Users\/|(?:\d{1,3}\.){3}\d{1,3}|\d{9,}|arn:aws|(?:AKIA|ASIA)[A-Z0-9]{16}|PRIVATE KEY|\b(?:COMP|CS|INFO)\d{4,}\b/i;
      assert.ok(!identifier.test(text), file);
    }
  }
});

test("案例图片只发布已复核的扁平 PNG，禁止额外文件、透明图层、文本和 EXIF", () => {
  const folder = join("dist", "case-media");
  assert.deepEqual(readdirSync(folder).sort(), Object.keys(reviewed).sort());
  for (const [name, digest] of Object.entries(reviewed)) {
    const png = readFileSync(join(folder, name));
    assert.equal(createHash("sha256").update(png).digest("hex"), digest, name);
    assert.equal(png.toString("hex", 0, 8), "89504e470d0a1a0a");
    assert.equal(png[25], 2, name);
    let offset = 8;
    while (offset < png.length) {
      const chunk = png.toString("ascii", offset + 4, offset + 8);
      assert.ok(["IHDR", "pHYs", "IDAT", "IEND"].includes(chunk), name);
      offset += 12 + png.readUInt32BE(offset);
      if (chunk === "IEND") break;
    }
    assert.equal(offset, png.length, name);
  }
});

test("双语链接、结构化数据、分享图与可读索引对应同一份页面", () => {
  const index = read("llms.txt");
  const titles = new Set();
  for (const file of pages) {
    const html = read(file);
    const url = html.match(/rel="canonical" href="([^"]+)"/)[1];
    assert.ok(index.includes("(" + url + ")"), file);
    const { "@graph": graph } = JSON.parse(
      html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1],
    );
    const page = graph.find((node) => node.url === url && node["@id"] === url + "#page");
    assert.ok(page, file);
    assert.ok(!titles.has(page.name), page.name);
    titles.add(page.name);
    assert.equal(page.inLanguage, file.startsWith("en/") ? "en" : "zh-CN");
    assert.match(page.image, /^https:\/\//);
    assert.ok(existsSync(join("dist", new URL(page.image).pathname.slice(base.length))));
    for (const code of ["zh-CN", "en", "x-default"]) {
      const actual = html.match(new RegExp('hreflang="' + code + '" href="([^"]+)"'))[1];
      const expected =
        base + (code === "en" ? "en/" : "") + file.replace(/^en\//, "").replace(/index\.html$/, "");
      assert.equal(new URL(actual).pathname, expected);
    }
    if (file.includes("services/")) assert.equal(page.mainEntity["@type"], "Service");
    if (file.includes("cases/")) {
      assert.equal(page.mainEntity["@type"], "Article");
      assert.equal(page.mainEntity.headline, page.name);
      assert.equal(page.mainEntity.url, url);
      assert.ok(page.mainEntity.image.length);
      for (const link of page.mainEntity.image) {
        assert.equal(new URL(link).origin, new URL(url).origin);
        assert.ok(html.includes('src="' + new URL(link).pathname + '"'), file);
      }
    }
    if (file.includes("learn/")) {
      assert.equal(page.mainEntity["@type"], "LearningResource");
      assert.ok(html.includes('href="' + page.mainEntity.citation + '"'));
    }
    if (file.includes("courses/")) assert.equal(page.mainEntity.itemListElement.length, 4);
    if (page.mainEntity) assert.equal(page.breadcrumb.itemListElement.at(-1).item, url);
  }
});
