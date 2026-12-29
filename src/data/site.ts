export const email = "1669186321@qq.com";
export const wechat = "lhjzqj";
export const root = import.meta.env.BASE_URL.replace(/\/?$/, "/");
export const home = (en: boolean) => root + (en ? "en/" : "");
export const courseLink = (en: boolean, key: string, lesson = 1) =>
  home(en) + "learn/" + key + "/" + lesson + "/";

export const services = (en: boolean) =>
  en
    ? [
        {
          name: "Cloud consulting",
          text: "Review your team's cloud architecture, costs and release process. Get a prioritized plan and a rollback checklist for your next change.",
          items: ["Architecture review", "Team workshops"],
        },
        {
          name: "Student tutoring",
          text: "Work through cloud labs and coursework one-on-one. Bring your attempt and the error you hit. You write and submit your own work.",
          items: ["Lab guidance", "Code review"],
        },
        {
          name: "Website operations",
          text: "Keep an international storefront running. Review DNS, CDN and backups, troubleshoot slow pages and set up monitoring for key user journeys.",
          items: ["Site performance", "Ongoing maintenance"],
        },
      ]
    : [
        {
          name: "企业云架构咨询",
          text: "梳理团队的云架构、资源账单和发布流程，按优先级给出改造建议，陪团队演练上线与回滚。",
          items: ["架构评审", "企业内训"],
        },
        {
          name: "留学生作业辅导",
          text: "带上课程要求、自己的代码和报错，一对一拆解实验思路，排查环境问题，帮助你独立完成作业。",
          items: ["课程答疑", "实验指导"],
        },
        {
          name: "出海独立站运维",
          text: "从域名解析、CDN 加速到备份恢复，排查海外访问慢、站点掉线等问题，为关键页面设置监控。",
          items: ["性能优化", "长期维护"],
        },
      ];

export const faq = (en: boolean) =>
  en
    ? [
        [
          "Where should I start?",
          "Start with the three SRE lessons on service reliability. Then pick one platform. AWS covers static sites, Google Cloud covers gradual releases, and Azure covers deployment slots. The exercises use sample data and require no cloud account.",
        ],
        [
          "How does one-on-one tutoring work?",
          "Send a short description of your goal, your current experience and your time zone. We’ll agree on a topic, time and fee before meeting online. You can also bring a specific deployment problem.",
        ],
        [
          "Can you help with university coursework?",
          "Yes. We can work through concepts, review your own code and diagnose lab errors within your course rules. You complete and submit your own assignments. I don’t sit exams or submit work for you.",
        ],
        [
          "How do you scope and price a project?",
          "Start with your platform, the issue, its impact and your timeline. We’ll agree on deliverables, acceptance criteria and a quote before work begins. Ongoing maintenance is scoped separately from individual fixes.",
        ],
        [
          "Do I need to share cloud credentials?",
          "No credentials are needed for an initial discussion. Use redacted screenshots or a description of the symptoms. If a project requires access later, we’ll agree on a temporary role with limited permissions.",
        ],
      ]
    : [
        [
          "零基础可以从哪里开始？",
          "先学 SRE 的三节课，弄懂怎样判断一个服务是否可靠。之后按目标选一条路线，静态网站看 AWS，容器灰度发布看 GCP，应用部署与回滚看 Azure。站内练习都用示例数据，不需要注册云账号。",
        ],
        [
          "一对一教学怎么预约？",
          "点击「联系我」，简单说明你的基础、想掌握的内容、所在时区和方便上课的时间。双方确认学习目标、课时和费用后，约定线上授课时间。也可以带具体问题来答疑。",
        ],
        [
          "可以辅导海外大学的课程作业吗？",
          "可以。在课程允许的范围内，一起读懂题目、梳理知识点、检查你写的代码，定位实验环境中的问题。作业由你独立完成和提交，不提供代写、代考服务。",
        ],
        [
          "企业项目和独立站维护怎么报价？",
          "先说明技术栈、问题影响、期望完成时间，以及需要单次处理还是长期维护。沟通清楚交付内容与验收标准后再报价，双方确认后开始。",
        ],
        [
          "咨询时需要提供云账号和密码吗？",
          "初步咨询只需要问题描述和脱敏后的报错。请勿发送密码、密钥或客户数据。如果后续确实需要访问环境，会先确认操作范围，再约定权限受限、可随时回收的临时访问方式。",
        ],
      ];
