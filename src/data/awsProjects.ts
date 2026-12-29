import type { Project } from "./cases";

export const awsProjects = [
  {
    slug: "ec2-learning-app",
    service: 1,
    stack: "AWS EC2 · S3 · Flask",
    zh: {
      kind: "云端部署",
      title: "把学习应用部署到 EC2",
      summary:
        "把本地 Flask 应用打包到 S3，在 EC2 上启动。除首页外，还验证了推荐接口、答题跳转和进度记录。",
      problem:
        "应用在本地能运行，搬到云端后还要验证用户能否完成一次学习流程。只检查首页，无法发现提交后没有保存记录的问题。",
      approach:
        "把部署包存入私有 S3 桶。EC2 上由 Nginx 接收网页请求，转给 Gunicorn 运行的 Flask 应用。演示环境使用 SQLite 保存进度，数据文件放在实例的 EBS 卷上。",
      record: "从实例状态到用户操作",
      checks: [
        ["EC2", "系统和实例状态检查均为 ok，访问首页返回 HTTP 200。"],
        ["推荐接口", "响应包含学习阶段、当前进度和推荐内容。"],
        ["提交练习", "提交后返回 302，跳转到进度页。验证记录中显示已完成两次练习。"],
      ],
      finding:
        "实例状态、网页响应、练习进度分别回答了三个问题。机器是否正常，应用是否可达，用户的操作是否真的保存。",
      scope: "这是一次教学沙盒部署。录像和验证记录采集于不同操作节点，页面中的答题统计只用于核对功能。",
      materials: ["应用部署包", "EC2 部署与排障说明", "功能验证记录和演示录像"],
    },
    en: {
      kind: "Cloud deployment",
      title: "Deploying a learning app on EC2",
      summary:
        "A Flask app went from a local build to S3 and EC2. Checks covered recommendations, quiz submission and saved progress.",
      problem:
        "The app worked locally. On EC2, loading the homepage would still leave one critical question unanswered. Would the learner’s progress survive a form submission?",
      approach:
        "I placed the release package in a private S3 bucket. Nginx on EC2 forwarded requests to Flask through Gunicorn. The exercise used SQLite on the instance’s EBS volume to keep progress.",
      record: "From EC2 health to a saved answer",
      checks: [
        ["EC2", "System and instance checks reported ok. The homepage returned HTTP 200."],
        [
          "Recommendations",
          "The response included the learner’s level, progress and recommended material.",
        ],
        [
          "Quiz submission",
          "A 302 redirect led to the progress page. The verification notes recorded two completed exercises.",
        ],
      ],
      finding:
        "Instance health, an HTTP response and the saved progress each check a different part of the learner’s journey.",
      scope:
        "This was a teaching sandbox. The recording and verification notes show different points in the exercise. Scores are test data.",
      materials: [
        "Release package",
        "EC2 setup and troubleshooting guide",
        "Functional checks and recorded demo",
      ],
    },
  },
  {
    slug: "aws-delivery-pipeline",
    service: 0,
    stack: "AWS CodePipeline · CodeDeploy · EC2",
    zh: {
      kind: "架构实训",
      title: "从代码发布到数据查询",
      summary:
        "用一个 Flask 实验串起 CodePipeline 发布、ALB 转发和 Athena 查询。跟着一条记录，逐段检查数据落在哪里。",
      problem:
        "部署向导里有十几个步骤，构建成功并不能说明新版本已经对外服务。即使网页能打开，还需要检查它写下的数据能否被查到。",
      approach:
        "设计三条可以分别检查的路径。S3 中的源码交给 CodeBuild 测试打包，CodeDeploy 将应用装到 EC2。网页流量通过 ALB 进入应用。应用把同一条记录写到 RDS、DynamoDB 和 S3，最后由 Glue 建表、Athena 查询。",
      record: "实验手册中的验收步骤",
      checks: [
        ["发布", "在 CodePipeline 中分别查看源、构建和部署阶段的结果。"],
        ["访问", "通过 ALB 提交一条测试记录，记下应用返回的记录编号。"],
        ["数据", "按同一编号比对数据库条目和 S3 对象，并在 Athena 查询对应记录。"],
      ],
      finding: "用同一个编号贯穿验收，便于分清是发布环节、应用写入还是数据目录出了问题。",
      scope: "配图来自交付的架构讲义。这里展示的是实验设计和验收方法，未引用生产吞吐量或可用性数据。",
      materials: ["Flask 实验包", "构建和部署配置", "控制台操作图与清理清单"],
    },
    en: {
      kind: "Architecture workshop",
      title: "From a code release to an Athena query",
      summary:
        "A Flask lab connects CodePipeline, ALB and Athena. One record ID ties the deployment, request and data checks together.",
      problem:
        "A passing build leaves open whether the release serves traffic. A working page still leaves open whether the data it writes can be queried.",
      approach:
        "The workshop separates three paths. CodeBuild tests and packages source from S3, and CodeDeploy installs it on EC2. An ALB routes browser traffic. The app writes one record to RDS, DynamoDB and S3, then Glue catalogs the S3 data for Athena.",
      record: "Checks in the lab guide",
      checks: [
        ["Release", "Review the source, build and deployment stages separately in CodePipeline."],
        ["Traffic", "Submit a test entry through the ALB and keep the record ID returned by the app."],
        ["Data", "Match that ID across database entries and the S3 object, then query it in Athena."],
      ],
      finding:
        "A shared record ID helps narrow failures to a release stage, an application write or the catalog.",
      scope:
        "The diagram comes from the workshop guide. This is a lab design and verification plan. It contains no production performance claims.",
      materials: [
        "Flask lab package",
        "Build and deployment configuration",
        "Console guide and cleanup checklist",
      ],
    },
  },
  {
    slug: "emr-spark",
    service: 1,
    stack: "Amazon EMR · PySpark · MLlib",
    zh: {
      kind: "训练实测",
      title: "在 EMR 上比较四种模型",
      summary: "用相同的手写数字数据测试四种模型。决策树训练准确率为 99.50%，换到测试集后只有 87.81%。",
      problem:
        "训练准确率越高，模型就越适合识别新图片吗？实验需要在同一份测试集上比较预测效果，同时看训练耗时。",
      approach:
        "在 Amazon EMR 上用 PySpark MLlib 处理手写数字图像。四种模型使用同样的 60,000 条训练样本和 10,000 条测试样本，逐项记录训练准确率、测试准确率、F1 和耗时。",
      record: "训练日志中的同轮对比",
      checks: [
        ["逻辑回归", "测试准确率 92.33%，训练用时 42.06 秒。"],
        ["决策树", "训练集和测试集的准确率相差 11.69 个百分点。"],
        ["随机森林", "测试准确率 96.59%，训练用时 198.34 秒。"],
        ["多层感知机", "测试准确率 96.61%，训练用时 140.65 秒。"],
      ],
      finding:
        "前两名只差 0.02 个百分点。对这次实验来说，训练耗时与训练集、测试集之间的差距也值得放进结论。",
      scope: "数字来自一次 MNIST 实验的运行日志，不能直接外推到其他数据或集群规格。",
      materials: ["PySpark 实验脚本", "模型训练日志", "参数对照与结果分析"],
    },
    en: {
      kind: "Training run",
      title: "Comparing four models on Amazon EMR",
      summary:
        "A decision tree scored 99.50% on training data and 87.81% on the test set. Four runs on the same data put the gap in context.",
      problem:
        "Would a model with high training accuracy recognize new digits? The comparison needed a common test set and a record of training time.",
      approach:
        "The EMR lab used PySpark MLlib with the same 60,000 training images and 10,000 test images for each model. The run logged training accuracy, test accuracy, F1 and elapsed training time.",
      record: "Results from a single comparison run",
      checks: [
        ["Logistic regression", "92.33% test accuracy in 42.06 seconds."],
        ["Decision tree", "A gap of 11.69 percentage points between training and test accuracy."],
        ["Random forest", "96.59% test accuracy in 198.34 seconds."],
        ["Multilayer perceptron", "96.61% test accuracy in 140.65 seconds."],
      ],
      finding:
        "Just 0.02 percentage points separated the two highest test scores. Training time and the gap between training and test accuracy made the tradeoffs easier to explain.",
      scope:
        "These numbers come from one MNIST run. Results may differ on other datasets or cluster sizes.",
      materials: ["PySpark lab scripts", "Training log", "Parameter and result comparisons"],
    },
  },
  {
    slug: "eks-gitops",
    service: 0,
    stack: "Amazon EKS · ECR · Argo CD",
    zh: {
      kind: "发布演练",
      title: "用 Git 管理 EKS 发布与回滚",
      summary:
        "GitHub Actions 构建镜像并推送到 ECR。Argo CD 根据 Git 中的镜像版本同步 EKS，回滚也能从提交记录开始。",
      problem:
        "一次发布会改变镜像仓库、部署配置和集群三个地方。直接修改集群里的镜像版本，下次同步时可能又被旧配置覆盖。",
      approach:
        "用 Nginx 演示应用拆分构建和发布。流水线将镜像推入 ECR，再把镜像标签写回 Git。Argo CD 读取配置并同步 EKS，构建任务无需持有集群配置文件。",
      record: "发布手册中的三个核对点",
      checks: [
        ["构建", "对照提交记录和 ECR 中的镜像标签。"],
        ["部署", "对比 Git 里的目标版本、Argo CD 同步状态和运行中工作负载的镜像。"],
        ["回滚", "撤销镜像版本变更后，再次核对工作负载版本和页面内容。"],
      ],
      finding:
        "把回退也放进 Git，后续同步仍能找到团队选定的目标版本。临时改动集群时则要额外核对 Git 的状态。",
      scope: "案例来自演示工程和发布手册，展示版本管理流程。没有对生产恢复时间做承诺。",
      materials: ["镜像构建流程", "EKS 与 Argo CD 配置", "发布及回退演练手册"],
    },
    en: {
      kind: "Release exercise",
      title: "Managing EKS releases with Git",
      summary:
        "GitHub Actions pushes images to ECR. Argo CD reads the image version from Git to deploy or roll back on EKS.",
      problem:
        "A release touches the registry, deployment configuration and cluster. A manual cluster change can disappear at the next sync if Git still has the old configuration.",
      approach:
        "The Nginx demo separates builds and releases. The workflow pushes an image to ECR and commits its tag to Git. Argo CD reconciles EKS from that configuration, keeping cluster configuration out of the build job.",
      record: "Checks from the release guide",
      checks: [
        ["Build", "Match the commit to the image tag in ECR."],
        ["Deploy", "Compare the desired tag in Git with Argo CD sync status and the running workload."],
        [
          "Roll back",
          "Revert the image change and check both the workload version and served page again.",
        ],
      ],
      finding:
        "Recording the rollback in Git keeps the intended version available for the next sync. A temporary cluster change also needs a Git check.",
      scope:
        "This release exercise uses a demo repository and a runbook. No production recovery time was measured.",
      materials: [
        "Container build workflow",
        "EKS and Argo CD manifests",
        "Release and rollback runbook",
      ],
    },
  },
  {
    slug: "ec2-apache",
    service: 2,
    stack: "AWS EC2 · Apache · HTTPS",
    zh: {
      kind: "建站实验",
      title: "EC2 网站的 HTTPS 跳转",
      summary: "从 EC2 启动状态到 Apache 的 301 跳转，分别核对机器、访问入口和目标页面。",
      problem:
        "实例列表显示 Running 时，状态检查可能仍在初始化。此时看到网站打不开，单看实例状态还无法判断问题在哪一层。",
      approach:
        "把检查分成三步。先看 EC2 的实例状态和状态检查，再核对 Apache 对普通 HTTP 请求的响应，最后访问跳转目标并检查 HTTPS 响应。",
      record: "控制台与实验记录对照",
      checks: [
        ["实例启动", "控制台截图中实例为 Running，状态检查仍为 Initializing。"],
        ["HTTP 入口", "实验记录显示 301 Moved Permanently，并给出 Location 响应头。"],
        ["目标页面", "后续 HTTPS 检查记录了 HTTP/2 200。"],
      ],
      finding: "跳转是否正确要分两次看。第一次确认服务器把请求送往哪里，第二次确认目标页面能成功返回。",
      scope: "这是 EC2 实验环境中的访问检查。命令回显来自实验讲义，截图未公开访问地址。",
      materials: ["EC2 环境记录", "Apache 配置讲义", "HTTP 与 HTTPS 检查示例"],
    },
    en: {
      kind: "Web server lab",
      title: "Checking HTTPS redirects on EC2",
      summary:
        "Inspect EC2 startup, the Apache 301 redirect and the final HTTPS response as three separate checks.",
      problem:
        "The EC2 list can show Running while status checks are still initializing. The state alone cannot explain why a page is unreachable.",
      approach:
        "The lab first compares EC2 state and status checks. It then inspects the Apache response over HTTP and follows the redirect with a separate HTTPS request.",
      record: "Console and lab observations",
      checks: [
        ["Instance startup", "The console shows Running with the status check still Initializing."],
        ["HTTP entry point", "The lab record shows 301 Moved Permanently with a Location header."],
        ["Destination", "The follow-up HTTPS check recorded HTTP/2 200."],
      ],
      finding:
        "The first response tells the browser where to go. The second confirms the destination actually serves a page.",
      scope:
        "This was an EC2 lab. The command output is an illustration from its guide. The endpoint is withheld.",
      materials: [
        "EC2 environment notes",
        "Apache configuration guide",
        "HTTP and HTTPS check examples",
      ],
    },
  },
  {
    slug: "aws-data-api",
    service: 0,
    stack: "AWS ECS · DynamoDB · Aurora",
    zh: {
      kind: "接口联调",
      title: "云端配额受限，先验证数据读写",
      summary:
        "Fargate 暂时无法启动任务。用相同的 API 镜像在本地连接 DynamoDB 和 Aurora，写入 123 与 456，查询返回 579。",
      problem:
        "镜像和数据库已准备好，但目标环境的 Fargate 按需配额为 0。继续等待容器启动，会让数据写入和查询逻辑也无法验收。",
      approach:
        "分开验证应用逻辑和托管运行环境。在本地运行准备发布的 API 镜像，连接已创建的两种 AWS 存储，分别写入已知数值，查询后清理测试记录。",
      record: "部署记录中的验证边界",
      checks: [
        ["存储", "DynamoDB 表和 Aurora PostgreSQL 集群已创建。"],
        ["读写联调", "分别写入 123 和 456，接口返回的汇总值为 579。"],
        ["托管运行", "记录时 ECS 运行任务数为 0，仍需可用配额才能完成云端验证。"],
      ],
      finding:
        "这次核对确认了镜像里的读写逻辑可以连接两种存储。恢复配额后，仍要从云端入口复测任务、网络和权限。",
      scope: "这是本地 API 连接真实 AWS 存储的联调结果。ECS 端到端上线尚未在该记录中完成。",
      materials: ["API 镜像与基础设施配置", "数据写入和查询记录", "待验证项及清理步骤"],
    },
    en: {
      kind: "Integration test",
      title: "Testing storage while Fargate was blocked",
      summary:
        "With no Fargate quota available, a local API container connected to DynamoDB and Aurora. Writes of 123 and 456 produced 579.",
      problem:
        "The image and databases were ready, but the environment had zero on-demand Fargate quota. Waiting for a task to start would also stall verification of the application’s data logic.",
      approach:
        "I ran the release image locally against both AWS stores, wrote known inputs, checked the aggregate response and removed the test records. The hosted deployment was tracked separately.",
      record: "What the deployment log establishes",
      checks: [
        ["Storage", "The DynamoDB table and Aurora PostgreSQL cluster were created."],
        ["Integration", "The two writes, 123 and 456, produced an API result of 579."],
        ["Hosted runtime", "ECS had zero running tasks. The cloud runtime check still required quota."],
      ],
      finding:
        "The API image could read and write across both stores. Once quota is available, the cloud endpoint still needs a task, networking and permissions check.",
      scope:
        "The API ran locally against real AWS services. The record does not show an end-to-end ECS launch.",
      materials: [
        "API image and infrastructure configuration",
        "Read and write checks",
        "Open checks and cleanup steps",
      ],
    },
  },
] as const satisfies readonly Project[];
