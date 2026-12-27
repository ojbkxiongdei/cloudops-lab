import { home, services } from "./site";

export const serviceSlugs = ["cloud-consulting", "student-tutoring", "website-maintenance"];
export const serviceLink = (en: boolean, index: number) =>
  home(en) + "services/" + serviceSlugs[index] + "/";

const zh = [
  {
    title: "企业云架构咨询与 SRE 内训",
    audience: "使用 AWS、Google Cloud 或 Azure 的工程团队",
    intro:
      "从一条重要业务链路开始，把故障风险、云成本和发布流程放在一起评估。可以选择一次架构评审，也可以结合团队现有系统做 SRE 内训。",
    question: "每次上线后错误率都会升高，先查什么？",
    answer:
      "先按版本比较相同接口的请求量、失败率和响应时间。全站平均值可能掩盖新版本的问题。确认影响范围后，再决定是否暂停放量，并检查旧版本能否兼容当前数据。",
    steps: [
      ["确定评审范围", "选一条关键链路，例如下单或登录。约定要改善的指标、统计窗口和不能中断的业务。"],
      [
        "梳理风险与成本",
        "沿请求路径检查入口、计算、存储和依赖。结合故障记录与资源账单，区分容量问题、发布问题和长期闲置。",
      ],
      [
        "制定验收计划",
        "按影响和改造难度安排顺序。每条建议对应验证方法、回滚条件和负责人。需要内训时，围绕这条链路安排练习。",
      ],
    ],
    deliverables: ["架构风险与优化建议清单", "关键指标及验收口径", "发布检查与回滚步骤"],
    prepare: "说明所用云平台、目前最影响业务的问题、预期完成时间。初次咨询用文字和脱敏数据即可。",
    example: ["sre", 3] as const,
    more: ["gcp", 2] as const,
  },
  {
    title: "留学生云计算作业辅导与实验答疑",
    audience: "修读云计算、DevOps 或 SRE 课程的海外学生",
    intro:
      "根据课程要求和你已经完成的部分，一对一梳理 AWS、GCP 或 Azure 实验。重点是复现问题、读懂报错，让你能自己说明解决过程。",
    question: "云计算作业卡住了，怎样准备一次有效的答疑？",
    answer:
      "先整理实验目标、预期结果和实际结果，再附上自己试过的方法和第一处报错。若课程禁止分享题目或代码，可以只描述概念，改用独立示例练习。",
    steps: [
      ["读懂要求", "对照评分标准确认要展示的技能，区分环境搭建、代码逻辑和验证结果。"],
      [
        "定位第一个异常",
        "一起复盘操作顺序，从第一处不符合预期的现象开始，每次只改变一个条件，再观察输出。",
      ],
      [
        "独立复现",
        "由你重新操作并解释原因，再用相似的小练习检查是否掌握。遵守课程规则，作业由你完成和提交，不提供代写、代考。",
      ],
    ],
    deliverables: ["实验排查思路", "个人代码与配置反馈", "独立复现检查清单"],
    prepare:
      "请写明课程主题、已尝试的步骤、所在时区和截止时间。不要提交学生账号、学号或受限的考试内容。",
    example: ["aws", 3] as const,
    more: ["azure", 1] as const,
  },
  {
    title: "出海独立站运维与海外访问加速",
    audience: "面向海外用户的品牌站、电商独立站和内容站",
    intro:
      "处理海外访问慢、图片加载失败、站点掉线和上线后异常。可按单次故障排查或长期运维合作，维护范围和响应时段在开始前确认。",
    question: "国内打开正常，海外用户反馈很慢，怎么排查？",
    answer:
      "先在受影响地区比较首页、商品图和结算接口的耗时。静态文件慢时检查缓存命中与回源时间。动态接口慢时对照应用日志和依赖延迟。最后用相同地区、页面和设备复测。",
    steps: [
      [
        "建立访问基线",
        "按地区记录域名解析、连接、首字节和页面主要内容的加载时间，保留出现异常的时间段。",
      ],
      [
        "分层处理",
        "排查 DNS、证书、CDN 缓存和源站响应。把公开静态资源与登录、购物车、支付等个性化请求分开检查。",
      ],
      [
        "复测与维护",
        "按相同条件做前后对比。需要长期维护时，再约定关键页面监控、告警联系人、备份与恢复演练的频率。",
      ],
    ],
    deliverables: ["受影响页面与原因分析", "优化前后的同条件对比", "后续监控和维护建议"],
    prepare:
      "请注明网站平台、主要访问地区、出问题的页面和发生时间。只提供公开网址，请去掉查询参数中的身份信息。",
    example: ["aws", 1] as const,
    more: ["sre", 1] as const,
  },
];
const english = [
  {
    title: "Cloud architecture reviews and SRE workshops",
    audience: "Engineering teams using AWS, Google Cloud or Microsoft Azure",
    intro:
      "Start with a critical user journey and assess reliability, spend and release practices together. Choose a focused review or a workshop built around your own architecture.",
    question: "Why does the error rate spike after every release?",
    answer:
      "Compare request counts, failure rates and latency by version for the same endpoint. An aggregate can hide a regression. Once you know the impact, decide whether to pause the rollout and check the previous version against the current data.",
    steps: [
      [
        "Define the scope",
        "Pick one journey, such as checkout or sign-in. Agree on a metric, a measurement window and business constraints.",
      ],
      [
        "Identify risks and costs",
        "Follow requests from the edge through compute, storage and dependencies. Compare incident history and spending to distinguish capacity issues, release failures and idle resources.",
      ],
      [
        "Plan acceptance checks",
        "Prioritize work by risk and effort. Define verification steps, rollback criteria and owners. A team workshop can use the same journey as a practical exercise.",
      ],
    ],
    deliverables: [
      "Prioritized risk and cost review",
      "Metrics and acceptance criteria",
      "Release and rollback checklist",
    ],
    prepare:
      "Share your cloud platform, the main business impact and the timeline. A description and redacted metrics are enough to start.",
    example: ["sre", 3] as const,
    more: ["gcp", 2] as const,
  },
  {
    title: "Cloud coursework and lab tutoring for international students",
    audience: "Students taking cloud computing, DevOps or SRE courses abroad",
    intro:
      "Bring your own attempt at an AWS, GCP or Azure lab. Together we’ll reproduce the issue, interpret the error and work through the concepts so you can explain the solution.",
    question: "What should I prepare before a tutoring session?",
    answer:
      "Describe the lab objective, expected result and actual result. Include the first error and what you tried. If course rules restrict sharing, describe the concept and use an independent example.",
    steps: [
      [
        "Read the requirements",
        "Use your rubric to identify the skills being assessed. Separate setup, implementation and evidence of results.",
      ],
      [
        "Isolate the first issue",
        "Review the steps in order. Change one condition at a time and observe the outcome.",
      ],
      [
        "Reproduce it yourself",
        "Repeat the steps and explain the cause, then try a related exercise. You complete and submit your own work under your course rules. Exam taking and ghostwriting are excluded.",
      ],
    ],
    deliverables: [
      "A debugging approach for your lab",
      "Feedback on your code and settings",
      "A checklist for independent practice",
    ],
    prepare:
      "Include the topic, steps you’ve tried, time zone and deadline. Leave out student IDs, account details and restricted exam content.",
    example: ["aws", 3] as const,
    more: ["azure", 1] as const,
  },
  {
    title: "International website maintenance and performance tuning",
    audience: "Teams running storefronts, brand sites and content sites across regions",
    intro:
      "Get help with slow pages, broken images, outages and deployment issues. Choose a single investigation or ongoing maintenance with an agreed scope and support hours.",
    question: "Why is my website fast locally but slow abroad?",
    answer:
      "Compare homepage, image and checkout timings from an affected region. For slow files, inspect CDN hits and origin time. For a slow API, compare application logs with dependency latency. Repeat the test from the same region and device.",
    steps: [
      [
        "Establish a baseline",
        "Record DNS, connection, first byte and main content timings by region. Note the time window when customers reported problems.",
      ],
      [
        "Narrow down the cause",
        "Check DNS, certificates, CDN caching and origin response times. Treat public files separately from personalized sign-in, cart and payment requests.",
      ],
      [
        "Retest and monitor",
        "Compare the same pages under similar conditions. For ongoing work, agree on key checks, alert contacts, backup frequency and recovery drills.",
      ],
    ],
    deliverables: [
      "Affected pages and root cause analysis",
      "Before and after measurements",
      "Monitoring and maintenance plan",
    ],
    prepare:
      "Mention your platform, affected regions, pages and incident times. Share public URLs only and remove personal information from query strings.",
    example: ["aws", 1] as const,
    more: ["sre", 1] as const,
  },
];
export const details = (en: boolean) =>
  (en ? english : zh).map((entry, index) => ({
    ...entry,
    ...services(en)[index],
    slug: serviceSlugs[index],
    index,
  }));
