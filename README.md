# CloudOps Lab

[中文站](https://ojbkxiongdei.github.io/cloudops-lab/) · [English](https://ojbkxiongdei.github.io/cloudops-lab/en/)

SRE、AWS、Google Cloud 和 Microsoft Azure 的中英文入门课程。每条路线有三节课、一个浏览器模拟实验和三道随堂练习。访客无需云账号，实验不会调用云平台。

## 本地开发

使用 Node.js 24 和 npm。

```sh
rtk npm ci
rtk npm run dev
```

默认路径为 `/cloudops-lab/`，以开发服务器输出的端口为准。提交前依次运行以下检查。

```sh
rtk npm run check
rtk npm run build
rtk npm test
rtk npm run preview
```

## 维护

- 中文课程和阅读链接在 `src/data/courses.ts`，英文课程在 `src/data/english.ts`。课后题答案按 0 开始编号。互动实验在 `src/components/Lab.astro`。
- 服务和常见问题在 `src/data/site.ts`。咨询框通过 `mailto` 打开访客的邮件应用，邮件需自行发送。网站不设表单后端。
- 学习进度按课程与课时保存在浏览器本地，中英文共用。同浏览器清除网站数据会清除进度。
- 主视觉和服务插画的生成记录见 [插画说明](docs/illustrations.md)。平台图标来自 [SVG Logos](https://github.com/gilbarbara/logos)，商标归原权利人所有。字体和界面图标分别使用 Manrope 和 Lucide。
- 推送到 `main` 后由 [GitHub Actions](.github/workflows/pages.yml) 检查、构建、测试并发布 `dist`。Pages 的发布源为 GitHub Actions。迁移时可通过 `SITE_URL` 和 `BASE_PATH` 设置站点域名与子路径。
