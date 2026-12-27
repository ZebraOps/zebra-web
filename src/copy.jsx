import {
  Activity, Bot, BrainCircuit, Cloud, Database, Gauge, Layers3,
  Network, Radar, ShieldCheck, Sparkles, Workflow, Zap
} from "lucide-react";

export const copy = {
  zh: {
    nav: ["首页", "产品能力", "如何工作", "开源", "品牌故事"], servicesNav: "技术服务", docsNav: "系统文档",
    login: "联系", heroTag: "OPEN SOURCE · APACHE-2.0",
    heroTitle: <>黑白分明<br/><em>运维有道</em></>,
    heroDesc: <>一套开箱即用的开源 AIOps 底座，打通网关鉴权、CI/CD 发布、<span className="nw">知识库检索</span>、告警编排到智能体自治的完整运维链路。拒绝概念包装，下方展示的<span className="nw">架构拓扑</span>、控制台界面与指标，全部源自真实运行的环境。</>,
    primary: "查看系统文档", secondary: "看真实界面",
    metrics: [["367", "条路由"], ["72", "个 MCP 工具"], ["179", "个写操作"], ["149", "条验证规则"]],
    heroMeta: "SYSTEM RECORD · 2026-12", heroSource: "数字取自系统地图、契约库与权限库实测",
    archLabel: "SERVICE ARCHITECTURE", archMeta: "SELF-HOSTED · 8 SERVICES",
    archCaption: "整套服务的真实拓扑：浏览器只经网关，服务之间不直连。",
    heroShotAlt: "ZebraOps 后台构建任务界面", heroShotCaption: "真实后台 · 构建任务（演示数据）",
    screensTitle: "真实界面",
    screensDesc: "截图取自实际运行的环境（作者本机全栈与演示栈），不是设计稿。点击任意图片可放大查看高清细节。",
    zoomHint: "点击查看大图",
    screens: [
      ["平台状态", "未恢复告警、待审批、集群健康与 7 天发布趋势，一屏看完。", "/shots/dashboard.jpg"],
      ["告警中心", "归一、去重、抖动降噪与事件聚合，同一条告警只推一次。", "/shots/alerts.jpg"],
      ["发布任务", "构建、部署、审批、回滚留成一条历史，失败原因直接可见。", "/shots/publish.jpg"],
      ["知识检索", "答案带出处与相似度，语义 / 关键词命中路径可回查。", "/shots/knowledge.jpg"]
    ],
    capabilityTitle: "一个入口，六个关键动作",
    capabilityDesc: "从权限、发布到 AI 分析与自动化，全部落在同一条可审计的链路上。",
    features: [
      ["01", "统一入口与审计", "所有请求只经网关：身份、权限、访问日志、调用链回放，一处判定一处留痕。", "Unified Entry & Audit", "Every request passes one gateway: identity, permission, access logs and replay in one place.", Activity],
      ["02", "发布与变更治理", "构建、部署、审批、回滚全链路留痕；每一次变更都能追到人、追到版本。", "Release & Change Governance", "Build, deploy, approval and rollback are recorded end to end. Every change traces back to a person and a version.", Radar],
      ["03", "AI 根因分析", "结合拓扑、变更与历史知识，辅助定位故障根因与影响范围。", "AI Root Cause Analysis", "Connect topology, changes and historical knowledge to find root causes.", BrainCircuit],
      ["04", "智能运维助手", "用自然语言理解系统状态、查询知识，并获得可追溯的分析建议。", "AI Operations Copilot", "Ask in natural language and get traceable operational insights.", Bot],
      ["05", "自动化执行", "将诊断建议转化为标准化 Runbook，在权限与审批边界内安全执行。", "Automation & Runbooks", "Turn recommendations into governed, repeatable workflows.", Workflow],
      ["06", "资产与拓扑", "关联基础设施、应用与业务依赖，理解故障背后的真实关系。", "Assets & Topology", "Understand relationships across infrastructure, applications and services.", Network]
    ],
    aiTitle: <>让 <span className="accent-ai">AI</span> 参与运维决策，每一步都可控</>,
    aiDesc: "ZebraOps 把运维数据、领域知识与 Agent 连接起来，形成从感知、理解到执行的闭环；建议可解释，执行可审计。",
    aiPoints: ["理解上下文，而非孤立看待告警", "结合知识库与历史经验辅助判断", "建议可解释，执行可控制、可审计"],
    architectureEyebrow: "FROM SIGNAL TO ACTION",
    architectureTitle: "让每一步，都有迹可循。",
    architectureDesc: "以统一数据底座连接可观测能力、AI 分析与自动化执行，形成完整的运维闭环。",
    stages: [["01", "COLLECT", "数据接入", "指标 · 日志 · 链路 · 事件", Layers3], ["02", "UNDERSTAND", "智能理解", "关联 · 知识 · 拓扑 · 变更", BrainCircuit], ["03", "DECIDE", "辅助决策", "分析 · 研判 · 建议 · 协同", Sparkles], ["04", "ACT", "自动执行", "Runbook · 审批 · 执行 · 审计", Zap]],
    useEyebrow: "BUILT FOR MODERN OPERATIONS",
    useTitle: "适配复杂技术环境，保持运维秩序。",
    useDesc: "从基础设施到云原生应用，在一个平台上理解全局运行状态。",
    useCases: [["云原生与 Kubernetes", "掌握集群、工作负载与服务依赖状态。", Cloud], ["基础设施与主机", "统一管理主机、网络、资源与运行状态。", Gauge], ["数据库与中间件", "关联关键组件指标、日志与性能变化。", Database], ["企业业务系统", "将技术异常与业务影响建立关联。", ShieldCheck]],
    brandEyebrow: "BRAND / STORY · 品牌故事",
    brandTitle: <>为什么做这件事</>,
    brandDesc: "一个一线运维人的十二年，以及一个关于下一代运维的想法。",
    storyLead: "从桌面运维起步，走向开发，再到成为一名 SRE。十二年里，我见过太多深夜里突如其来的告警、散落在不同平台的监控、重复执行的日常操作，以及技术越复杂、运维人越被复杂性追着跑的现实。",
    storyChapters: [
      { num: "01", kicker: "起点 / THE START", title: "十二年一线", body: "从处理电脑故障、网络问题起步，转向开发，再成为一名 SRE。十二年的职业生涯，几乎走完了 IT 运维的每个阶段。" },
      { num: "02", kicker: "问题 / THE QUESTION", title: "运维的下一步是什么？", body: "监控越来越多，却不一定找得到根因；告警越配越多，却依然被海量信息淹没。AI 不该只是给平台加一个聊天窗口，它应该真正进入运维的核心环节。" },
      { num: "03", kicker: "名字 / THE NAME", title: "为什么叫斑马", body: "1990 年出生，属马。马代表力量与向前；斑马则是更完整的表达：黑与白，界限分明，却又自然融合。这正是运维该有的样子：复杂中见秩序，纷乱中见清晰。" }
    ],
    storyQuote: "复杂的系统需要清晰的秩序，海量的信息需要准确的判断，自动化的执行需要明确的边界。",
    brandMissionLabel: "MISSION / 使命",
    brandMission: <>让 <span className="accent-ai">AI</span> 成为运维的下一代生产力</>,
    brandVisionLabel: "VISION / 愿景",
    brandVision: <>让智能运维成为<br/>每一个技术团队的基础能力。</>,
    brandVPLabel: "VALUE PROPOSITION / 产品价值",
    brandVP: <>从监控、告警到智能分析与自动化处置，<br/>让复杂运维变得简单、清晰、可控。</>,
    brandValuesLabel: "VALUES / 价值观",
    brandValues: [
      ["Clarity", "清晰", "让复杂系统变得透明、可理解"],
      ["Intelligence", "智能", "让 AI 真正参与运维决策"],
      ["Reliability", "可靠", "每一次分析和处置都值得信任"],
      ["Efficiency", "高效", "减少重复劳动，提升运维生产力"]
    ],
    beliefsTitle: "我们相信 / WHAT WE BELIEVE",
    beliefs: [
      "技术应该让复杂变得简单，而不是让简单变得复杂。",
      "AI 应该帮助人，而不是制造更多噪音。",
      "好的运维，是让整个系统始终清晰、稳定、可控。"
    ],
    openSourceTitle: "Apache-2.0 开源：代码、文档、演示栈",
    openSourceDesc: "核心能力以 Apache-2.0 开放：网关、权限、发布、知识库、告警、调度与智能体（含三合一审批、动态拓扑、20 套标准预案与 35 项热配置）。8 个服务、13 个常驻容器的演示栈一条命令起，不需要任何 API key，也不连外网模型。源码在 GitHub 的 ZebraOps 账号下以 Apache-2.0 公开，欢迎提 issue 与 PR。",
    openSourceItems: [
      ["许可", "Apache-2.0"],
      ["规模", "367 条路由 / 338 个动作 / 67 契约（72 MCP）工具"],
      ["验证", "179 个写操作 / 149 条验证规则（154 合并）/ 未覆盖 0"],
      ["演示", "13 个常驻容器 · 零 API key · 只绑 127.0.0.1"]
    ],
    openSourceLinks: [["源码", "https://github.com/ZebraOps", "github"], ["系统文档", "/docs.html"], ["技术服务", "/services.html"]],
    closingTag: "MAKE OPERATIONS INTELLIGENT",
    closingTitle: <>复杂留给系统<br/><em>清晰交给团队</em></>,
    closingDesc: "用 ZebraOps 构建更主动、更可靠、更高效的智能运维体系。",
    contact: "邮件联系",
    copyEmail: "复制邮箱",
    copyWechat: "复制微信号 mingnotes",
    copied: "已复制",
    copyFailed: "复制失败，请手动复制",
    contactChannels: [
      {
        kicker: "COMMUNITY · 技术连载与交流群",
        title: "微信公众号「名笔记」",
        desc: "作者：斑马运维（微信号 mingnotes）。后台回复【加群】加入 ZebraOps & AIOps 实战交流群，回复【书单】领取 18 本开源免费技术书导航。",
        copyValue: "mingnotes",
        meta: "微信搜索：名笔记"
      },
      {
        kicker: "SERVICES · 架构咨询与私有化交付",
        title: "Open Core 专业技术服务",
        desc: "由核心作者亲自评估交付：企业内网 RAG 与本地大模型部署、MCP 安全治理评审、K8s / 可观测体系落地与 ZebraOps 定制集成。",
        linkLabel: "查看完整服务目录",
        href: "/services.html"
      }
    ],
    footerLine: "黑白分明 运维有道",
    footerDesc: "AI-Native Intelligent Operations Platform.",
    footerProduct: "产品", footerResources: "资源", footerAbout: "了解 ZebraOps",
    footerItems: ["产品能力", "开源"],
    footerResourceItems: ["系统文档", "如何工作"],
    footerAboutItems: ["关于作者", "联系"],
    footerCopy: "© 2026 ZebraOps. All rights reserved.",
    menu: "菜单"
  },
  en: {
    nav: ["Home", "Capabilities", "How it works", "Open Source", "Brand Story"], servicesNav: "Services", docsNav: "System Docs",
    login: "Contact", heroTag: "OPEN SOURCE · APACHE-2.0",
    heroTitle: <>Distinctive Clarity<br/><em>Masterful Operations</em></>,
    heroDesc: <>An out-of-the-box open-source AIOps foundation: one chain from gateway auth to CI/CD, knowledge retrieval, alert orchestration and agent autonomy. No concept packaging — the topology, console and metrics below all come from a system that actually runs.</>,
    primary: "Read the docs", secondary: "See the real UI",
    metrics: [["367", "routes"], ["72", "MCP tools"], ["179", "write ops"], ["149", "verify rules"]],
    heroMeta: "SYSTEM RECORD · 2026-12", heroSource: "Numbers measured from the system map, contracts and permission store",
    archLabel: "SERVICE ARCHITECTURE", archMeta: "SELF-HOSTED · 8 SERVICES",
    archCaption: "The real topology: the browser only talks to the gateway, services never call each other directly.",
    heroShotAlt: "ZebraOps admin build-task screen", heroShotCaption: "Real admin UI · build tasks (demo data)",
    screensTitle: "Real interface",
    screensDesc: "Screenshots from environments that actually run (the author's full stack and the demo stack), not design mockups. Click any screen to inspect full resolution.",
    zoomHint: "Click to inspect",
    screens: [
      ["Platform status", "Firing alerts, pending approvals, cluster health and a 7-day release trend in one screen.", "/shots/dashboard.jpg"],
      ["Alert center", "Normalize, dedupe, flap suppression and event grouping: one alert, one notification.", "/shots/alerts.jpg"],
      ["Release tasks", "Build, deploy, approval and rollback in one history, with the failure reason in plain sight.", "/shots/publish.jpg"],
      ["Knowledge search", "Answers with citations and similarity, and a hit path you can re-check.", "/shots/knowledge.jpg"]
    ],
    capabilityTitle: "One entry point for six operational jobs",
    capabilityDesc: "Permissions, release, AI analysis and automation all sit on the same auditable chain.",
    features: [
      ["01", "Unified Entry & Audit", "Every request passes one gateway: identity, permission, access logs and replay in one place.", "GATEWAY · RBAC", "", Activity],
      ["02", "Release & Change Governance", "Build, deploy, approval and rollback are recorded end to end. Every change traces back to a person and a version.", "CI/CD · ROLLBACK", "", Radar],
      ["03", "AI Root Cause Analysis", "Connect topology, changes and historical knowledge to identify root causes.", "RAG · TOPOLOGY", "", BrainCircuit],
      ["04", "AI Operations Copilot", "Ask in natural language and get traceable operational insights.", "XIAOMA · MCP", "", Bot],
      ["05", "Automation & Runbooks", "Turn recommendations into governed, repeatable workflows.", "JOB · APPROVAL", "", Workflow],
      ["06", "Assets & Topology", "Understand relationships across infrastructure, applications and services.", "K8S · HOSTS", "", Network]
    ],
    aiTitle: <>Put <span className="accent-ai">AI</span> in the decision loop, with every step governed</>,
    aiDesc: "ZebraOps connects operational data, domain knowledge and agents into a loop from sensing to understanding to action; recommendations stay explainable and execution stays auditable.",
    aiPoints: ["Understand context, not isolated alerts", "Reason with knowledge bases and historical experience", "Explain recommendations; govern and audit execution"],
    architectureEyebrow: "FROM SIGNAL TO ACTION",
    architectureTitle: "Every step, connected and traceable.",
    architectureDesc: "A unified data foundation connects observability, AI analysis and automated execution into one operational loop.",
    stages: [["01", "COLLECT", "Data Ingestion", "Metrics · Logs · Traces · Events", Layers3], ["02", "UNDERSTAND", "Intelligence", "Correlation · Knowledge · Topology", BrainCircuit], ["03", "DECIDE", "Decision Support", "Analysis · Reasoning · Recommendations", Sparkles], ["04", "ACT", "Automation", "Runbooks · Approval · Audit", Zap]],
    useEyebrow: "BUILT FOR MODERN OPERATIONS",
    useTitle: "One platform for complex environments.",
    useDesc: "Understand the health of your technology stack, from infrastructure to cloud-native applications.",
    useCases: [["Cloud Native & Kubernetes", "See clusters, workloads and service dependencies.", Cloud], ["Infrastructure & Hosts", "Manage hosts, networks, resources and runtime health.", Gauge], ["Databases & Middleware", "Correlate key component metrics, logs and performance.", Database], ["Enterprise Applications", "Connect technical incidents with business impact.", ShieldCheck]],
    brandEyebrow: "BRAND / STORY",
    brandTitle: <>Why build this</>,
    brandDesc: "One operations engineer's twelve years, and an idea about the next generation of operations.",
    storyLead: "From desktop support to development to SRE, twelve years have walked through nearly every stage of IT operations. I've seen too many 3am alerts, dashboards scattered across platforms, repetitive tasks, and teams forever racing against complexity.",
    storyChapters: [
      { num: "01", kicker: "THE START", title: "Twelve years on the front line", body: "From fixing PCs and networks, to development, to SRE. Twelve years that walked through nearly every stage of IT operations." },
      { num: "02", kicker: "THE QUESTION", title: "What comes next for operations?", body: "More monitoring, yet root cause stays elusive; more alerts, yet we drown in noise. AI shouldn't just bolt a chat window onto a platform. It should enter the core of operations." },
      { num: "03", kicker: "THE NAME", title: "Why \"Zebra\"", body: "Born in 1990, the year of the horse. The horse stands for strength and momentum; the zebra expresses something fuller: black and white, sharply divided yet naturally fused. Order within complexity, clarity within noise." }
    ],
    storyQuote: "Complex systems need clear order. Massive information needs accurate judgement. Automated execution needs explicit boundaries.",
    brandMissionLabel: "MISSION",
    brandMission: <>Make <span className="accent-ai">AI</span> the next generation of operational productivity</>,
    brandVisionLabel: "VISION",
    brandVision: "Make intelligent operations an essential capability for every technology team.",
    brandVPLabel: "VALUE PROPOSITION",
    brandVP: <>From monitoring and alerting to intelligent analysis and automated remediation,<br/>making complex operations simple, clear, and controllable.</>,
    brandValuesLabel: "VALUES",
    brandValues: [
      ["Clarity", "清晰", "Make complex systems transparent and understandable"],
      ["Intelligence", "智能", "Let AI take part in real operational decisions"],
      ["Reliability", "可靠", "Every analysis and action must be trustworthy"],
      ["Efficiency", "高效", "Remove repetitive work, raise operational productivity"]
    ],
    beliefsTitle: "WHAT WE BELIEVE",
    beliefs: [
      "Technology should make the complex simple, not the simple complex.",
      "AI should help people, not add more noise.",
      "Good operations means a system that stays clear, stable and controllable."
    ],
    openSourceTitle: "Apache-2.0, with docs and a demo stack",
    openSourceDesc: "The core is open under Apache-2.0: gateway, permissions, release, knowledge base, alerting, scheduling and the agent (unified 3-in-1 approvals, interactive topology, 20 standard playbooks and 35 hot-reloaded settings). The demo stack — 13 long-running containers — starts with one command, needs no API key and never calls an external model. Source is public on GitHub under the ZebraOps account (Apache-2.0) — issues and pull requests are welcome.",
    openSourceItems: [
      ["License", "Apache-2.0"],
      ["Scale", "367 routes / 338 actions / 67 contract (72 MCP) tools"],
      ["Verification", "179 write ops / 149 rules (154 merged) / 0 uncovered"],
      ["Demo", "13 containers · zero API key · loopback only"]
    ],
    openSourceLinks: [["Source", "https://github.com/ZebraOps", "github"], ["Docs", "/docs.html"], ["Services", "/services.html"]],
    closingTag: "MAKE OPERATIONS INTELLIGENT",
    closingTitle: <>Let systems handle complexity<br/><em>Give teams clarity</em></>,
    closingDesc: "Build more proactive, reliable and efficient operations with ZebraOps.",
    contact: "Email us",
    copyEmail: "Copy email",
    copyWechat: "Copy ID: mingnotes",
    copied: "Copied",
    copyFailed: "Copy failed — please copy manually",
    contactChannels: [
      {
        kicker: "COMMUNITY · ENGINEERING NOTES",
        title: "WeChat Official Account: 名笔记",
        desc: "Maintained by 斑马运维 (ID: mingnotes). Follow for MCP governance deep-dives, cloud-native notes, and the ZebraOps engineering community.",
        copyValue: "mingnotes",
        meta: "Search WeChat: 名笔记"
      },
      {
        kicker: "SERVICES · CONSULTING & SELF-HOSTING",
        title: "Open Core Professional Services",
        desc: "Direct delivery by the core maintainer: internal RAG & local LLM setup, MCP governance reviews, Kubernetes/observability consulting and ZebraOps private deployment.",
        linkLabel: "View Service Catalog",
        href: "/services.html"
      }
    ],
    footerLine: "Distinctive Clarity Masterful Operations",
    footerDesc: "AI-Native Intelligent Operations Platform.",
    footerProduct: "Product", footerResources: "Resources", footerAbout: "ZebraOps",
    footerItems: ["Capabilities", "Open Source"],
    footerResourceItems: ["Documentation", "How it works"],
    footerAboutItems: ["About the author", "Contact"],
    footerCopy: "© 2026 ZebraOps. All rights reserved.",
    menu: "Menu"
  }
};
