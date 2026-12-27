export type Lesson = {
  title: string;
  intro: string;
  steps: string[];
  example: string;
  question: string;
  options: string[];
  answer: number;
  why: string;
};

const docs = {
  sre: "https://sre.google/workbook/implementing-slos/",
  aws: "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html",
  gcp: "https://docs.cloud.google.com/run/docs/rollouts-rollbacks-traffic-migration",
  azure: "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots",
};

export type Course = {
  id: keyof typeof docs;
  name: string;
  description: string;
  lessons: Lesson[];
};

export function reference(course: Course, i: number) {
  if (course.id === "sre" && i === 2) return "https://sre.google/workbook/alerting-on-slos/";
  if (course.id === "aws" && i === 0)
    return "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DefaultRootObject.html";
  if (course.id === "aws" && i === 2)
    return "https://docs.aws.amazon.com/AmazonS3/latest/API/API_GetObject.html";
  return docs[course.id];
}

const zh: Course[] = [
  {
    id: "sre",
    name: "SRE 可靠性工程",
    description: "用监控数据定义可靠性目标，计算错误预算，判断何时该暂停发布。",
    lessons: [
      {
        title: "从用户体验定义 SLI",
        intro:
          "服务器都在运行，用户却下不了单。要描述用户看到的结果，可以为结算接口定义一个服务水平指标（SLI），用成功请求占有效请求的比例衡量可靠性。",
        steps: [
          "先划定范围。只统计过去 7 天通过参数校验的结算请求，排除探活流量。每次请求只记一次。",
          "明确成功条件。这次只把创建了订单且在 2 秒内返回的请求算作成功。超时和服务端报错都计入分母。",
          "从入口日志统计总数和成功数。若有 10,000 次有效请求，其中 15 次超时、5 次报错且彼此不重叠，成功数就是 9,980。",
        ],
        example: "SLI = 9,980 ÷ 10,000 × 100% = 99.8%",
        question: "还收到 100 次成功的探活请求，按本节口径，SLI 会变成多少？",
        options: ["100%", "99.8%", "99.802%"],
        answer: 1,
        why: "探活不经过真实的下单流程，分子与分母都应排除这 100 次请求。",
      },
      {
        title: "算清 SLO 与错误预算",
        intro:
          "服务水平目标（SLO）需要同时给出指标、门槛和统计窗口。假设订单团队约定，28 天内至少 99.9% 的有效结算请求应成功。",
        steps: [
          "用 100% 减去目标，得到允许失败的比例 0.1%。这就是按请求数计算的错误预算比例。",
          "在同一个窗口里数出 200,000 次有效请求。乘以 0.1%，最多允许 200 次失败。",
          "如果已经失败 150 次，预算还剩 50 次。新增请求会改变分母，滚动窗口下还要剔除移出窗口的旧数据。",
        ],
        example: "200,000 × (1 − 0.999) ≈ 200\n(200 − 150) ÷ 200 = 25%",
        question: "若窗口内共 500,000 次有效请求，目标仍是 99.9%，最多允许多少次失败？",
        options: ["50 次", "5,000 次", "500 次"],
        answer: 2,
        why: "500,000 × 0.001 = 500。请求失败比例与停机时长是不同的统计口径。",
      },
      {
        title: "用预算消耗速度判断告警",
        intro:
          "一次发布后，结算接口最近 10 分钟的失败率升到 1%。对 99.9% 的成功率目标来说，这个速度会多快耗尽预算？",
        steps: [
          "用实际失败率除以目标允许的失败率。1% ÷ 0.1% = 10，代表当前消耗速度为均匀消耗的 10 倍。",
          "检查样本量和更长的时间窗口。一次失败占一百次请求和一千次失败占十万次请求，比例相同，判断依据却不同。",
          "假设流量均匀、预算完整且消耗速度不变，28 天预算约 2.8 天就会用完。若异常持续且集中在新版本，先暂停扩大流量，再按预案验证回滚。",
        ],
        example: "burn rate = 0.01 ÷ 0.001 = 10\n28 d ÷ 10 = 2.8 d",
        question: "同一目标下，若实际失败率降到 0.2%，预算消耗速度是多少？",
        options: ["2 倍", "0.2 倍", "20 倍"],
        answer: 0,
        why: "0.2% ÷ 0.1% = 2。故障已经缓解，但预算消耗仍高于可持续水平。",
      },
    ],
  },
  {
    id: "aws",
    name: "AWS 云架构",
    description: "用 S3 和 CloudFront 搭建静态站点，设置私有源站，排查访问异常。",
    lessons: [
      {
        title: "画出静态网站的请求路径",
        intro:
          "给海外访客展示一个产品页。把页面和图片保存在 Amazon S3，用 CloudFront 提供统一的访问域名和边缘缓存。",
        steps: [
          "画出对象清单。例如首页是 index.html，封面是 images/cover.webp。S3 对象键包含路径，大小写也要一致。",
          "将 CloudFront 的源站指向普通 S3 存储桶端点，配置默认根对象 index.html。下一节会设置私有访问。",
          "访客请求根路径时，检查边缘节点是否有可用的缓存。未命中时节点向源站请求文件，再按缓存策略返回给访客。",
        ],
        example: "GET /  →  CloudFront  →  index.html\nGET /images/cover.webp  →  images/cover.webp",
        question: "首页能访问，只有封面报错。第一步应该核对什么？",
        options: ["更换整个云区域", "核对图片请求路径、大小写和上传的对象键", "清空全部对象"],
        answer: 1,
        why: "首页成功说明主访问路径可用。先对照出错对象的精确路径，再检查该对象的读取权限。",
      },
      {
        title: "让 CloudFront 读取私有源站",
        intro:
          "站点面向公众，但你希望访客只能从 CDN 访问。可以使用源站访问控制（OAC），让 CloudFront 对回源请求签名。",
        steps: [
          "确认使用普通 S3 存储桶源站。S3 网站端点属于自定义源站，不支持 OAC。保持存储桶的阻止公开访问设置。",
          "为该源站关联 OAC，选择始终签名。存储桶策略仅允许 CloudFront 服务主体对所需对象执行 s3:GetObject，用 AWS:SourceArn 限制到指定分配。",
          "等待分配配置生效，使用一个未缓存的测试对象验证。通过分配域名应能读取，匿名直连 S3 时应被拒绝。",
        ],
        example: "CloudFront → /test-v2.txt  200 OK\nS3 (anonymous) → /test-v2.txt  403 Forbidden",
        question: "源站配置成了 S3 网站端点，如何改成支持 OAC 的结构？",
        options: [
          "打开存储桶公开读取",
          "只延长缓存时间",
          "切到普通存储桶源站，配置签名和受限的读取策略",
        ],
        answer: 2,
        why: "OAC 需要普通 S3 源站。切换后还要核对根对象和目录路径行为。",
      },
      {
        title: "定位发布后的 403 错误",
        intro:
          "更新首页后，/old.css 仍可读取，/new.css 却返回 403。先分清缓存命中与真实回源，再排查对象和权限。",
        steps: [
          "记录出错路径、状态码和响应头。旧文件可能来自缓存，它的成功不足以证明当前源站策略正确。",
          "对照构建产物与存储桶里的对象键。私有源站在没有列举权限时，请求不存在的对象也可能看到 403。",
          "对象存在时检查源站路径、OAC 关联及策略中的分配 ARN。修复后等待错误缓存过期，或仅对相关路径执行失效，再复测。",
        ],
        example:
          "GET /old.css  →  200  Hit from cloudfront\nGET /new.css  →  403  Error from cloudfront",
        question: "只凭一条 403 响应就能判定什么？",
        options: ["这次请求未获准，仍要排查路径和授权", "对象一定存在", "必须关闭阻止公开访问"],
        answer: 0,
        why: "状态码不足以区分路径错误和权限问题。保留私有源站，分别验证。",
      },
    ],
  },
  {
    id: "gcp",
    name: "Google Cloud",
    description: "在 Cloud Run 上管理容器版本，设计灰度发布和流量回滚方案。",
    lessons: [
      {
        title: "区分 Cloud Run 服务与修订版本",
        intro:
          "一个商品 API 可以有稳定的服务地址，也可以在背后运行多个版本。Cloud Run 用修订版本（revision）记录一次部署的容器和运行配置。",
        steps: [
          "把服务想成接待请求的入口，修订版本则是某一份固定的运行配置。更新镜像会产生新修订版本。",
          "记下当前接收流量的稳定版本 r1。部署候选版本 r2 时，选择不把现有流量立即切向它。",
          "为 r2 设置测试标签，使用有权限的测试身份访问标签地址，核对返回版本和关键业务结果。",
        ],
        example: "catalog → r1  100%\n        → r2    0%  [candidate]",
        question: "部署 r2 后，它的常规流量比例为 0%。普通服务地址的请求会去哪里？",
        options: ["全部去 r2", "仍去 r1", "平均分配"],
        answer: 1,
        why: "修订版本存在不代表已经接收常规流量。带标签的测试地址可以单独访问候选版本。",
      },
      {
        title: "设计一次 5% 灰度发布",
        intro:
          "候选版本通过了基本检查，现在要让一小部分真实请求访问它。在扩大流量前，先约定观察哪些指标以及何时停止。",
        steps: [
          "让 r1 和 r2 的目标流量比例分别为 95% 和 5%。等流量配置生效，分别按修订版本观察请求数。",
          "如果有 20,000 次请求，r2 预计收到约 1,000 次。比例是分流目标，实际数量会有波动。",
          "分别比较两个版本的失败率和尾部延迟。若新版本有 20 次失败、共处理 1,000 次，其失败率为 2%，全站平均值可能掩盖问题。",
        ],
        example: "r1   19 / 19,000 = 0.1%\nr2   20 /  1,000 = 2.0%",
        question: "r2 的失败率达到 r1 的 20 倍，下一步应当怎么做？",
        options: ["暂停扩大流量，检查 r2 的报错", "立刻把 r2 调到 100%", "只看全站总请求量"],
        answer: 0,
        why: "按版本拆分后差异明显。先限制影响范围，再对照新旧版本的错误日志和依赖。",
      },
      {
        title: "把流量切回稳定版本",
        intro:
          "假设候选版本持续报错，旧版本依然可用。可以通过重新分配流量恢复服务，同时保留候选版本用于分析。",
        steps: [
          "确认 r1 能兼容当前的数据结构和外部依赖。流量切换不会撤销数据库变更或已经写入的数据。",
          "将常规流量目标设为 r1 接收 100%，r2 接收 0%。等配置传播后，检查新进入的常规请求实际落在哪个版本。",
          "对比切换前后的错误率和延迟，记录时间线。已有请求可能仍在完成，标签地址也可能继续收到测试流量。",
        ],
        example: "r1   95% → 100%\nr2    5% →   0%",
        question: "切回 r1 后，哪一项还需单独处理？",
        options: ["r1 的名字", "历史指标的单位", "r2 已经写入的不兼容数据"],
        answer: 2,
        why: "路由决定新请求发往哪里。已经产生的外部副作用需要独立的修复或数据恢复方案。",
      },
    ],
  },
  {
    id: "azure",
    name: "Microsoft Azure",
    description: "通过 App Service 部署槽验证新版本，练习环境配置、交换与回滚。",
    lessons: [
      {
        title: "给应用增加预发布槽",
        intro:
          "希望在真实运行环境中验证新版，又不打扰当前用户。Azure App Service 的部署槽可以为同一个应用提供独立的运行入口。",
        steps: [
          "先确认 App Service 计划支持额外部署槽，例如 Standard 或更高的适用层级。画出 production 和 staging 两个入口。",
          "生产槽继续运行 v1，将 v2 发布到 staging。核对发布目标，使用预发布地址查看应用返回的版本标识。",
          "在 staging 上执行最小验证。检查首页、健康端点和一次只读查询，并核对实际返回值，避免只检查 HTTP 状态码。",
        ],
        example: "production  →  v1  /health  200\nstaging     →  v2  /health  200",
        question: "部署到 staging 后，生产地址仍显示 v1，表示什么？",
        options: ["部署必然失败", "还没有交换，生产槽仍在运行原版本", "必须先删除生产槽"],
        answer: 1,
        why: "每个槽有独立的入口。发布到 staging 后可以先测试，再决定是否切换。",
      },
      {
        title: "区分随版本移动和随槽保留的配置",
        intro:
          "预发布环境使用测试数据，生产环境使用正式数据。交换部署槽之前，先确定哪些设置应该跟随环境。",
        steps: [
          "列出两个环境的应用设置和连接字符串。对照设置的用途，不在清单里复制任何密钥值。",
          "把需要跟随环境保留的连接字符串标记为部署槽设置，在两个槽分别配置相应的值。逐项核对其他设置的交换行为。",
          "考虑预热过程。交换时源槽应用可能在切流前用到目标槽的设置，启动逻辑要能安全重复执行，避免自动写入业务数据。",
        ],
        example: "production  →  DB_PROD  [slot setting]\nstaging     →  DB_TEST  [slot setting]",
        question: "哪项设置通常应跟随环境保留？",
        options: ["页面的版本标识", "本次构建的编号", "环境专属的数据库连接字符串"],
        answer: 2,
        why: "环境资源和代码版本的生命周期不同。将连接信息绑定到对应槽，并验证启动时的访问行为。",
      },
      {
        title: "演练交换与回滚",
        intro:
          "预发布测试完成，接下来将 staging 的 v2 提升到生产。准备一份操作清单，确保出现异常时知道如何恢复。",
        steps: [
          "记录两个槽当前的版本、健康检查结果和错误率基线。确认旧版本可以读取新数据，暂停覆盖预发布槽。",
          "以 staging 为源槽、production 为目标槽执行交换。完成后从生产域名验证版本、关键请求和错误率。",
          "如果 v2 持续出错且旧版本兼容，检查 staging 仍保留 v1，再交换两个槽以恢复。再次验证生产入口，单独处理数据层变更。",
        ],
        example:
          "              production   staging\nbefore swap       v1         v2\nafter swap        v2         v1\nswap back         v1         v2",
        question: "交换成功后为什么不应马上用 v3 覆盖 staging？",
        options: ["避免丢失可立即交换回去的 v1", "staging 只能部署一次", "生产地址会变成测试地址"],
        answer: 0,
        why: "交换后旧生产版本位于 staging。观察期结束前保留它，可以在满足兼容条件时快速恢复。",
      },
    ],
  },
];

import { english } from "./english";
export const courses = (en: boolean) => (en ? english : zh);
