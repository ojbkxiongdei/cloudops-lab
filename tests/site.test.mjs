import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const base = (process.env.BASE_PATH || "/cloudops-lab/").replace(/\/?$/, "/");
const pages = readdirSync("dist", { recursive: true }).filter((file) => file.endsWith(".html"));
const read = (file) => readFileSync(join("dist", file), "utf8");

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

test("每个页面都包含可用的咨询邮箱，页面内部链接、锚点和资源在产物中存在", () => {
  assert.equal(pages.length, 28);
  for (const file of pages) {
    const html = read(file);
    assert.ok(html.includes("mailto:1669186321@qq.com"));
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
