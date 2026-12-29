import { home } from "./site";
import { awsProjects } from "./awsProjects";

// Public summaries only. No customer files, identifiers or production URLs.
interface Story {
  kind: string;
  title: string;
  summary: string;
  problem: string;
  approach: string;
  record: string;
  checks: [string, string][];
  finding: string;
  scope: string;
  materials: string[];
}

export interface Project {
  slug: string;
  service: 0 | 1 | 2;
  stack: string;
  zh: Story;
  en: Story;
}

const projects = [
  ...awsProjects,
  {
    slug: "static-cache",
    service: 2,
    stack: "Caddy · Nuxt · Cloudflare",
    zh: {
      kind: "线上修复",
      title: "缺失脚本为何返回首页？",
      summary:
        "调整静态资源的路由和缓存规则。上线后发起 20 次公网请求，6 次缺失文件测试都返回了预期的 404。",
      problem:
        "网站发布后，旧页面有时还会请求上一版脚本。文件已经不存在，服务器却把首页 HTML 当成成功响应发回。只看状态码，监控会把这次请求算作正常。",
      approach:
        "先在隔离环境里验证 Caddy 路由，再备份线上配置并平滑重载。把静态文件请求从页面回退逻辑中分离，让入口文件每次重新校验，只给带版本号且成功返回的构建清单设置长期缓存。",
      record: "上线后的公网 GET 复测",
      checks: [
        ["现有资源", "14 次请求都返回 HTTP 200。"],
        ["故意请求缺失文件", "6 次都返回 HTTP 404 和 no-store，响应内容不再是首页。"],
        ["缓存状态", "6 次缺失请求的 CDN 状态均为 BYPASS。入口 HTML 返回 no-cache。"],
      ],
      finding:
        "这次验收同时核对了状态码、响应类型和缓存头。即使都是 200，浏览器拿到 HTML 和拿到脚本也是两种完全不同的结果。",
      scope: "复测确认了缺失文件的处理方式。测试期间没有复现历史连接超时，仍需单独观察。",
      materials: ["路由与缓存配置", "公网复测记录", "配置备份与回退步骤"],
    },
    en: {
      kind: "Production fix",
      title: "A missing script returned the homepage",
      summary:
        "After a routing and cache fix, all six missing-file checks returned 404 as expected in a set of 20 public requests.",
      problem:
        "An older page could still request scripts from a previous release. When an asset was gone, the server sent back the homepage with a successful status. A status-only monitor would count that request as healthy.",
      approach:
        "I tested the Caddy routes in isolation, backed up the live configuration and reloaded it gracefully. Static requests now bypass the page fallback. The entry page must revalidate, and only successful responses for versioned manifests get the long cache lifetime.",
      record: "Public GET checks after release",
      checks: [
        ["Existing resources", "All 14 requests returned HTTP 200."],
        [
          "Deliberately missing files",
          "All six returned HTTP 404 and no-store. None returned the homepage.",
        ],
        ["Cache behavior", "The CDN reported BYPASS for all six misses. Entry HTML carried no-cache."],
      ],
      finding:
        "Checking the status, response type and cache headers together caught a failure that a status check alone would miss.",
      scope:
        "These checks cover missing assets. An earlier intermittent connection timeout did not recur during testing and remains a separate issue.",
      materials: [
        "Routing and cache configuration",
        "Public request checks",
        "Backup and rollback steps",
      ],
    },
  },
  {
    slug: "eks-lifecycle",
    service: 0,
    stack: "AWS EKS · Terraform · ALB",
    zh: {
      kind: "部署演练",
      title: "EKS 服务上线与资源回收",
      summary:
        "验证 HTTPS 入口后，按依赖顺序回收演示环境。Terraform 移除了 48 项资源，另行核对了负载均衡器。",
      problem:
        "演示环境由 Terraform 创建集群，Kubernetes 控制器则根据 Ingress 创建负载均衡器。两边的资源归属不同，只核对一份清单容易漏掉仍在运行的组件。",
      approach:
        "先配置证书和控制器权限，再部署 Nginx 与 Ingress。等负载均衡器就绪后接入 DNS，验证外部访问。回收时先删除 Ingress，确认负载均衡器消失，再清理 Terraform 管理的资源。",
      record: "部署验证与资源回收记录",
      checks: [
        ["访问入口", "域名解析有返回记录，HTTPS 请求获得 HTTP 200。"],
        ["控制器创建的资源", "清理 Ingress 后，在云端确认对应的 ALB 已不存在。"],
        ["Terraform 管理的资源", "销毁记录为 48 项，完成后状态清单为空。"],
      ],
      finding:
        "状态清单为空只能说明 Terraform 的记录已经清空。再到云端核对集群、负载均衡器和网络资源，才能覆盖由其他控制器创建的对象。",
      scope: "回收数量仅统计这个演示环境中由 Terraform 管理的资源，不代表整个云账号的资源或费用。",
      materials: ["基础设施配置", "部署和访问验证步骤", "资源回收核对表"],
    },
    en: {
      kind: "Deployment exercise",
      title: "Bringing up and retiring an EKS service",
      summary:
        "After an HTTPS check, Terraform removed 48 resources. The load balancer needed its own check.",
      problem:
        "Terraform created the cluster, while a Kubernetes controller created a load balancer from an Ingress. A single inventory could miss resources still running in the cloud.",
      approach:
        "I set up the certificate and controller permissions, deployed Nginx and its Ingress, then connected DNS once the load balancer was ready. On teardown I removed the Ingress and checked that the load balancer was gone before retiring the Terraform resources.",
      record: "Deployment and teardown checks",
      checks: [
        ["Public endpoint", "DNS resolved and the HTTPS request returned HTTP 200."],
        [
          "Controller resources",
          "The cloud inventory confirmed that the ALB was gone after Ingress removal.",
        ],
        [
          "Terraform resources",
          "The destroy operation removed 48 resources. The state list was empty afterward.",
        ],
      ],
      finding:
        "An empty state list only describes Terraform’s inventory. Checking the cluster, load balancer and network in the cloud also covers resources owned by other controllers.",
      scope:
        "The count covers Terraform resources in this demo environment. It says nothing about the rest of the account or its bill.",
      materials: ["Infrastructure configuration", "Deployment and access checks", "Teardown checklist"],
    },
  },
  {
    slug: "docker-network",
    service: 1,
    stack: "AWS EC2 · Docker · iperf3",
    zh: {
      kind: "对照实验",
      title: "Docker 网络吞吐量对比",
      summary:
        "在相同环境里比较 4 种配置，每种重复测试 5 轮。用接收端的原始结果核对平均值，解释差异有多大。",
      problem:
        "一次测速里，容器网络比宿主机慢。这个差异在重复测试中也会出现吗？要回答这个问题，需要先统一测试方向、工具和统计口径。",
      approach:
        "以 EC2 宿主机直连为基线，分别测试 Host、Container 和 Bridge。每组运行 5 次 iperf3，读取接收端的 TCP 吞吐量。先看各轮波动，再比较均值。",
      record: "每组 5 轮的 TCP 接收均值",
      checks: [
        ["宿主机基线", "4.968 Gbps"],
        ["Host", "4.967 Gbps"],
        ["Container", "4.781 Gbps"],
        ["Bridge", "4.776 Gbps"],
      ],
      finding:
        "这次测试里，Host 与基线相差约 0.02%，Bridge 低约 3.9%。选型还要考虑网络隔离和端口管理，不能仅按吞吐量排序。",
      scope: "数据仅描述本次 EC2 实验环境。UDP 测试出现工具报错，未纳入比较。",
      materials: ["实验步骤与测试脚本", "分轮数据和汇总表", "网络模式选型说明"],
    },
    en: {
      kind: "Controlled lab",
      title: "Comparing Docker network throughput",
      summary:
        "Four configurations, five runs each. Receiver data helped distinguish a small difference from a repeatable gap.",
      problem:
        "One speed test showed a container lagging behind the host. Would the difference persist across runs? The test direction, tool and measurement had to stay consistent.",
      approach:
        "I used native EC2 networking as the baseline and compared Host, Container and Bridge. Each configuration ran five iperf3 tests. The comparison uses receiver-side TCP throughput and checks variation before comparing means.",
      record: "Mean TCP receive rate over five runs",
      checks: [
        ["Native baseline", "4.968 Gbps"],
        ["Host", "4.967 Gbps"],
        ["Container", "4.781 Gbps"],
        ["Bridge", "4.776 Gbps"],
      ],
      finding:
        "Host was within about 0.02% of the baseline. Bridge was about 3.9% lower. Network isolation and port management also matter when choosing a mode.",
      scope:
        "The measurements apply to this EC2 setup. Tool errors made the UDP results unsuitable for comparison.",
      materials: ["Lab instructions and scripts", "Per-run data and summary", "Network selection guide"],
    },
  },
  {
    slug: "checkout-stock",
    service: 2,
    stack: "Next.js · Cloudflare D1",
    zh: {
      kind: "独立站交付",
      title: "商品售罄后还能下单吗？",
      summary:
        "把订单查询接到数据库，分别验证有库存、售罄和查无订单三种情况。线上缺货请求返回 409，没有生成空订单。",
      problem:
        "数字商品需要在结账时分配库存。如果只看前端的商品展示，无法判断用户提交订单的那一刻还有没有可交付的内容。",
      approach:
        "用 D1 保存库存和订单，结账时由服务端检查可用库存，记录已分配的条目。查询页改为读取数据库中的订单状态。先在本地用测试库存跑通成功路径，再在线上核对两种异常情况。",
      record: "订单和库存测试记录",
      checks: [
        ["本地 · 有库存", "测试订单进入完成状态，库存分配记录随之更新。"],
        ["线上 · 无库存", "服务端返回 HTTP 409，未创建缺少交付内容的订单。"],
        ["线上 · 查无订单", "服务端返回 HTTP 404，页面可明确提示订单不存在。"],
      ],
      finding:
        "把“查不到订单”和“当前无法购买”分开，前端就能分别提示用户核对订单信息或等待补货。验收还要查看数据库有没有留下无效订单。",
      scope: "这次测试覆盖库存分配和订单回查。支付网关未接入，未处理真实付款。",
      materials: ["数据库迁移脚本", "库存校验与订单查询功能", "本地和线上测试记录"],
    },
    en: {
      kind: "Storefront delivery",
      title: "What happens when stock runs out?",
      summary:
        "Order lookup now reads from the database. An out-of-stock checkout returned 409 on the live site and left no empty order.",
      problem:
        "A digital storefront has to reserve stock at checkout. A product listing alone cannot tell whether an item is still available when a buyer submits an order.",
      approach:
        "I moved order and inventory records into D1, checked availability on the server and recorded which items were assigned. After testing a successful order with local fixtures, I checked two failure paths on the live site.",
      record: "Order and inventory test log",
      checks: [
        ["Local · in stock", "A test order completed and its allocation record was updated."],
        ["Live · out of stock", "HTTP 409. No order was created without an item to deliver."],
        ["Live · unknown order", "HTTP 404 with a clear order lookup error."],
      ],
      finding:
        "The two responses let the site direct buyers to check their order details or wait for stock. The database check also confirmed that the rejected checkout left no empty order.",
      scope:
        "This covered inventory allocation and order lookup. No payment gateway was connected and no live payments were processed.",
      materials: [
        "Database migrations",
        "Inventory checks and order lookup",
        "Local and live test notes",
      ],
    },
  },
  {
    slug: "observability-lab",
    service: 0,
    stack: "Kubernetes · OpenTelemetry",
    zh: {
      kind: "教学演示",
      title: "从 503 追到出错的请求",
      summary:
        "在 Kubernetes 教学环境里设计可重复触发的异常请求，让学员练习从错误指标找到对应日志，再定位到具体调用。",
      problem:
        "看到错误数上升时，团队往往还要回答两个问题。失败的是哪一次请求？它经过了哪些处理步骤？只讲三个工具的界面，很难把它们对应起来。",
      approach:
        "为 Python 示例应用准备正常请求和固定返回 503 的演示入口。应用记录请求计数和耗时，把追踪标识写入结构化日志，并通过 OpenTelemetry 发送调用链。三类数据各有对应的查询步骤。",
      record: "讲义中的三步排查练习",
      checks: [
        ["指标", "对照正常请求和演示请求，查看 503 计数的变化。"],
        ["日志", "在错误日志中找到同次请求的 trace_id 和 span_id。"],
        ["链路", "用 trace_id 检索调用链，检查标记为错误的处理步骤。"],
      ],
      finding:
        "计数说明问题出现了多少次，日志给出具体请求的线索，追踪标识再把它带回调用链。学员可以重复触发同一场景，逐步核对三处数据。",
      scope: "503 由教学程序主动产生。这里展示的是演示设计与练习方法，未使用客户生产日志。",
      materials: ["Python 示例应用", "Kubernetes 部署清单", "指标、日志和链路查询讲义"],
    },
    en: {
      kind: "Training demo",
      title: "Following one 503 across three signals",
      summary:
        "A repeatable error in a Kubernetes demo gives learners a path from an error counter to a log entry and a trace.",
      problem:
        "A rise in errors leaves two questions. Which request failed? What happened inside it? Demonstrating three separate dashboards makes the connection hard to see.",
      approach:
        "I prepared a Python app with a healthy path and a demo path that returns 503. The app measures requests and latency, writes trace identifiers to structured logs and exports spans through OpenTelemetry. The lab gives learners a query for each signal.",
      record: "Three steps from the training guide",
      checks: [
        ["Metrics", "Compare healthy and synthetic requests and watch the 503 counter."],
        ["Logs", "Find the trace_id and span_id in the error log for that request."],
        ["Traces", "Look up the trace_id and inspect the span marked as an error."],
      ],
      finding:
        "The counter shows frequency, the log identifies a request, and the trace reveals the failing step. Learners can reproduce the same scenario and check the evidence at each stage.",
      scope:
        "The application deliberately produces the 503 for training. No customer production logs are shown.",
      materials: ["Python demo app", "Kubernetes manifests", "Signal-by-signal query guide"],
    },
  },
  {
    slug: "azure-stream",
    service: 1,
    stack: "Azure · Stream Analytics",
    zh: {
      kind: "云实验",
      title: "验证 Azure 流式筛选结果",
      summary:
        "把模拟设备读数从 IoT Hub 写入存储，逐条复核输出样本。30 条记录均满足温度字段大于 25 的条件。",
      problem:
        "流分析作业显示“运行中”，并不能说明输出数据已经符合筛选要求。实验需要把输入、查询和存储里的最终结果对应起来。",
      approach:
        "通过模拟设备向 IoT Hub 发送读数，在 Stream Analytics 里按温度字段筛选，再写入 Blob 存储。检查输出时按记录读取字段，先排除重复的导出文件，再逐条比较阈值。",
      record: "去重后的单份输出样本",
      checks: [
        ["筛选条件", "温度字段严格大于 25，等于 25 的记录不应通过。"],
        ["输出样本", "共检查 30 条记录，30 条均高于阈值。"],
        ["不符合条件的输出", "这份样本中有 0 条读数小于或等于 25。"],
      ],
      finding:
        "检查输出可以发现不该通过的读数。要进一步确认有没有漏掉符合条件的事件，还需要拿同一时段的输入逐条核对。",
      scope:
        "截图和统计来自同一实验的不同批次。30 条统计值来自一份模拟设备输出样本，不用于推算持续吞吐量或事件完整率。",
      materials: ["云资源部署步骤", "流式查询与筛选条件", "输出样本和核验方法"],
    },
    en: {
      kind: "Cloud lab",
      title: "Checking an Azure stream filter",
      summary:
        "A simulated device sent readings through IoT Hub into storage. All 30 sampled outputs met the temperature rule.",
      problem:
        "A running job does not prove that its output meets the filter condition. This lab connects the incoming readings and query to the actual records written to storage.",
      approach:
        "A simulated device sent readings to IoT Hub. Stream Analytics filtered the temperature field and wrote the results to Blob Storage. I excluded a duplicate export and checked each reading in the remaining file.",
      record: "One distinct output sample",
      checks: [
        ["Filter", "The temperature field must be strictly above 25. A value of 25 should be excluded."],
        ["Output sample", "All 30 readings in the sample exceeded the threshold."],
        ["Unexpected rows", "Zero readings were at or below 25."],
      ],
      finding:
        "Inspecting the output can catch records that slipped through the filter. Detecting missing events would also require the corresponding input for the same time window.",
      scope:
        "The screenshot and the counts come from separate batches in the same lab. The 30 sampled readings cannot establish sustained throughput or completeness.",
      materials: ["Cloud setup steps", "Stream query and filter rule", "Sample output and checks"],
    },
  },
] as const satisfies readonly Project[];

export type CaseSlug = (typeof projects)[number]["slug"];
const awsOrder: readonly CaseSlug[] = [
  "ec2-learning-app",
  "eks-lifecycle",
  "aws-delivery-pipeline",
  "ec2-apache",
  "emr-spark",
  "eks-gitops",
  "aws-data-api",
  "docker-network",
];
export const caseLink = (en: boolean, slug: CaseSlug) => home(en) + "cases/" + slug + "/";
export function cases(en: boolean) {
  return projects
    .map(({ slug, service, stack, zh, en: english }) => ({
      slug,
      service,
      stack,
      group: awsOrder.includes(slug) ? "aws" : slug === "azure-stream" ? "azure" : "ops",
      rank: awsOrder.includes(slug) ? awsOrder.indexOf(slug) : awsOrder.length,
      ...(en ? english : zh),
    }))
    .sort((a, b) => a.rank - b.rank);
}
export type CaseStudy = ReturnType<typeof cases>[number];
