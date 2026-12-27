import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import "./style.css";
import "./services.css";
import { SiteHeader } from "./site-header.jsx";
import { SiteFooter } from "./site-footer.jsx";
import { useLang } from "./lang.js";

const servicesCopy = {
  zh: {
    titleTag: "技术服务与商业支持 — ZebraOps",
    metaDesc: "ZebraOps Open Core 商业支持与技术服务目录：由核心作者（斑马运维）亲自交付的架构咨询、内网 RAG 与本地模型部署、私有化交付与定制开发。",
    eyebrow: "OPEN CORE · PROFESSIONAL SERVICES",
    heroTitle: "商业支持与技术服务",
    heroDesc: "ZebraOps 核心代码遵循 Apache-2.0 协议永久开源免费使用。为了支持项目长期演进，并帮助研发与运维团队更低成本地落地可控 AI 运维与云原生能力，由拥有 10 年+ 一线 SRE 与全栈开发经验的核心作者（斑马运维）亲自提供务实、透明的专业交付服务。",
    meta: [
      ["开源模式", "Apache-2.0 核心永久免费"],
      ["交付主体", "核心作者亲自评估与实施"],
      ["适用团队", "20–200 人研发与运维团队"]
    ],
    overviewEyebrow: "SERVICE CATALOG · 服务一览",
    overviewTitle: "六类标准化技术服务",
    overviewDesc: "开源给你完整能力与确定性架构，专业服务帮你结合真实业务与内网环境真正跑通上线。",
    cols: ["服务项", "核心交付内容", "计费方式", "典型周期"],
    rows: [
      ["SRE 架构咨询", "运维体系评估、架构设计、技术选型、可观测 / 告警 / 自动化方案与阿里云降本", "按次或按项目", "1–4 周"],
      ["AI 运维与 MCP 咨询", "AI Agent 适用边界、MCP 工具面收敛与审批护栏评审、内网 RAG 与本地模型选型", "按次或按项目", "1–4 周"],
      ["ZebraOps 私有化部署", "内网环境安装、建库迁移、飞书 / 企微对接、上线验收与运维交接培训", "按项目", "1–3 周"],
      ["ZebraOps 定制开发", "专属插件、MCP 工具封装、现有 CMDB / 监控 / 告警系统与 SSO 深度集成", "按需求报价", "视范围"],
      ["企业技术支持", "工作日故障协助、版本升级评审、疑难排查与最佳实践答疑", "年度订阅", "年度"],
      ["运维体系从 0 到 1 建设", "监控、告警、CI/CD、知识库与 SRE 流程整体落地（含 ZebraOps 部署）", "按项目", "4 周+"]
    ],
    delivEyebrow: "DELIVERABLES · 交付明细",
    delivTitle: "每一项服务，都有明确可验收的交付物",
    delivDesc: "拒绝空泛 PPT 建议——所有服务均交付可运行的配置、代码、架构清单或验收报告。",
    cards: [
      {
        num: "01", tag: "1–4 周", title: "SRE 架构咨询",
        items: [
          "现状评估报告（监控 / 告警 / 发布 / 值班 / 云资源成本）",
          "目标架构设计与分阶段可落地演进路线",
          "可观测栈（VictoriaMetrics / Prometheus / Grafana）、告警治理与自动化选型建议"
        ]
      },
      {
        num: "02", tag: "1–4 周", title: "AI 运维与 MCP 治理咨询",
        items: [
          "界定 AI 在运维场景的安全边界（只读问答 vs 受审批写操作）",
          "内网 RAG 知识库与本地大模型（Ollama / llama.cpp）方案选型与评测",
          "将内部业务 API 收敛为类型化 MCP 工具面与验证规则的设计评审"
        ]
      },
      {
        num: "03", tag: "1–3 周", title: "ZebraOps 私有化部署",
        items: [
          "按客户内网环境定制部署清单（主机 / PG / Redis / 反向代理 / 模型接入）",
          "完成全套服务部署、数据库迁移、RBAC 初始化与备份恢复演练",
          "逐项验收报告（健康检查、越权校验、告警/发布/知识库/审批闭环）与管理员培训"
        ]
      },
      {
        num: "04", tag: "按需求", title: "定制开发与系统集成",
        items: [
          "需求拆解、接口契约与权限点设计，确保纳入统一网关与审计链路",
          "对接企业现有飞书 / 企微 / 钉钉审批、SSO 登录或内部 CMDB / 监控系统",
          "交付源码、自动化测试用例与维护文档"
        ]
      },
      {
        num: "05", tag: "年度", title: "企业年度技术支持",
        items: [
          "工作日分级响应（P0 严重故障 ≤ 1 小时首次响应）与排障协助",
          "ZebraOps 跨版本升级方案评审与迁移协助",
          "定期巡检建议、容量评估与生产最佳实践答疑"
        ]
      },
      {
        num: "06", tag: "4 周+", title: "中小团队运维体系建设",
        items: [
          "打通 GitLab / Jenkins / Harbor / K8s 标准化 CI/CD 发布流水线",
          "搭建全栈监控、日志收集、告警降噪路由与值班排班体系",
          "沉淀可执行的 SRE 规范手册与内网 SOP 知识库"
        ]
      }
    ],
    slaEyebrow: "SLA & BOUNDARIES · 响应与边界",
    slaTitle: "服务响应标准与合作前提",
    slaDesc: "把规则、响应时间和边界提前讲清楚，合作才省心。",
    slaBoxTitle: "年度支持响应目标（工作日）",
    slas: [
      ["P0 严重", "平台整体不可用或存在数据丢失风险", "≤ 1 小时响应"],
      ["P1 高", "核心功能不可用（发布 / 告警中断），有绕过", "≤ 4 小时响应"],
      ["P2 中", "局部功能异常，不影响主业务链路", "≤ 1 工作日"],
      ["P3 低", "日常用法咨询、架构优化建议", "≤ 2 工作日"]
    ],
    slaNote: "P0 可按合同协商 7×24 保障；具体 SLA 条款以双方签署的服务协议为准。",
    boundaryTitle: "交付模式与明确边界",
    boundaries: [
      "所有私有化部署均在客户自有内网/云环境交付，凭据遵循最小权限原则。",
      "生产变更严格遵循备份先行、DryRun 与审批窗口机制，保留明确回滚路径。",
      "报价不含现场差旅、第三方商业软件许可、云基础设施资源及商业大模型 API 额度。",
      "客户环境底层故障、第三方云故障或客户自行魔改导致的异常不在免费 SLA 范围内。",
      "本页为公开服务范围说明，具体交付清单、验收标准与知识产权以双方确认协议为准。"
    ],
    procEyebrow: "HOW WE WORK · 合作流程",
    procTitle: "三步启动，透明推进",
    procDesc: "先聊清楚问题值不值得做、能不能做好，再谈报价与排期。",
    steps: [
      { num: "STEP 01", title: "15 分钟免费需求对齐", desc: "说明你的团队规模、现有技术栈、最痛的运维/AI 卡点与期望上线时间，先判断是否适合用 ZebraOps 或轻量方案解决。" },
      { num: "STEP 02", title: "书面范围与透明报价", desc: "输出清晰的交付物清单、里程碑周期、验收项与一口价/分期报价，边界明确，无隐形收费。" },
      { num: "STEP 03", title: "里程碑实施与验收交接", desc: "按阶段交付部署、源码与操作手册，逐项跑通验收清单并完成团队交接后结项。" }
    ],
    contactTitle: "准备聊一聊你的具体场景？",
    contactDesc: "发送邮件简要描述你的技术栈与需求，或关注微信公众号「名笔记」（作者：斑马运维）后台回复【咨询】直接对接。",
    emailBtn: "发送邮件咨询",
    copyEmail: "复制邮箱",
    copyWechat: "复制公众号 mingnotes",
    copied: "已复制"
  },
  en: {
    titleTag: "Commercial Support & Services — ZebraOps",
    metaDesc: "ZebraOps Open Core professional services delivered directly by the core maintainer: SRE consulting, governed AI/MCP architecture, private deployment and custom integrations.",
    eyebrow: "OPEN CORE · PROFESSIONAL SERVICES",
    heroTitle: "Commercial Support & Services",
    heroDesc: "ZebraOps core capabilities are permanently open-source under Apache-2.0. To sustain long-term development and help engineering teams adopt governed AIOps faster, the core maintainer (10+ years front-line SRE & full-stack engineer) provides transparent, hands-on consulting and private delivery.",
    meta: [
      ["Open Core", "Apache-2.0 core, free forever"],
      ["Delivery", "Direct by the core maintainer"],
      ["Best Fit", "Engineering teams of 20–200"]
    ],
    overviewEyebrow: "SERVICE CATALOG",
    overviewTitle: "Six Standardized Technical Services",
    overviewDesc: "Open source gives you deterministic architecture; professional services make it run cleanly inside your real environment.",
    cols: ["Service", "Scope & Deliverables", "Billing", "Typical Timeline"],
    rows: [
      ["SRE Architecture Consulting", "Operations audit, observability/alerting/automation architecture and cloud cost optimization", "Per session / project", "1–4 weeks"],
      ["AI Ops & MCP Governance", "AI boundaries, MCP tool surface design, approval guardrails, internal RAG & local LLM setup", "Per session / project", "1–4 weeks"],
      ["ZebraOps Private Deployment", "Self-hosted installation, DB migration, IM/SSO integration, acceptance verification & handover", "Per project", "1–3 weeks"],
      ["Custom Integrations", "Custom plugins, MCP tool wrappers, CMDB / monitoring / approval workflow integrations", "Scoped quote", "Varies"],
      ["Annual Support Subscription", "Business-day troubleshooting, upgrade reviews and production best-practice guidance", "Annual", "12 months"],
      ["End-to-End Ops Foundation", "CI/CD pipelines, monitoring, alerting, knowledge base and SRE workflows from scratch", "Per project", "4+ weeks"]
    ],
    delivEyebrow: "DELIVERABLES",
    delivTitle: "Concrete, Verifiable Deliverables",
    delivDesc: "No slide-deck fluff — every engagement ends with working configs, tested code, runbooks or a signed-off acceptance report.",
    cards: [
      {
        num: "01", tag: "1–4 wks", title: "SRE Architecture Consulting",
        items: [
          "Current-state audit covering monitoring, alerting, releases, on-call and cloud spend",
          "Target architecture with a phased, realistic implementation roadmap",
          "Stack selection for observability (VictoriaMetrics / Prometheus / Grafana), alerting and automation"
        ]
      },
      {
        num: "02", tag: "1–4 wks", title: "AI Ops & MCP Governance",
        items: [
          "Clear safety boundaries between read-only Q&A and human-approved write operations",
          "Internal RAG knowledge base & local LLM (Ollama / llama.cpp) architecture and eval design",
          "Review of converging internal APIs into typed MCP tools with post-write verification rules"
        ]
      },
      {
        num: "03", tag: "1–3 wks", title: "Private Deployment",
        items: [
          "Environment checklist tailored to your hosts, PostgreSQL, Redis, reverse proxy and models",
          "Full installation, migrations, RBAC initialization and backup/restore drill",
          "Itemized acceptance report (health, RBAC, alert/release/RAG/approval flows) & admin training"
        ]
      },
      {
        num: "04", tag: "Scoped", title: "Custom Development",
        items: [
          "Contract and permission-point design integrated into the unified gateway and audit trail",
          "Connectors for Feishu / WeCom / DingTalk approvals, SSO, CMDB or existing monitors",
          "Source code, automated verification tests and maintenance documentation"
        ]
      },
      {
        num: "05", tag: "Annual", title: "Enterprise Support",
        items: [
          "Tiered business-day response (P0 critical incidents ≤ 1h first response)",
          "Upgrade planning, migration reviews and troubleshooting assistance",
          "Periodic health checks, capacity review and operational best practices"
        ]
      },
      {
        num: "06", tag: "4+ wks", title: "Ops Foundation Buildout",
        items: [
          "Standardized GitLab / Jenkins / Harbor / Kubernetes CI/CD release pipelines",
          "Full-stack observability, centralized logging, alert noise reduction and on-call routing",
          "Actionable SRE handbooks and internal SOP knowledge base"
        ]
      }
    ],
    slaEyebrow: "SLA & BOUNDARIES",
    slaTitle: "Response Targets & Delivery Boundaries",
    slaDesc: "Clear expectations upfront keep every engagement predictable.",
    slaBoxTitle: "Support Response Targets (Business Days)",
    slas: [
      ["P0 Crit", "Platform unavailable or data-loss risk", "≤ 1h response"],
      ["P1 High", "Core release/alert workflow broken with workaround", "≤ 4h response"],
      ["P2 Med", "Localized issue, main workflows unaffected", "≤ 1 bus. day"],
      ["P3 Low", "Usage questions and optimization guidance", "≤ 2 bus. days"]
    ],
    slaNote: "24×7 P0 coverage is negotiable by contract. Binding terms follow the executed agreement.",
    boundaryTitle: "Delivery Premises & Scope Boundaries",
    boundaries: [
      "Private deployments run inside customer-owned infrastructure using least-privilege access.",
      "Production changes require prior backups, dry-run validation, approval windows and rollback paths.",
      "Quotes exclude travel, third-party licenses, cloud infrastructure and external LLM API costs.",
      "Underlying infrastructure outages, third-party cloud issues or unauthorized forks fall outside SLA.",
      "This page describes service scope only; binding terms, pricing and IP follow a mutual agreement."
    ],
    procEyebrow: "HOW WE WORK",
    procTitle: "Three Transparent Steps",
    procDesc: "Align on real technical fit first — then lock scope, timeline and fixed pricing.",
    steps: [
      { num: "STEP 01", title: "15-Min Discovery Call / Email", desc: "Share your team size, stack, core bottlenecks and target timeline so we can verify whether ZebraOps or a lighter solution fits best." },
      { num: "STEP 02", title: "Written Scope & Clear Quote", desc: "Receive an itemized deliverable list, milestones, acceptance checks and transparent pricing with zero hidden fees." },
      { num: "STEP 03", title: "Milestone Delivery & Handover", desc: "Deliver configs, code and runbooks by milestone, pass every acceptance check and complete team handover." }
    ],
    contactTitle: "Ready to discuss your environment?",
    contactDesc: "Email your stack and goals directly, or follow WeChat Official Account 「名笔记」(ID: mingnotes, reply 咨询) to reach the maintainer.",
    emailBtn: "Email to Inquire",
    copyEmail: "Copy Email",
    copyWechat: "Copy WeChat ID: mingnotes",
    copied: "Copied"
  }
};

function ServicesPage() {
  const [lang, toggleLang] = useLang();
  const t = servicesCopy[lang];
  const isZh = lang === "zh";
  const [copiedKey, setCopiedKey] = useState("");

  useEffect(() => {
    document.documentElement.lang = isZh ? "zh-CN" : "en";
    document.title = t.titleTag;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t.metaDesc);
  }, [lang, isZh, t]);

  const handleCopy = (key, text) => {
    const done = () => {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((cur) => (cur === key ? "" : cur)), 2000);
    };
    const legacyCopy = () => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;top:-1000px;left:-1000px;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch { ok = false; }
      document.body.removeChild(ta);
      return ok;
    };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(done, () => { if (legacyCopy()) done(); });
    } else if (legacyCopy()) {
      done();
    }
  };

  return (
    <div className={isZh ? "app lang-zh" : "app lang-en"} id="top">
      <SiteHeader solid active="services" lang={lang} onToggleLang={toggleLang} />

      <main>
        <section className="svc-hero section-light">
          <div className="page-width">
            <div className="svc-hero-grid">
              <div>
                <div className="section-label"><span className="label-dot" />{t.eyebrow}</div>
                <h1>{t.heroTitle}</h1>
              </div>
              <p className="svc-hero-desc">{t.heroDesc}</p>
            </div>
            <div className="svc-meta-bar">
              {t.meta.map(([k, v]) => (
                <div className="svc-meta-cell" key={k}>
                  <small>{k}</small>
                  <strong>{v}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="svc-section section-light" id="catalog">
          <div className="page-width">
            <div className="svc-section-head">
              <div>
                <div className="section-label"><span className="label-dot" />{t.overviewEyebrow}</div>
                <h2>{t.overviewTitle}</h2>
              </div>
              <p>{t.overviewDesc}</p>
            </div>
            <div className="svc-table-wrap">
              <table className="svc-table">
                <thead>
                  <tr>{t.cols.map((c) => <th key={c}>{c}</th>)}</tr>
                </thead>
                <tbody>
                  {t.rows.map((r) => (
                    <tr key={r[0]}>
                      <td className="svc-name">{r[0]}</td>
                      <td>{r[1]}</td>
                      <td className="svc-mono">{r[2]}</td>
                      <td className="svc-mono">{r[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="svc-section section-gray" id="deliverables">
          <div className="page-width">
            <div className="svc-section-head">
              <div>
                <div className="section-label"><span className="label-dot" />{t.delivEyebrow}</div>
                <h2>{t.delivTitle}</h2>
              </div>
              <p>{t.delivDesc}</p>
            </div>
            <div className="svc-cards">
              {t.cards.map((card) => (
                <article className="svc-card" key={card.num}>
                  <div className="svc-card-top">
                    <span className="svc-card-num">{card.num}</span>
                    <span className="svc-card-tag">{card.tag}</span>
                  </div>
                  <h3>{card.title}</h3>
                  <ul>
                    {card.items.map((item) => (
                      <li key={item}><Check size={14} /><span>{item}</span></li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="svc-section section-light" id="sla">
          <div className="page-width">
            <div className="svc-section-head">
              <div>
                <div className="section-label"><span className="label-dot" />{t.slaEyebrow}</div>
                <h2>{t.slaTitle}</h2>
              </div>
              <p>{t.slaDesc}</p>
            </div>
            <div className="svc-split">
              <div className="svc-sla-box">
                <h3>{t.slaBoxTitle}</h3>
                {t.slas.map(([lvl, desc, target]) => (
                  <div className="svc-sla-row" key={lvl}>
                    <b>{lvl}</b>
                    <span>{desc}</span>
                    <em>{target}</em>
                  </div>
                ))}
                <div className="svc-note">{t.slaNote}</div>
              </div>
              <div className="svc-boundary-box">
                <h3>{t.boundaryTitle}</h3>
                <ul>
                  {t.boundaries.map((b) => <li key={b}>{b}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="svc-process dark-section" id="engage">
          <div className="page-width">
            <div className="section-label on-dark"><span className="label-dot" />{t.procEyebrow}</div>
            <h2 style={{ margin: "16px 0 12px", fontSize: "clamp(26px, 3vw, 38px)", color: "var(--surface)" }}>{t.procTitle}</h2>
            <p style={{ margin: 0, maxWidth: 540, fontSize: 14, lineHeight: 1.85, color: "var(--dim)" }}>{t.procDesc}</p>

            <div className="svc-steps">
              {t.steps.map((s) => (
                <div className="svc-step" key={s.num}>
                  <span className="svc-step-num">{s.num}</span>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              ))}
            </div>

            <div className="svc-contact-bar">
              <div className="svc-contact-info">
                <h3>{t.contactTitle}</h3>
                <p>{t.contactDesc}</p>
              </div>
              <div className="svc-contact-actions">
                <a className="button button-white" href={isZh
                  ? "mailto:iamnumachen@gmail.com?subject=%5BZebraOps%20%E5%95%86%E4%B8%9A%E5%92%A8%E8%AF%A2%5D"
                  : "mailto:iamnumachen@gmail.com?subject=%5BZebraOps%20Commercial%20Inquiry%5D"}>{t.emailBtn}<ArrowUpRight size={16} /></a>
                <button type="button" className={`svc-copy-btn ${copiedKey === "email" ? "copied" : ""}`} onClick={() => handleCopy("email", "iamnumachen@gmail.com")}>
                  {copiedKey === "email" ? <Check size={14} /> : <Copy size={14} />}
                  {copiedKey === "email" ? t.copied : t.copyEmail}
                </button>
                <button type="button" className={`svc-copy-btn ${copiedKey === "wx" ? "copied" : ""}`} onClick={() => handleCopy("wx", "mingnotes")}>
                  {copiedKey === "wx" ? <Check size={14} /> : <Copy size={14} />}
                  {copiedKey === "wx" ? t.copied : t.copyWechat}
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter lang={lang} />
    </div>
  );
}

createRoot(document.getElementById("root")).render(<ServicesPage />);
