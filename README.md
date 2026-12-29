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
- [项目案例](https://ojbkxiongdei.github.io/cloudops-lab/#cases) 的中英文摘要在 `src/data/cases.ts`，图表由 `src/components/CaseEvidence.astro` 绘制。只维护已脱敏的文字和汇总数据，区分线上验证、部署演练和教学实验。原始文件、客户标识、资源地址、截图和凭证均不入库。
- 服务和常见问题在 `src/data/site.ts`，服务详情在 `src/data/services.ts`。咨询框用 HTTPS 提交，不调用本地邮件客户端。默认由 [FormSubmit](https://formsubmit.co/help) 转发，首次使用或切换收件人、域名时需要收件人点击验证邮件里的 Activate Form。该服务保留提交记录 30 天。测试使用模拟响应，不会发送真实邮件。
- 也可以在构建环境中设置公开的 `PUBLIC_INQUIRY_URL` 指向专用 HTTPS 接口。接口应允许站点来源跨域提交 JSON，受理后返回 `{"accepted":true,"requestId":"原提交编号"}`。切勿将邮件凭证放进构建变量或前端代码。
- 页面数据自动生成 [站点地图](https://ojbkxiongdei.github.io/cloudops-lab/sitemap.xml)、[文本目录](https://ojbkxiongdei.github.io/cloudops-lab/llms.txt)、中英互链、分享卡片和 JSON-LD。路由与结构化数据在 `src/data/search.ts`。GitHub Pages 项目使用共享域名的子目录，站内通过页面元数据声明索引策略。
- 学习进度按课程与课时保存在浏览器本地，中英文共用。同浏览器清除网站数据会清除进度。
- 主视觉和服务插画的生成记录见 [插画说明](docs/illustrations.md)。平台图标来自 [SVG Logos](https://github.com/gilbarbara/logos)，商标归原权利人所有。字体和界面图标分别使用 Manrope 和 Lucide。
- 推送到 `main` 后由 [GitHub Actions](.github/workflows/pages.yml) 检查、构建、测试并发布 `dist`。Pages 的发布源为 GitHub Actions。迁移时可通过 `SITE_URL` 和 `BASE_PATH` 设置站点域名与子路径。
