import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Activity, Bot, BrainCircuit,
  Check, ChevronDown, CircleDot, Cloud, Command, Database, Gauge,
  GitBranch, Layers3, Menu, Network, Play, Radar, ShieldCheck,
  Sparkles, Terminal, Workflow, X, Zap
} from "lucide-react";
import "./style.css";

const copy = {
  zh: {
    nav: ["产品能力", "技术架构", "开源", "服务", "品牌"], docsNav: "文档",
    login: "联系团队", heroTag: "OPEN SOURCE · AI-NATIVE OPERATIONS",
    heroTitle: <>黑白分明，<br/><em>运维有道。</em></>,
    heroDesc: "一个面向下一代智能运维的开源项目。开放核心能力，连接技术社区，为企业提供专业的架构咨询、定制开发与私有化部署服务。",
    primary: "探索 ZebraOps", secondary: "了解核心能力",
    metrics: [["统一可观测", "METRICS · LOGS · TRACES"], ["AI 驱动", "INSIGHT · DECISION · ACTION"], ["自动化闭环", "DETECT · DIAGNOSE · RESOLVE"], ["可审计回放", "AUTHORIZE · VERIFY · REPLAY"]],
    capabilityEyebrow: "ONE PLATFORM. CLEAR OPERATIONS.",
    capabilityTitle: <>看得更清楚，<br/>行动更有依据。</>,
    capabilityDesc: "打通监控、告警、分析与执行，让运维团队从被动响应走向主动治理。",
    features: [
      ["01", "统一入口与审计", "所有请求只经网关：身份、权限、访问日志、调用链回放，一处判定一处留痕。", "Unified Entry & Audit", "Every request passes one gateway — identity, permission, access logs and replay in one place.", Activity],
      ["02", "发布与变更治理", "构建、部署、审批、回滚全链路留痕；每一次变更都能追到人、追到版本。", "Release & Change Governance", "Build, deploy, approval and rollback are recorded end to end — every change traces back to a person and a version.", Radar],
      ["03", "AI 根因分析", "结合拓扑、变更与历史知识，辅助定位故障根因与影响范围。", "AI Root Cause Analysis", "Connect topology, changes and historical knowledge to find root causes.", BrainCircuit],
      ["04", "智能运维助手", "用自然语言理解系统状态、查询知识，并获得可追溯的分析建议。", "AI Operations Copilot", "Ask in natural language and get traceable operational insights.", Bot],
      ["05", "自动化执行", "将诊断建议转化为标准化 Runbook，在权限与审批边界内安全执行。", "Automation & Runbooks", "Turn recommendations into governed, repeatable workflows.", Workflow],
      ["06", "资产与拓扑", "关联基础设施、应用与业务依赖，理解故障背后的真实关系。", "Assets & Topology", "Understand relationships across infrastructure, applications and services.", Network]
    ],
    shotsEyebrow: "THE PRODUCT, NOT A MOCKUP",
    shotsTitle: "这是真实运行的后台界面。",
    shotsDesc: "下面每一张都是平台实际运行的页面截图，不是设计稿：发布记录、项目与仓库、身份与权限。",
    shots: [
      ["发布中心 · 构建任务", "每一次发布都有服务端记录：谁发起、谁审批、验证结果与回滚点。任务可以失败，但不会消失。", "/shots/tasks.jpg", "DEPLOY TASKS"],
      ["发布中心 · 项目管理", "项目、仓库与开发语言统一登记，应用与发布任务挂在同一个项目下。", "/shots/projects.jpg", "PROJECTS"],
      ["企业组织 · 用户管理", "用户、部门、角色与权限同源；菜单和按钮的可见性由同一套权限模型决定。", "/shots/users.jpg", "ACCESS CONTROL"]
    ],
    aiTag: "THE INTELLIGENCE LAYER",
    aiTitle: <>不止于告警。<br/><em>让 AI 参与运维决策。</em></>,
    aiDesc: "ZebraOps 将运维数据、领域知识与智能 Agent 连接起来，形成从感知、理解到执行的智能工作流。AI 不只是回答问题，更帮助团队推进问题解决。",
    aiPoints: ["理解上下文，而非孤立看待告警", "结合知识库与历史经验辅助判断", "建议可解释，执行可控制、可审计"],
    consoleLabel: "ZEBRAOPS / AI OPERATIONS CONSOLE",
    consoleStatus: "SYSTEM NOMINAL",
    consolePrompt: "分析 production-cluster 当前异常",
    consoleAnswer: "检测到 3 个相关异常事件。结合最近一次部署变更与服务依赖关系，初步判断 API Gateway 上游连接池耗尽是主要风险点。",
    consoleAction: "建议检查连接池配置，并执行只读诊断 Runbook。",
    confidence: "分析置信度", ready: "等待确认", runbook: "查看诊断步骤",
    mockupNote: "示意界面 · 非实时数据",
    architectureEyebrow: "FROM SIGNAL TO ACTION",
    architectureTitle: "让每一步，都有迹可循。",
    architectureDesc: "以统一数据底座连接可观测能力、AI 分析与自动化执行，形成完整的运维闭环。",
    stages: [["01", "COLLECT", "数据接入", "指标 · 日志 · 链路 · 事件", Layers3], ["02", "UNDERSTAND", "智能理解", "关联 · 知识 · 拓扑 · 变更", BrainCircuit], ["03", "DECIDE", "辅助决策", "分析 · 研判 · 建议 · 协同", Sparkles], ["04", "ACT", "自动执行", "Runbook · 审批 · 执行 · 审计", Zap]],
    useEyebrow: "BUILT FOR MODERN OPERATIONS",
    useTitle: "适配复杂技术环境，保持运维秩序。",
    useDesc: "从基础设施到云原生应用，在一个平台上理解全局运行状态。",
    useCases: [["云原生与 Kubernetes", "掌握集群、工作负载与服务依赖状态。", Cloud], ["基础设施与主机", "统一管理主机、网络、资源与运行状态。", Gauge], ["数据库与中间件", "关联关键组件指标、日志与性能变化。", Database], ["企业业务系统", "将技术异常与业务影响建立关联。", ShieldCheck]],
    brandEyebrow: "BRAND / STORY · 品牌故事",
    brandTitle: <>我们为什么做这件事。</>,
    brandDesc: "一个一线运维人的十二年，以及一个关于下一代运维的想法。",
    storyLead: "从桌面运维起步，走向开发，再到成为一名 SRE。十二年里，我见过太多深夜里突如其来的告警、散落在不同平台的监控、重复执行的日常操作，以及技术越复杂、运维人越被复杂性追着跑的现实。",
    storyChapters: [
      { num: "01", kicker: "起点 / THE START", title: "十二年一线", body: "从处理电脑故障、网络问题起步，转向开发，再成为一名 SRE。十二年的职业生涯，几乎走完了 IT 运维的每个阶段。" },
      { num: "02", kicker: "问题 / THE QUESTION", title: "运维的下一步是什么？", body: "监控越来越多，却不一定找得到根因；告警越配越多，却依然被海量信息淹没。AI 不该只是给平台加一个聊天窗口——它应该真正进入运维的核心环节。" },
      { num: "03", kicker: "名字 / THE NAME", title: "为什么叫斑马", body: "1990 年出生，属马。马代表力量与向前；斑马则是更完整的表达——黑与白，界限分明，却又自然融合。这正是运维该有的样子：复杂中见秩序，纷乱中见清晰。" }
    ],
    storyQuote: "复杂的系统需要清晰的秩序，海量的信息需要准确的判断，自动化的执行需要明确的边界。",
    brandMissionLabel: "MISSION / 使命",
    brandMission: <>让 AI 成为运维的<br/>下一代生产力。</>,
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
    openSourceEyebrow: "OPEN SOURCE · 开放核心",
    openSourceTitle: <>开放的是能力，<br/>共建的是生态。</>,
    openSourceDesc: "ZebraOps 的核心能力全部开源（Apache-2.0）：统一权限、网关、发布、知识库、告警、调度与 AI 工具面。你可以自托管、二次开发、二次分发——我们靠专业服务创造价值，而不是把能力锁进许可证。",
    openSourceItems: [
      ["开源核心", "Core / Integration / AI Engine 全部开放，Apache-2.0 许可。"],
      ["社区共建", "源码仓库、系统文档、一键演示栈，随时上手与贡献。"],
      ["自主可控", "私有化部署，代码与数据都在你自己的环境里。"]
    ],
    openSourceLinks: [["源码仓库", "https://github.com/ZebraOps/zebraops"], ["系统文档", "/docs.html"], ["联系团队", "#contact"]],
    servicesEyebrow: "PROFESSIONAL SERVICES · 商业服务",
    servicesTitle: <>需要的不只是代码，<br/>而是把 AI 真正用起来。</>,
    servicesDesc: "开源给你能力，专业服务帮你落地。基于 12 年一线 SRE 经验，提供从架构评估到私有化交付的端到端支持。",
    services: [
      ["技术咨询", "CONSULTING", "SRE 体系建设、架构评估、AI 运维方案设计，按项目或人天。"],
      ["定制开发", "CUSTOMIZATION", "插件、功能模块、业务系统集成与 AI 能力适配，按需求报价。"],
      ["私有化部署", "DEPLOYMENT", "环境安装、配置、数据接入、迁移上线，全流程交付。"],
      ["持续支持", "SUPPORT", "技术支持、版本维护、运维优化，按年订阅。"]
    ],
    servicesCta: "预约技术交流",
    closingTag: "MAKE OPERATIONS INTELLIGENT",
    closingTitle: <>复杂留给系统。<br/><em>清晰交给团队。</em></>,
    closingDesc: "用 ZebraOps 构建更主动、更可靠、更高效的智能运维体系。",
    contact: "预约产品交流", footerLine: "黑白分明，运维有道。",
    footerDesc: "AI-Native Intelligent Operations Platform.",
    footerProduct: "产品", footerResources: "资源", footerAbout: "了解 ZebraOps",
    footerItems: ["产品能力", "开源", "专业服务"],
    footerResourceItems: ["系统文档", "技术架构", "品牌规范"],
    footerAboutItems: ["关于我们", "预约交流"],
    footerCopy: "© 2026 ZebraOps. All rights reserved.",
    menu: "菜单"
  },
  en: {
    nav: ["Capabilities", "Architecture", "Open Source", "Services", "Brand"], docsNav: "Docs",
    login: "Talk to us", heroTag: "OPEN SOURCE · AI-NATIVE OPERATIONS",
    heroTitle: <>Distinctive Clarity,<br/><em>Masterful Operations.</em></>,
    heroDesc: "An open-source project for the next generation of intelligent operations. Open core capabilities, a connected community, and professional architecture consulting, custom development and private deployment for enterprises.",
    primary: "Explore ZebraOps", secondary: "Discover capabilities",
    metrics: [["Unified observability", "METRICS · LOGS · TRACES"], ["AI-driven", "INSIGHT · DECISION · ACTION"], ["Closed-loop automation", "DETECT · DIAGNOSE · RESOLVE"], ["Auditable replay", "AUTHORIZE · VERIFY · REPLAY"]],
    capabilityEyebrow: "ONE PLATFORM. CLEAR OPERATIONS.",
    capabilityTitle: <>See the whole picture.<br/>Act with confidence.</>,
    capabilityDesc: "Connect monitoring, alerting, analysis and execution — moving teams from reactive response to proactive operations.",
    features: [
      ["01", "Unified Entry & Audit", "Every request passes one gateway — identity, permission, access logs and replay in one place.", "统一入口与审计", "所有请求只经网关：身份、权限、访问日志、调用链回放，一处判定一处留痕。", Activity],
      ["02", "Release & Change Governance", "Build, deploy, approval and rollback are recorded end to end — every change traces back to a person and a version.", "发布与变更治理", "构建、部署、审批、回滚全链路留痕；每一次变更都能追到人、追到版本。", Radar],
      ["03", "AI Root Cause Analysis", "Connect topology, changes and historical knowledge to identify root causes.", "AI 根因分析", "结合拓扑、变更与历史知识，辅助定位故障根因与影响范围。", BrainCircuit],
      ["04", "AI Operations Copilot", "Ask in natural language and get traceable operational insights.", "智能运维助手", "用自然语言理解系统状态、查询知识，并获得可追溯的分析建议。", Bot],
      ["05", "Automation & Runbooks", "Turn recommendations into governed, repeatable workflows.", "自动化执行", "将诊断建议转化为标准化 Runbook，在权限与审批边界内安全执行。", Workflow],
      ["06", "Assets & Topology", "Understand relationships across infrastructure, applications and services.", "资产与拓扑", "关联基础设施、应用与业务依赖，理解故障背后的真实关系。", Network]
    ],
    shotsEyebrow: "THE PRODUCT, NOT A MOCKUP",
    shotsTitle: "Real screens from a running system.",
    shotsDesc: "Every image below is a screenshot of the platform actually running — not a design comp: deploy records, projects and repos, identity and access.",
    shots: [
      ["Publishing · Deploy tasks", "Every deploy is recorded server-side: who started it, who approved it, the verification result and the rollback point. Tasks can fail; they never disappear.", "/shots/tasks.jpg", "DEPLOY TASKS"],
      ["Publishing · Projects", "Projects, repositories and languages registered in one place, with apps and deploys hanging off the same project.", "/shots/projects.jpg", "PROJECTS"],
      ["Org · Users", "Users, departments, roles and permissions share one source of truth; menu and button visibility follow the same model.", "/shots/users.jpg", "ACCESS CONTROL"]
    ],
    aiTag: "THE INTELLIGENCE LAYER",
    aiTitle: <>Beyond alerting.<br/><em>AI for operational decisions.</em></>,
    aiDesc: "ZebraOps connects operational data, domain knowledge and intelligent agents into a workflow that senses, understands and acts. AI does more than answer questions — it helps move incidents toward resolution.",
    aiPoints: ["Understand context, not isolated alerts", "Reason with knowledge bases and historical experience", "Explain recommendations; govern and audit execution"],
    consoleLabel: "ZEBRAOPS / AI OPERATIONS CONSOLE",
    consoleStatus: "SYSTEM NOMINAL",
    consolePrompt: "Analyze anomalies in production-cluster",
    consoleAnswer: "3 related events detected. Based on the latest deployment and service dependencies, upstream connection pool exhaustion at the API Gateway is the primary risk.",
    consoleAction: "Recommendation: inspect pool settings and run a read-only diagnostic runbook.",
    confidence: "Confidence", ready: "AWAITING APPROVAL", runbook: "View diagnostic steps",
    mockupNote: "Illustrative · not live data",
    architectureEyebrow: "FROM SIGNAL TO ACTION",
    architectureTitle: "Every step, connected and traceable.",
    architectureDesc: "A unified data foundation connects observability, AI analysis and automated execution into one operational loop.",
    stages: [["01", "COLLECT", "Data Ingestion", "Metrics · Logs · Traces · Events", Layers3], ["02", "UNDERSTAND", "Intelligence", "Correlation · Knowledge · Topology", BrainCircuit], ["03", "DECIDE", "Decision Support", "Analysis · Reasoning · Recommendations", Sparkles], ["04", "ACT", "Automation", "Runbooks · Approval · Audit", Zap]],
    useEyebrow: "BUILT FOR MODERN OPERATIONS",
    useTitle: "One platform for complex environments.",
    useDesc: "Understand the health of your technology stack, from infrastructure to cloud-native applications.",
    useCases: [["Cloud Native & Kubernetes", "See clusters, workloads and service dependencies.", Cloud], ["Infrastructure & Hosts", "Manage hosts, networks, resources and runtime health.", Gauge], ["Databases & Middleware", "Correlate key component metrics, logs and performance.", Database], ["Enterprise Applications", "Connect technical incidents with business impact.", ShieldCheck]],
    brandEyebrow: "BRAND / STORY",
    brandTitle: <>Why we build this.</>,
    brandDesc: "One operations engineer's twelve years — and an idea about the next generation of operations.",
    storyLead: "From desktop support to development to SRE, twelve years have walked through nearly every stage of IT operations. I've seen too many 3am alerts, dashboards scattered across platforms, repetitive tasks, and teams forever racing against complexity.",
    storyChapters: [
      { num: "01", kicker: "THE START", title: "Twelve years on the front line", body: "From fixing PCs and networks, to development, to SRE. Twelve years that walked through nearly every stage of IT operations." },
      { num: "02", kicker: "THE QUESTION", title: "What comes next for operations?", body: "More monitoring, yet root cause stays elusive; more alerts, yet we drown in noise. AI shouldn't just bolt a chat window onto a platform — it should enter the core of operations." },
      { num: "03", kicker: "THE NAME", title: "Why \"Zebra\"", body: "Born in 1990, the year of the horse. The horse stands for strength and momentum; the zebra expresses something fuller — black and white, sharply divided yet naturally fused. Order within complexity, clarity within noise." }
    ],
    storyQuote: "Complex systems need clear order. Massive information needs accurate judgement. Automated execution needs explicit boundaries.",
    brandMissionLabel: "MISSION",
    brandMission: "Make AI the next generation of operational productivity.",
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
      "Technology should make the complex simple — not the simple complex.",
      "AI should help people, not add more noise.",
      "Good operations means a system that stays clear, stable and controllable."
    ],
    openSourceEyebrow: "OPEN SOURCE",
    openSourceTitle: <>Open is the capability.<br/>Shared is the ecosystem.</>,
    openSourceDesc: "ZebraOps' core is fully open source (Apache-2.0): permissions, gateway, release, knowledge base, alerting, scheduling and the AI tool surface. Self-host, extend, redistribute — we create value through professional services, not by locking capability behind a license.",
    openSourceItems: [
      ["Open core", "Core / Integration / AI Engine all open, under Apache-2.0."],
      ["Community", "Source repo, documentation and a one-command demo — ready to run and contribute."],
      ["Own it", "Private deployment: your code and data stay in your own environment."]
    ],
    openSourceLinks: [["Source (GitHub)", "https://github.com/ZebraOps/zebraops"], ["Documentation", "/docs.html"], ["Talk to us", "#contact"]],
    servicesEyebrow: "PROFESSIONAL SERVICES",
    servicesTitle: <>More than code —<br/>making AI actually work.</>,
    servicesDesc: "Open source gives you the capability; professional services make it land. Backed by 12 years of hands-on SRE, end to end from architecture assessment to private delivery.",
    services: [
      ["Consulting", "CONSULTING", "SRE system build-out, architecture assessment, AI-ops solution design. Per project or per day."],
      ["Customization", "CUSTOMIZATION", "Plugins, modules, system integration and AI capability adaptation. Quoted per scope."],
      ["Deployment", "DEPLOYMENT", "Environment setup, configuration, data onboarding, migration and go-live, delivered end to end."],
      ["Support", "SUPPORT", "Technical support, version maintenance, operations tuning. Annual subscription."]
    ],
    servicesCta: "Book a technical call",
    closingTag: "MAKE OPERATIONS INTELLIGENT",
    closingTitle: <>Let systems handle complexity.<br/><em>Give teams clarity.</em></>,
    closingDesc: "Build more proactive, reliable and efficient operations with ZebraOps.",
    contact: "Talk to our team", footerLine: "Distinctive Clarity, Masterful Operations.",
    footerDesc: "AI-Native Intelligent Operations Platform.",
    footerProduct: "Product", footerResources: "Resources", footerAbout: "ZebraOps",
    footerItems: ["Capabilities", "Open Source", "Services"],
    footerResourceItems: ["Documentation", "Architecture", "Brand"],
    footerAboutItems: ["About", "Talk to us"],
    footerCopy: "© 2026 ZebraOps. All rights reserved.",
    menu: "Menu"
  }
};

function ZebraMark() {
  return <img className="zebra-mark" src="/brand/symbol-on-dark.png" alt="" aria-hidden="true"/>;
}
function Logo({ light = false }) {
  return <a className="brand" href="#top" aria-label="ZebraOps home">
    {light
      ? <><span className="brand-mark" aria-hidden="true"/><img className="brand-word" src="/brand/wordmark-on-dark.png" alt="ZebraOps"/></>
      : <img className="brand-logo" src="/brand/logo-on-light.png" alt="ZebraOps"/>}
  </a>;
}
function SectionLabel({ children, light = false }) {
  return <div className={`section-label ${light ? "on-dark" : ""}`}><span className="label-dot"/>{children}</div>;
}
function DashboardMock({ t }) {
  return <div className="dashboard-shell">
    <div className="dash-top">
      <div className="dash-brand"><ZebraMark/> <b>ZebraOps</b><span>/</span><small>OVERVIEW</small></div>
      <div className="dash-live"><i/> LIVE SYSTEM</div>
    </div>
    <div className="dash-body">
      <aside className="dash-side">
        {[Activity, Radar, Network, BrainCircuit, Terminal].map((I, i) => <div className={`side-icon ${i===0?"selected":""}`} key={i}><I size={15}/></div>)}
        <div className="side-bottom"><Command size={15}/></div>
      </aside>
      <div className="dash-content">
        <div className="dash-heading"><div><small>MONITORING / OVERVIEW</small><h3>System Overview</h3></div><span className="range-pill">Last 24 hours <ChevronDown size={12}/></span></div>
        <div className="stat-grid">
          {[["Service health","99.98%","+0.04%"],["Active incidents","03","−12.5%"],["AI insights","128","+18.2%"]].map((s,i)=><div className="stat-card" key={s[0]}><small>{s[0]}</small><strong>{s[1]}</strong><span className={i===1?"muted":"positive"}>{s[2]} <span>vs last period</span></span></div>)}
        </div>
        <div className="dash-lower">
          <div className="chart-card"><div className="chart-head"><b>Infrastructure signals</b><small>LIVE TELEMETRY</small></div><div className="chart-legend"><span><i/>CPU</span><span><i/>MEMORY</span><span><i/>LATENCY</span></div>
            <svg viewBox="0 0 520 145" className="chart" role="img" aria-label="Infrastructure signal line chart">
              {[20,55,90,125].map(y=><line key={y} x1="0" x2="520" y1={y} y2={y} stroke="#292929" strokeDasharray="3 5"/>)}
              <path d="M0 92 C25 86 35 96 55 82 S90 65 112 75 S145 102 165 83 S198 67 218 73 S250 48 275 63 S310 82 330 66 S365 75 385 48 S420 53 440 39 S480 58 520 30" fill="none" stroke="#fff" strokeWidth="2"/>
              <path d="M0 110 C35 102 45 113 70 104 S110 92 135 99 S175 111 200 96 S240 88 260 96 S300 83 330 91 S365 88 390 77 S430 84 455 70 S495 78 520 64" fill="none" stroke="#777" strokeWidth="1.5"/>
              <path d="M0 123 C45 120 65 126 90 116 S135 119 160 112 S200 121 225 110 S270 114 295 106 S340 116 365 101 S410 108 435 98 S480 104 520 90" fill="none" stroke="#4a4a4a" strokeWidth="1.5"/>
            </svg>
            <div className="chart-axis"><span>09:00</span><span>12:00</span><span>15:00</span><span>18:00</span><span>21:00</span></div>
          </div>
          <div className="incident-card"><div className="chart-head"><b>AI incident insights</b><Sparkles size={13}/></div>
            <div className="incident-item"><span className="incident-mark">!</span><div><b>API latency increased</b><small>Production · 2 min ago</small></div><ArrowUpRight size={13}/></div>
            <div className="incident-item"><span className="incident-mark dim">↗</span><div><b>Memory usage anomaly</b><small>Compute · 8 min ago</small></div><ArrowUpRight size={13}/></div>
            <div className="incident-footer"><span/><small>AI correlation completed</small></div>
          </div>
        </div>
      </div>
    </div>
    <div className="dash-foot"><span><i/> All systems operational</span><span>LAST SYNC 2 SECONDS AGO</span></div>
  </div>;
}

function App() {
  const [lang, setLang] = useState("zh");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = copy[lang];
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const navIds = ["capabilities", "architecture", "opensource", "services", "brand"];
  const scrollTo = id => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); };
  return <div className={lang === "zh" ? "app lang-zh" : "app lang-en"} id="top">
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-wrap">
        <Logo light/>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {t.nav.map((n,i)=><button key={n} onClick={()=>scrollTo(navIds[i])}>{n}</button>)}
          <a className="nav-doc" href="/docs.html">{t.docsNav}</a>
          <button className="mobile-contact" onClick={()=>scrollTo("contact")}>{t.login}<ArrowUpRight size={14}/></button>
        </nav>
        <div className="nav-actions">
          <button className="lang-switch" onClick={()=>setLang(lang==="zh"?"en":"zh")} aria-label="Switch language"><span className={lang==="zh"?"active":""}>中</span><i>/</i><span className={lang==="en"?"active":""}>EN</span></button>
          <button className="nav-cta" onClick={()=>scrollTo("contact")}>{t.login}<ArrowUpRight size={14}/></button>
          <button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen?<X/>:<Menu/>}</button>
        </div>
      </div>
    </header>

    <main>
      <section className="hero dark-section" id="hero">
        <div className="hero-grid-bg"/>
        <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
        <div className="hero-content page-width">
          <div className="hero-copy">
            <SectionLabel light>{t.heroTag}</SectionLabel>
            <h1>{t.heroTitle}</h1>
            <p className="hero-desc">{t.heroDesc}</p>
            <div className="hero-buttons">
              <button className="button button-white" onClick={()=>scrollTo("capabilities")}>{t.primary}<ArrowUpRight size={16}/></button>
              <button className="button button-ghost" onClick={()=>scrollTo("architecture")}>{t.secondary}<ArrowDownRight size={16}/></button>
            </div>
            <div className="hero-meta"><span><i/> INTELLIGENCE, ENGINEERED.</span><span>01 — 04</span></div>
          </div>
          <div className="hero-visual">
            <div className="visual-glow"/>
            <div className="visual-caption"><span>OPERATIONAL INTELLIGENCE</span><span>FIG. 001</span></div>
            <div className="visual-core">
              <div className="core-ring ring-a"/><div className="core-ring ring-b"/><div className="core-ring ring-c"/>
              <div className="core-center"><ZebraMark/><span>AI</span></div>
              <div className="orbit-node node-a"><Activity size={15}/></div><div className="orbit-node node-b"><Database size={15}/></div><div className="orbit-node node-c"><Network size={15}/></div><div className="orbit-node node-d"><Zap size={15}/></div>
              <div className="orbit-line line-a"/><div className="orbit-line line-b"/>
            </div>
            <div className="visual-bottom"><span>PERCEIVE</span><span>THINK</span><span>ACT</span><span>VERIFY</span></div>
          </div>
        </div>
        <div className="hero-bottom page-width">
          {t.metrics.map((m,i)=><div className="hero-metric" key={m[1]}><span className="metric-num">0{i+1}</span><div><b>{m[0]}</b><small>{m[1]}</small></div><ArrowUpRight size={14}/></div>)}
        </div>
      </section>

      <section className="capabilities section-light" id="capabilities">
        <div className="page-width">
          <div className="section-heading split-heading">
            <div><SectionLabel>{t.capabilityEyebrow}</SectionLabel><h2>{t.capabilityTitle}</h2></div>
            <p>{t.capabilityDesc}</p>
          </div>
          <div className="feature-grid">
            {t.features.map((f,i)=>{const Icon=f[5];return <article className="feature-card" key={f[0]}>
              <div className="feature-top"><span>{f[0]}</span><div className="feature-icon"><Icon size={19} strokeWidth={1.5}/></div></div>
              <h3>{f[1]}</h3><p>{f[2]}</p>
              <div className="feature-foot"><span>{f[3]}</span></div>
            </article>})}
          </div>
        </div>
      </section>

      <section className="shots section-light" id="screens">
        <div className="page-width">
          <div className="section-heading split-heading">
            <div><SectionLabel>{t.shotsEyebrow}</SectionLabel><h2>{t.shotsTitle}</h2></div>
            <p>{t.shotsDesc}</p>
          </div>
          <div className="shot-list">
            {t.shots.map(([title, desc, src, tag], i) => (
              <figure className={`shot ${i === 0 ? "shot-lead" : ""}`} key={src}>
                <div className="shot-chrome">
                  <span className="shot-dots"><i/><i/><i/></span>
                  <span className="shot-url">zebraops.local</span>
                  <span className="shot-tag">{tag}</span>
                </div>
                <img src={src} alt={title} loading="lazy"/>
                <figcaption>
                  <div className="shot-caption-top"><span className="shot-num">0{i + 1}</span><h3>{title}</h3></div>
                  <p>{desc}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="ai-section dark-section" id="about">
        <div className="page-width ai-layout">
          <div className="ai-copy">
            <SectionLabel light>{t.aiTag}</SectionLabel>
            <h2>{t.aiTitle}</h2><p>{t.aiDesc}</p>
            <ul>{t.aiPoints.map(x=><li key={x}><Check size={15}/>{x}</li>)}</ul>
            <a className="text-link" href="#architecture">{t.secondary}<ArrowUpRight size={15}/></a>
          </div>
          <div className="console-wrap">
            <div className="console-top"><div className="console-title"><span className="console-logo"><ZebraMark/></span><div><b>{t.consoleLabel}</b><small>AGENT SESSION / 000184</small></div></div><span className="console-mockup-note">{t.mockupNote}</span><span className="console-status"><i/>{t.consoleStatus}</span></div>
            <div className="console-content">
              <div className="console-user"><span className="prompt-icon"><Terminal size={14}/></span><div><small>YOU ASKED</small><p>{t.consolePrompt}</p></div></div>
              <div className="console-ai"><div className="ai-avatar"><Sparkles size={16}/></div><div className="ai-response"><small>ZEBRA AI <span>· ANALYSIS COMPLETE</span></small><p>{t.consoleAnswer}</p><div className="response-action"><span><CircleDot size={13}/>{t.consoleAction}</span></div></div></div>
              <div className="console-confidence"><span>{t.confidence}</span><div className="confidence-bar"><i/></div><b>94%</b></div>
            </div>
            <div className="console-bottom"><span><i/>{t.ready}</span><button onClick={()=>scrollTo("contact")}>{t.runbook}<ArrowUpRight size={13}/></button></div>
            <div className="console-index">AI / 01</div>
          </div>
        </div>
      </section>

      <section className="architecture section-light" id="architecture">
        <div className="page-width">
          <div className="section-heading architecture-heading"><div><SectionLabel>{t.architectureEyebrow}</SectionLabel><h2>{t.architectureTitle}</h2></div><p>{t.architectureDesc}</p></div>
          <div className="flow-line">
            {t.stages.map((s,i)=>{const Icon=s[4];return <div className="flow-step" key={s[0]}>
              <div className="flow-top"><span>{s[0]}</span><div className="flow-icon"><Icon size={20} strokeWidth={1.5}/></div></div>
              <small>{s[1]}</small><h3>{s[2]}</h3><p>{s[3]}</p>
              {i!==3&&<div className="flow-connector"><span/><ArrowRight size={14}/></div>}
            </div>})}
          </div>
          <div className="architecture-note"><span><i/> ONE CONTINUOUS OPERATIONAL LOOP</span><span>DATA → INTELLIGENCE → ACTION</span></div>
        </div>
      </section>

      <section className="solutions section-gray" id="solutions">
        <div className="page-width">
          <div className="section-heading solutions-heading"><div><SectionLabel>{t.useEyebrow}</SectionLabel><h2>{t.useTitle}</h2></div><p>{t.useDesc}</p></div>
          <div className="use-grid">{t.useCases.map((u,i)=>{const Icon=u[2];return <div className="use-card" key={u[0]}><div className="use-number">0{i+1}</div><div className="use-icon"><Icon size={20} strokeWidth={1.5}/></div><h3>{u[0]}</h3><p>{u[1]}</p><ArrowUpRight className="use-arrow" size={16}/></div>})}</div>
        </div>
      </section>

      <section className="brand section-light" id="brand">
        <div className="page-width">
          <div className="section-heading split-heading">
            <div><SectionLabel>{t.brandEyebrow}</SectionLabel><h2>{t.brandTitle}</h2></div>
            <p>{t.brandDesc}</p>
          </div>

          <p className="story-lead">{t.storyLead}</p>
          <div className="story-grid">
            {t.storyChapters.map((c) => (
              <article className="story-card" key={c.num}>
                <div className="story-top"><span className="story-num">{c.num}</span><span className="story-kicker">{c.kicker}</span></div>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
          <blockquote className="story-quote">{t.storyQuote}</blockquote>

          <div className="brand-grid">
            <div className="brand-statement">
              <div className="brand-k">{t.brandMissionLabel}</div>
              <p className="brand-mission">{t.brandMission}</p>
              <div className="brand-k">{t.brandVisionLabel}</div>
              <p className="brand-vision">{t.brandVision}</p>
            </div>
            <div className="brand-side">
              <div className="brand-k">{t.brandVPLabel}</div>
              <p className="brand-vp">{t.brandVP}</p>
            </div>
          </div>

          <div className="brand-values">
            <div className="brand-k">{t.brandValuesLabel}</div>
            <div className="values-grid">
              {t.brandValues.map(([en, zh, desc], i) => (
                <div className="value" key={en}>
                  <span className="value-num">0{i + 1}</span>
                  <h3>{en}</h3>
                  <span className="value-zh">{zh}</span>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="beliefs">
            <div className="brand-k">{t.beliefsTitle}</div>
            <div className="beliefs-grid">
              {t.beliefs.map((b, i) => (
                <div className="belief" key={i}><span className="belief-num">0{i + 1}</span><p>{b}</p></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="opensource dark-section" id="opensource">
        <div className="page-width os-layout">
          <div className="os-copy">
            <SectionLabel light>{t.openSourceEyebrow}</SectionLabel>
            <h2>{t.openSourceTitle}</h2>
            <p>{t.openSourceDesc}</p>
            <div className="os-links">
              {t.openSourceLinks.map(([label, href]) => (
                <a className="button button-ghost" key={label} href={href}>{label}<ArrowUpRight size={15}/></a>
              ))}
            </div>
          </div>
          <div className="os-items">
            {t.openSourceItems.map(([title, desc], i) => (
              <div className="os-item" key={title}>
                <span className="os-num">0{i + 1}</span>
                <div><h3>{title}</h3><p>{desc}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="services section-light" id="services">
        <div className="page-width">
          <div className="section-heading split-heading">
            <div><SectionLabel>{t.servicesEyebrow}</SectionLabel><h2>{t.servicesTitle}</h2></div>
            <p>{t.servicesDesc}</p>
          </div>
          <div className="services-grid">
            {t.services.map(([title, kicker, desc], i) => (
              <article className="service-card" key={title}>
                <div className="service-top"><span className="service-num">0{i + 1}</span><span className="service-kicker">{kicker}</span></div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
          <div className="services-cta">
            <a className="button button-white" href="mailto:iamnumachen@gmail.com">{t.servicesCta}<ArrowUpRight size={16}/></a>
          </div>
        </div>
      </section>

      <section className="closing dark-section" id="contact">
        <div className="closing-grid"/>
        <div className="page-width closing-inner">
          <SectionLabel light>{t.closingTag}</SectionLabel>
          <h2>{t.closingTitle}</h2><p>{t.closingDesc}</p>
          <a className="button button-white" href="mailto:iamnumachen@gmail.com">{t.contact}<ArrowUpRight size={16}/></a>
          <a className="closing-mail" href="mailto:iamnumachen@gmail.com">iamnumachen@gmail.com</a>
          <div className="closing-mark"><ZebraMark/></div>
        </div>
      </section>
    </main>

    <footer className="footer">
      <div className="page-width">
        <div className="footer-main">
          <div className="footer-brand"><Logo/><p>{t.footerDesc}</p><div className="footer-slogan">{t.footerLine}</div></div>
          <div className="footer-col"><b>{t.footerProduct}</b>
            <a href="#capabilities">{t.footerItems[0]}</a>
            <a href="#opensource">{t.footerItems[1]}</a>
            <a href="#services">{t.footerItems[2]}</a>
          </div>
          <div className="footer-col"><b>{t.footerResources}</b>
            <a href="/docs.html">{t.footerResourceItems[0]}</a>
            <a href="#architecture">{t.footerResourceItems[1]}</a>
            <a href="/logo/README-品牌规范.md">{t.footerResourceItems[2]}</a>
          </div>
          <div className="footer-col"><b>{t.footerAbout}</b>
            <a href="#about">{t.footerAboutItems[0]}</a>
            <a href="#contact">{t.footerAboutItems[1]}</a>
          </div>
        </div>
        <div className="footer-bottom"><span>{t.footerCopy}</span><span>BUILT FOR CLARITY <span className="footer-cross">✳</span></span></div>
      </div>
    </footer>
  </div>;
}

createRoot(document.getElementById("root")).render(<App/>);