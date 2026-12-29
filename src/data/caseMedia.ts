import type { CaseSlug } from "./cases";
import { root } from "./site";

// Only reviewed, flattened public images belong here. Keep the source type visible.
const kinds = {
  recording: ["演示录像截帧", "Demo video frame"],
  console: ["控制台截图", "Console screenshot"],
  report: ["交付文档节选", "Project notes"],
  diagram: ["讲义原图", "Workshop illustration"],
  graph: ["实验原图", "Original chart"],
  log: ["运行日志节选", "Run log excerpt"],
} as const;

type Capture = [string, number, number, keyof typeof kinds, string, string];

const media: Record<CaseSlug, Capture[]> = {
  "ec2-learning-app": [
    [
      "app-home",
      1182,
      639,
      "recording",
      "EC2 上运行的学习应用，首页显示练习进度和下一步建议。",
      "The app on EC2 displays practice progress and suggested next steps.",
    ],
    [
      "s3-deploy",
      1081,
      317,
      "recording",
      "S3 对象列表中保存的部署包，文件名和修改时间已遮挡。",
      "Deployment package in S3 with its name and timestamp hidden.",
    ],
    [
      "ec2-details",
      1132,
      362,
      "recording",
      "EC2 实例处于 Running 状态，实例标识和网络地址已遮挡。",
      "The EC2 instance is running. Identifiers and network addresses are masked.",
    ],
  ],
  "ec2-apache": [
    [
      "apache-instance",
      1369,
      191,
      "console",
      "EC2 已启动，状态检查仍在初始化。实例名称、编号和网络信息已隐藏。",
      "EC2 is running while its status checks initialize. Instance and network identifiers are hidden.",
    ],
    [
      "apache-response",
      1056,
      290,
      "diagram",
      "讲义中的 HTTP 301 响应示例，访问地址及跳转目标已遮挡。",
      "Example 301 response from the lab notes with the source and destination masked.",
    ],
  ],
  "aws-delivery-pipeline": [
    [
      "pipeline-flow",
      1296,
      627,
      "diagram",
      "原讲义中的三条路径，分别对应网页访问、持续交付和 S3 数据查询。",
      "The lab diagram separates web traffic, continuous delivery and queries against S3.",
    ],
  ],
  "emr-spark": [
    [
      "emr",
      1520,
      558,
      "log",
      "EMR 实验的模型对照结果，保留训练与测试准确率、F1 和训练时间。",
      "EMR run summary with training and test accuracy, F1 and elapsed training time.",
    ],
  ],
  "eks-gitops": [
    [
      "gitops",
      1440,
      536,
      "report",
      "发布手册中从 ECR 镜像到 EKS 同步的步骤，以及 Git 回退说明。",
      "Release guide excerpt showing the ECR to EKS workflow and a Git rollback.",
    ],
  ],
  "aws-data-api": [
    [
      "aurora",
      1440,
      410,
      "report",
      "部署记录中的配额限制与本地读写验证，存储资源标识已遮挡。",
      "Deployment notes showing the quota limit and local integration test with storage identifiers redacted.",
    ],
  ],
  "eks-lifecycle": [
    [
      "teardown",
      1440,
      356,
      "report",
      "回收报告记录了 48 项资源的销毁结果及 Ingress 的清理顺序。",
      "Teardown report with the 48 destroyed resources and Ingress cleanup order.",
    ],
  ],
  "docker-network": [
    [
      "network-results",
      2100,
      900,
      "graph",
      "原实验图对比四种网络配置的 TCP 吞吐量和 Ping 往返时延。",
      "The original chart compares TCP throughput and ping round-trip time across four network configurations.",
    ],
  ],
  "static-cache": [
    [
      "cache-check",
      1440,
      698,
      "report",
      "公网复测表节选，保留状态码和缓存响应头，隐藏域名与访问路径。",
      "Selected public checks showing status and cache headers with hosts and paths hidden.",
    ],
  ],
  "checkout-stock": [
    [
      "inventory",
      1440,
      425,
      "report",
      "独立站测试记录分别列出本地构建检查与线上订单异常响应。",
      "Test notes separate local build checks from order errors on the live storefront.",
    ],
  ],
  "observability-lab": [
    [
      "signals",
      1440,
      438,
      "report",
      "演示应用的接口说明，保留成功请求与 503 错误的观测方式。",
      "Guide excerpt describing the healthy path and synthetic 503 signals.",
    ],
  ],
  "azure-stream": [
    [
      "azure-blob",
      1200,
      561,
      "console",
      "Azure Blob 中的模拟设备输出。消息编号、设备标识和对象名称均已遮挡。",
      "Simulated readings in Azure Blob with message, device and object identifiers masked.",
    ],
  ],
};

export function captures(slug: CaseSlug, en: boolean) {
  return media[slug].map(([file, width, height, kind, zh, english]) => ({
    src: root + "case-media/" + file + ".png",
    width,
    height,
    kind,
    label: kinds[kind][en ? 1 : 0],
    caption: en ? english : zh,
  }));
}
