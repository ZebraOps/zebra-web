import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";
import "./docs.css";
import { SiteHeader } from "./site-header.jsx";
import { H2, H3, P, Table, Code, Note } from "./doc-ui.jsx";
import { readLang, saveLang } from "./lang.js";

/* ---------------- 结构：四段分组目录（介绍 / 架构 / 部署 / 开发） ---------------- */
const tocGroups = [
  {
    zh: "介绍",
    en: "Introduction",
    items: [
      ["overview", "01", "快速认识", "Overview"],
      ["capabilities", "02", "核心能力", "Core capabilities"]
    ]
  },
  {
    zh: "架构",
    en: "Architecture",
    items: [
      ["architecture", "03", "系统架构与数据", "Architecture & data"],
      ["access", "04", "权限与安全边界", "Auth & boundaries"],
      ["ai-loop", "05", "AI 工具面与写闭环", "AI tools & write loop"],
      ["subsystems", "06", "四大业务引擎", "Core subsystems"]
    ]
  },
  {
    zh: "部署",
    en: "Deployment",
    items: [
      ["demo", "07", "一键演示栈", "Demo stack"],
      ["local-stack", "08", "本地全栈与监控", "Local stack & monitoring"],
      ["deploy", "09", "入口与生产化", "Entry points & production"]
    ]
  },
  {
    zh: "开发",
    en: "Development",
    items: [
      ["repos", "10", "仓库地图与测试", "Repos & test suites"],
      ["workflow", "11", "新增接口与工具", "APIs & MCP workflow"],
      ["design", "12", "规范、边界与参与", "Design, limits & links"]
    ]
  }
];

const tocIds = tocGroups.flatMap((g) => g.items.map((it) => it[0]));

/* ---------------- 页面 ---------------- */
function Docs() {
  const [active, setActive] = useState("overview");
  const [lang, setLang] = useState(readLang);
  const [showTop, setShowTop] = useState(false);
  const [EnComp, setEnComp] = useState(null);
  const langRef = useRef(lang);

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? "系统文档 — ZebraOps" : "System Docs — ZebraOps";
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", lang === "zh"
      ? "ZebraOps 系统文档（中英文）：从介绍、架构、部署到开发，快速理解与上手可授权、可验证、可回放的开源 AIOps 平台。"
      : "ZebraOps system docs (bilingual): introduction, architecture, deployment and development guide for a governed, verifiable open-source AIOps platform.");
    if (langRef.current !== lang) {
      langRef.current = lang;
      if (window.scrollY >= 200) {
        const el = document.getElementById(active);
        if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 82, behavior: "auto" });
      }
    }
  }, [lang, active]);

  useEffect(() => {
    const onScroll = () => {
      let cur = tocIds[0];
      for (const id of tocIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) cur = id;
      }
      const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      if (atBottom) cur = tocIds[tocIds.length - 1];
      setActive(cur);
      setShowTop(window.scrollY > 800);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const switchLang = async () => {
    const next = lang === "zh" ? "en" : "zh";
    if (next === "en" && !EnComp) {
      try {
        const m = await import("./docs-en.jsx");
        setEnComp(() => m.EnContent);
      } catch {
        return;
      }
    }
    saveLang(next);
    setLang(next);
  };

  useEffect(() => {
    if (lang === "en" && !EnComp) {
      import("./docs-en.jsx")
        .then((m) => setEnComp(() => m.EnContent))
        .catch(() => { saveLang("zh"); setLang("zh"); });
    }
  }, [lang, EnComp]);

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  const gh = (repo, text) => (
    <a href={`https://github.com/ZebraOps/${repo}`} target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>
      {text || repo}
    </a>
  );

  return (
    <div className="docs">
      <SiteHeader solid active="docs" lang={lang} onToggleLang={switchLang} />

      <div className="doc-shell">
        <aside className="doc-aside">
          <div className="doc-aside-title">{lang === "zh" ? "系统文档" : "System Docs"}</div>
          <div className="doc-aside-meta">v1.0 · 2026-12</div>
          <ol className="doc-toc">
            {tocGroups.map((group) => (
              <React.Fragment key={group.en}>
                <li className="doc-toc-group" aria-hidden="true">{lang === "zh" ? group.zh : group.en}</li>
                {group.items.map(([id, num, zh, en]) => (
                  <li key={id} className={active === id ? "is-active" : ""}>
                    <a href={`#${id}`}><span>{num}</span>{lang === "zh" ? zh : en}</a>
                  </li>
                ))}
              </React.Fragment>
            ))}
          </ol>
          <div className="doc-aside-foot">
            {lang === "zh"
              ? <>按「介绍 → 架构 → 部署 → 开发」编排；<br />全部数字取自 2026-12 实测基线。</>
              : <>Structured as Intro → Architecture →<br />Deploy → Develop (2026-12 baseline).</>}
          </div>
        </aside>

        <main className="doc-main">
          {lang === "zh" ? <>
          <div className="doc-hero">
            <div className="doc-eyebrow">ZEBRAOPS / SYSTEM DOCUMENTATION</div>
            <h1>把运维做成<em>可授权、可验证、可回放</em>的系统</h1>
            <p>
              ZebraOps 是一套开源（Apache-2.0）的 AI Native 运维平台：底层是经典的微服务与 RBAC 底座，
              上层套一层受治理的 MCP 工具面与运维助手「小马」。本文档按<strong>介绍、架构、部署、开发</strong>四段组织，
              所有数字均来自 2026-12 实测基线。
            </p>
            <div className="doc-hero-meta">
              <span>12 章 · 4 大主题</span><span>·</span><span>2026-12 基线</span><span>·</span><span>Apache-2.0</span>
            </div>
            <div className="doc-start-grid">
              <a className="doc-start-card" href="#overview">
                <small>01 · 介绍</small>
                <b>快速认识</b>
                <span>定位、三条硬边界与全平台规模基线</span>
              </a>
              <a className="doc-start-card" href="#architecture">
                <small>03 · 架构</small>
                <b>架构与 AI 闭环</b>
                <span>8 服务拓扑、4 层权限与 5 步写闭环</span>
              </a>
              <a className="doc-start-card" href="#demo">
                <small>07 · 部署</small>
                <b>一键跑起来</b>
                <span>13 容器零 API Key 演示栈与监控栈</span>
              </a>
              <a className="doc-start-card" href="#repos">
                <small>10 · 开发</small>
                <b>参与与扩展</b>
                <span>11 个仓库、单测与新增 MCP 工具流程</span>
              </a>
            </div>
          </div>

          {/* ================= 介绍 ================= */}
          <section className="doc-section">
            <H2 id="overview" num="01">快速认识</H2>
            <P>
              传统运维 AI 只有两种失败方式：要么给模型一个超管账号（做错了拦不住），
              要么只做只读问答（真正耗时的变更干不了）。ZebraOps 的做法是：模型只能通过<strong>登记过的工具</strong>
              动手，授权跟随<strong>发起人 JWT</strong>，所有写操作强制走完 <code>dry-run → 人工审批 → 执行 → Verify → 可回滚</code>。
            </P>
            <Table
              head={["硬边界", "怎么落地", "越界结果"]}
              rows={[
                ["不直连数据库 / K8s", "小马进程不含任何 DB / K8s 客户端，一切操作走 MCP 工具", "代码审查直接拒绝"],
                ["授权只在网关", "工具携带发起人 on-behalf-of JWT，权限 = 人 ∩ 工具上限", "越权返回 403，工具层不兜底"],
                ["严禁模型自批", "所有 /approve、/reject、/decide 端点在契约生成阶段全局硬排除", "模型永远看不到审批决定接口"]
              ]}
            />
            <H3>平台规模基线（2026-12 实测）</H3>
            <Table
              head={["指标", "数值", "来源"]}
              rows={[
                ["业务路由 / 暴露动作", "367 条路由 → 排除 29 条 → 338 个动作（read 159 / write 131 / destructive 48）", "contracts/routes_actual.yaml"],
                ["MCP 工具面", "67 个契约工具（cicd 32 · alert 15 · rbac 13 · job 6 · gateway 1）+ 4 控制面 + 1 rag_query = 72", "tools/catalog.yaml + server.py"],
                ["写操作验证", "179 个非只读动作 = 149 条生成规则（strong 112 · medium 15 · weak 22）+ 30 条不可验证（未覆盖 0；合并后 154 条有效）", "gen_verify_all.py --check"],
                ["热生效配置", "35 项 / 7 组（默认 30s 热拉取）", "db/settings_schema.sql"],
                ["标准资产与技能", "20 套标准预案 + 11 项排障技能", "agent_api/asset_pack.py"],
                ["知识库评测", "23 篇 / 80 块 · Recall@5 100% / MRR@5 0.967（64 用例）", "logs/kb-eval/"],
                ["前端控制台", "7 个一级菜单组 / 46 个叶页面 / 52 条页面路由", "ZebraAdmin/src/router/"]
              ]}
              small
            />
          </section>

          <section className="doc-section">
            <H2 id="capabilities" num="02">核心能力</H2>
            <P>
              从日常值班排障到生产变更审计，平台将六条核心能力打通在同一条可回放的链路上：
            </P>
            <Table
              head={["模块", "主要能力", "代表亮点"]}
              rows={[
                ["统一入口与权限", "JWT 鉴权、动态路由、访问审计、RBAC + 资源级作用域", "四层权限与爆炸半径透视（按用户/角色模拟并导出 CSV）"],
                ["统一审批中心", "汇聚 AI 写操作、编排预案与生产发布三类人工审批", "顶栏实时待办角标；支持导出带 SHA-256 的只读证据单"],
                ["交互式服务拓扑", "业务服务 / 本地全栈 / 网络架构 / 发布链路四视图", "动态流光连线与异常红脉冲、节点拖拽持久化、滚轮缩放与全屏"],
                ["告警与自愈编排", "多源归一、去重、父压子抑制、值班排班、风险定档审批", "20 套内置标准预案包 + 无副作用沙盒干跑演练"],
                ["发布与基础设施", "构建模板、SSA 部署、K8s 诊断、批量命令双步确认", "发布后观察窗守卫（关联 P0/P1 自动拉起回滚审批）"],
                ["知识库与小马 AI", "混合检索（向量 + pg_trgm + rerank）、四类现场带证据唤起", "主备模型 429/5xx 自动降级、全渠道流式账单与预算熔断、复盘草稿飞轮"]
              ]}
            />
          </section>

          {/* ================= 架构 ================= */}
          <section className="doc-section">
            <H2 id="architecture" num="03">系统架构与数据</H2>
            <P>
              平台由 <strong>8 个业务服务（9 个运行进程）</strong> 与 <strong>5 类基础设施</strong> 组成。
              浏览器和小马均只通过 <code>ZebraGateway :4121</code> 访问后端，服务之间不绕过鉴权直调。
            </P>
            <Code label="全链路拓扑">{`浏览器 ──▶ ZebraAdmin :4120 ──▶ ZebraGateway :4121（JWT / 权限判定 / 审计日志）
                                      │
   ┌──────────┬──────────┬────────────┼────────────┬──────────┐
   ▼          ▼          ▼            ▼            ▼          ▼
 RBAC       CICD        RAG      agent_api       Alert       Job
:4122      :4123       :4124       :4125         :4127      :4128
   └──────────┴──────────┴────────────┼────────────┴──────────┘
                                      ▼
                     PostgreSQL 16 (pgvector) :15432  ·  Redis :6379

小马 :4126 ──MCP(stdio)──▶ MCP Server（72 工具）──HTTP + 发起人 JWT──▶ Gateway :4121`}</Code>
            <H3>网关路由与前缀重写（7 条活跃前缀）</H3>
            <Table
              head={["网关前缀", "后端服务", "重写（rewrite）与职责"]}
              rows={[
                ["/rbac", "ZebraRBAC :4122", "→ /api · 用户、角色、权限点、菜单、组织与授权判定"],
                ["/cicd", "ZebraCICD :4123", "→ \"\" · 应用、构建、发布、K8s 集群、主机与审批"],
                ["/rag", "ZebraRAG :4124", "→ /api · 集合、文档、切片、版本、混合检索与流式问答"],
                ["/agent/api", "agent_api :4125", "→ /api · 事件、审批、拓扑、观察窗、预案干跑、复盘与平台设置"],
                ["/assistant", "小马 :4126", "→ \"\" · SSE 对话、会话、记忆、模型容灾、账单与爆炸半径"],
                ["/alert", "ZebraAlert :4127", "→ /alert · 告警接入、去重抑制、值班排班、探针与事件聚合"],
                ["/job", "ZebraJob :4128", "→ /job · 调度内核、多步编排、并发组、风险定档与审批"]
              ]}
              small
            />
            <H3>数据库分层（单 PostgreSQL 实例 6 个业务库）</H3>
            <Table
              head={["数据库", "核心表 / 内容"]}
              rows={[
                ["zebra_rbac", "用户（superuser=\"0\" 为超管）、角色、权限点、菜单、user_grants、资源作用域（role_repos / role_collections）"],
                ["zebra_gateway", "service_routes、whitelist_routes、gateway_access_log（访问审计）"],
                ["zebra_cicd", "应用、发布任务、deploy_approvals / snapshots、观察窗表，以及 agent_* 控制面与审计表"],
                ["zebra_rag", "collections、documents、chunks（1536 维 pgvector）、document_versions、query_history（含 token 计费）"],
                ["zebra_alert", "18 张表 + 8 视图：告警、事件时间线、静默、探针、路由、值班、预案与演练记录"],
                ["zebra_job", "5 张表 + 3 视图：jobs、job_runs、job_locks、job_approvals、job_approval_rules"]
              ]}
              small
            />
          </section>

          <section className="doc-section">
            <H2 id="access" num="04">权限与安全边界</H2>
            <P>
              权限判定遵循<strong>默认拒绝</strong>与<strong>四层收敛</strong>原则：
              管理员与普通用户使用同一个小马助手，但各自只能看到并调用自己权限范围内的资源。
            </P>
            <Table
              head={["层级", "控制内容", "关键机制"]}
              rows={[
                ["1 功能与菜单", "能否访问页面与接口", "RBAC role_functions/menus ∪ user_grants（网关 300s 缓存，可主动 purge）"],
                ["2 数据作用域", "能看哪些项目与知识集合", "网关透传 X-Allowed-Repos / X-Allowed-Collections（并集规则，空即拒绝）"],
                ["3 AI 能力可见面", "模型能看见哪些工具与技能", "/agent/capabilities 白名单绑定；只读模式按 action 枚举裁剪写操作"],
                ["4 爆炸半径透视", "授权后实际影响哪些写操作", "GET /assistant/capabilities/blast-radius 逐用户/角色模拟并标出 Verify 强度"]
              ]}
            />
            <Note title="开发排障注意：superuser == &quot;0&quot;">
              在 <code>ZebraRBAC</code> 中，<code>users.superuser</code> 是字符串字段：<code>&quot;0&quot;</code> 表示超级管理员，
              <code>&quot;10&quot;</code> 表示普通用户。RBAC 管理类写接口除了网关权限点外，还受内部
              <code>get_current_active_superuser</code> 二次校验保护（非超管返回 HTTP 400）。
            </Note>
          </section>

          <section className="doc-section">
            <H2 id="ai-loop" num="05">AI 工具面与写闭环</H2>
            <P>
              工具目录 <code>tools/catalog.yaml</code> 从跨仓真实路由自动收敛而来（<strong>367 → 67 个契约工具 / 338 个动作</strong>），
              加上 4 个控制面工具与 1 个 <code>rag_query</code>，共 <strong>72 个 MCP 工具</strong>。
              写操作必须走完五步闭环：
            </P>
            <Table
              head={["步骤", "行为", "落库证据"]}
              rows={[
                ["1 dry_run", "计算预期变更与风险信息，不真实执行", "预览响应"],
                ["2 approval", "采集 pre_state 快照，生成审批单等人批准（拒绝则事件自动回退 plan）", "agent_approval"],
                ["3 execute", "携带 approval_id 执行，两阶段记账（in-flight → 终态）", "agent_tool_call"],
                ["4 verify", "按三层规则自动回查业务状态（154 条运行时有效规则）", "verify_status"],
                ["5 rollback", "按 pre_state / rollback_rules 撤回变更并保留关联", "rollback_of"]
              ]}
            />
            <P>
              <strong>验证强度质量门禁</strong>：179 个非只读动作中，生成规则基线为 <code>149</code> 条
              （<strong>strong 112 · medium 15 · weak 22</strong>）+ <code>30</code> 条显式标注原因的不可验证动作 = 179（未覆盖 0）。
              <code>tests/test_verify_coverage.py</code> 强制守住 <code>weak &lt;= 25</code>。
            </P>
            <P>
              <strong>模型容灾与统一计费</strong>：模型密钥以 Fernet 密文入库（只写不读），支持绑定 <code>fallback_model_id</code>
              在 429/5xx/超时时自动单次降级切换；<code>assistant/billing.py</code> 合并统计小马（同步/流式）与 RAG 问答 token/费用，
              支持日/月预算告警（<code>ModelBudgetExceeded</code>）与超额自动降级只读熔断。
            </P>
          </section>

          <section className="doc-section">
            <H2 id="subsystems" num="06">四大业务引擎</H2>
            <Table
              head={["引擎", "关键机制与最新口径"]}
              rows={[
                ["ZebraRAG（知识库）", "结构切片 + 增量索引 + 版本快照；pgvector + pg_trgm 混合 RRF + rerank（阈值 0.45）；在线检索自动排除 archived 与 draft，支撑结案事件/Trace 一键沉淀复盘草稿，人工审核发布为 published 后才进入问答召回。"],
                ["ZebraAlert（告警）", "多源接入 + 字段映射向导 + 实体去重 + 父压子/抖动抑制 + 拓扑影响面联动 + L4 事件簇聚合。暴露 15 个 MCP 工具；支持一键灌入 20 套标准预案与无副作用干跑演练（drilled / drill_failed 落库）。"],
                ["ZebraJob（调度编排）", "cron/interval 调度、连续并发组（MAX_PARALLEL=4）、步骤重试与指数退避、风险自动定档（1/2/3 人审批，声明只能加严）。暴露 6 个 MCP 工具（硬排除 approvals/{id}/decide 防止自批）；审批汇聚至统一审批中心。"],
                ["ZebraCICD（发布与审计）", "Deployment 走 dynamic client Server-Side Apply；支持 HTTP / exec SPDY 探针、batch-command 两步 confirm_token、飞书通知；非回滚发布成功后自动进入观察窗，遇未静默 P0/P1 自动生成回滚审批。全部关键记录支持导出 SHA-256 只读证据单。"]
              ]}
            />
          </section>

          {/* ================= 部署 ================= */}
          <section className="doc-section">
            <H2 id="demo" num="07">一键演示栈（零 API Key）</H2>
            <P>
              想最快体验完整平台？使用 <strong>13 个常驻容器 + 1 个一次性种子</strong> 的独立演示栈：
              自带本地模型桩（<code>stub</code>），不联网、不需要任何 API key，全部端口仅绑定 <code>127.0.0.1</code>。
            </P>
            <Code label="启动 / 13 段验收 / 清理">{`git clone https://github.com/ZebraOps/zebraops.git
cd zebraops
bash demo/up.sh          # 自动探测同级仓库目录 → 构建 → 起栈 → 灌种子数据
bash demo/verify.sh      # 跑 13 段验收断言（健康检查、401 鉴权、SSE、并发组加速等）
docker compose -p zebrademo -f demo/docker-compose.demo.yml down -v`}</Code>
            <P>
              打开 <code>http://127.0.0.1:8080/login</code>，默认演示账号：
              <code>admin / demo-admin-2026</code>（仅限本地演示）。
            </P>
            <Table
              head={["服务", "演示端口", "本地开发端口"]}
              rows={[
                ["ZebraAdmin（Web）", "8080", "4120"],
                ["ZebraGateway", "5121", "4121"],
                ["ZebraRBAC / CICD / RAG", "5122 / 5123 / 5124", "4122 / 4123 / 4124"],
                ["agent_api / 小马", "5125 / 5126", "4125 / 4126"],
                ["ZebraAlert / ZebraJob", "5127 / 5128（/job/health）", "4127 / 4128"],
                ["StubModel（模型桩）", "5199", "4199"],
                ["slow（1s 并发组基准靶）", "容器内 5133", "—"],
                ["PostgreSQL / Redis", "55432 / 56379", "15432 / 6379"]
              ]}
              small
            />
          </section>

          <section className="doc-section">
            <H2 id="local-stack" num="08">本地全栈与监控</H2>
            <P>
              本地开发推荐从 <code>ZebraAgent</code> 一键拉起基础设施、后端服务与前端 Vite：
            </P>
            <Code label="Windows PowerShell 一键本地全栈">{`# 首次克隆：复制环境模板（切勿提交 .env）
Copy-Item deploy/.env.example deploy/.env
Copy-Item deploy/local/stack.env.example deploy/local/stack.env

# 启动全栈（约 40–45s，等待各端口监听就绪）
$env:ZEBRAOPS_ROOT = "F:/code/zebraops"
powershell -NoProfile -ExecutionPolicy Bypass -File deploy/local/start-all.ps1`}</Code>
            <Note title="容器内热拉取 platform_config 必填变量">
              <code>ZebraCICD</code> / <code>ZebraRAG</code> / <code>ZebraRBAC</code> 代码默认读取
              <code>http://127.0.0.1:4125/internal/settings/effective</code>。容器内必须显式注入
              <code>ZEBRA_SETTINGS_URL=http://host.docker.internal:4125/internal/settings/effective</code> 与
              <code>ZEBRA_INTERNAL_TOKEN</code>，否则会静默回退默认值。
            </Note>
            <H3>可选监控栈（VictoriaMetrics + Grafana + vmalert）</H3>
            <Code label="启动监控栈（复用 ZebraAlert，不装第二套告警路由）">{`docker compose -p zebramon -f deploy/monitoring/docker-compose.monitoring.yml --env-file deploy/.env up -d
# Grafana: http://127.0.0.1:3000（22 块面板已 provision）
# vmalert: 17 条告警 + 3 条 SLO recording 规则 → alert-shim :9094 → ZebraAlert :4127`}</Code>
          </section>

          <section className="doc-section">
            <H2 id="deploy" num="09">入口与生产化</H2>
            <Table
              head={["域名", "指向", "访问控制"]}
              rows={[
                ["zops.org.cn / www / web", "Cloudflare Workers 静态资源（dist）", "公开（push main 自动部署）"],
                ["zebra.zops.org.cn", "本机 18080（nginx：前端 dist + API 反代）", "SSO / Access"],
                ["jenkins.zops.org.cn", "本机 9080", "SSO / Access"]
              ]}
            />
            <Note tone="warn" title="上线生产前必须补齐三件事">
              ① HTTPS 终止放到网关或边缘；② 启动凭据迁入密钥管理系统（不留在 <code>.env</code>）；
              ③ 对 <code>gateway_access_log</code> 与 <code>agent_*</code> 审计表做按时间分区并配置异地备份。
            </Note>
          </section>

          {/* ================= 开发 ================= */}
          <section className="doc-section">
            <H2 id="repos" num="10">仓库地图与测试</H2>
            <P>
              环境要求：Go 1.24+（CICD 需 1.25）、Python 3.11+、Node 18/20+、PostgreSQL 16（含 <code>pgvector</code> 与 <code>pg_trgm</code>）、Redis、Docker Desktop。
              全部 <strong>11 个公开仓库</strong>均托管于 {gh("", "github.com/ZebraOps")}（Apache-2.0）：
            </P>
            <Table
              head={["仓库", "技术栈 / 职责", "本地测试与基线"]}
              rows={[
                [gh("zebra-agent"), "Python · 控制面 / MCP / 小马 / 自检脚本", "pytest tests（127）· check-all --fast（11 项）"],
                [gh("zebra-admin"), "React 19 + Vite + antd 5 · 唯一管理控制台", "npm run typecheck · vitest run（17）"],
                [gh("zebra-gateway"), "Go 1.24 / Gin · 鉴权、动态路由、访问审计", "go test ./...（90）"],
                [gh("zebra-rbac"), "FastAPI · 身份、权限、菜单、资源作用域", "pytest（122）"],
                [gh("zebra-cicd"), "Go 1.25 / Gin · 发布、K8s、主机与审批", "go test ./...（175）"],
                [gh("zebra-rag"), "FastAPI + pgvector · 混合检索与评测", "pytest（118，独立 zebra_rag_test 库）"],
                [gh("zebra-alert"), "FastAPI · 告警治理、值班、预案与事件聚合", "pytest（74 离线）+ acceptance.py（21）"],
                [gh("zebra-job"), "FastAPI · 调度内核、并发组与风险定档审批", "pytest（35）"],
                [gh("zebra-demo"), "Docker Compose · 一键演示栈源仓", "bash demo/verify.sh（13 段断言）"],
                [gh("zebraops"), "Docs + 同步演示栈 · 总门面与运维治理文档", "静态与编排 CI 校验"],
                [gh("zebra-web"), "React 18 + Vite · 官网与系统文档（本页）", "npm run build + dist 产物校验"]
              ]}
              small
            />
          </section>

          <section className="doc-section">
            <H2 id="workflow" num="11">新增接口与工具</H2>
            <P>
              后端新增或修改接口后，小马不会自动看见它 —— 必须在 <code>ZebraAgent</code> 按顺序执行契约同步与质量门禁：
            </P>
            <Code label="契约 → 目录 → 验证规则 → 自检">{`# 1. 从各后端源码重新抽取路由契约（<zebraops_root> 为父目录）
python scripts/extract_routes.py <zebraops_root> contracts/routes_actual.yaml
python contracts/check_contracts.py

# 2. 生成 MCP 工具目录与写操作验证规则（强制 weak <= 25 与 0 未覆盖）
python tools/gen_catalog.py
python tools/gen_verify_all.py --check

# 3. 同步至能力中心，并运行快速自检与评测
curl -X POST http://127.0.0.1:4126/assistant/capabilities/sync -H "Authorization: Bearer <TOKEN>"
python deploy/scripts/check-all.py --fast     # 11 项平台自检
python deploy/scripts/agent-eval.py --run     # 30 题 Agent 行为基准集
python deploy/scripts/kb-eval.py --run        # 64 题 RAG 检索评测`}</Code>
            <Note tone="warn" title="常见踩坑提示">
              ① <strong>切勿并发跑两套 ZebraRAG 单测</strong>（如同时推送 ZebraRAG 与 ZebraAgent 的 pre-push 钩子），会争抢本地测试库导致死锁；
              ② 前端类型检查准绳是 <code>npx tsc -b</code>，不是 <code>tsc --noEmit</code>；
              ③ <code>ZebraRBAC</code> 登录接口 <code>/api/login/access-token</code> 仅接受 <code>application/json</code>。
            </Note>
          </section>

          <section className="doc-section">
            <H2 id="design" num="12">规范、边界与参与</H2>
            <H3>视觉系统（黑白灰 + 安全橙）</H3>
            <Table
              head={["Token", "色值", "用途"]}
              rows={[
                ["墨 / 黑", "#141311 / #08090B", "浅色区正文 / 深色区主背景"],
                ["白 / 灰", "#FDFDFB / #7C7C77", "浅色区底色 / 辅助信息与层次"],
                ["安全橙", "#F97316", "仅用于标点级强调（编号、主按钮、hover）"]
              ]}
              small
            />
            <H3>当前已知边界</H3>
            <Table
              head={["边界", "现状说明"]}
              rows={[
                ["高危删除动作", "destructive 动作默认不对模型开放；write 模式仅放开 read / write"],
                ["weak 验证规则", "149 条基线规则中保留 22 条 weak（主要为无持久读回状态的探测/触发接口，已加单测硬上限 <= 25）"],
                ["单租户 / 单实例", "当前一套部署服务一个团队；PG 无主从，暂无 HA 与审计表时间分区"],
                ["权限缓存", "网关授权缓存 TTL 为 300s，变更权限后最长需等一个 TTL 或触发内部 purge"],
                ["Agent 评测集", "30 题基准集默认基于确定性桩回归，商业大模型长尾多轮行为需持续观测线上指标"]
              ]}
              small
            />
            <H3>深入阅读与参与</H3>
            <Table
              head={["主题", "入口"]}
              rows={[
                ["部署 / 升级 / 备份恢复 / 排障", <a href="https://github.com/ZebraOps/zebraops/tree/main/docs/operations" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>zebraops/docs/operations/</a>],
                ["用户手册 / 术语表 / 开源治理", <><a href="https://github.com/ZebraOps/zebraops/tree/main/docs/user-guide" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>docs/user-guide/</a> · <a href="https://github.com/ZebraOps/zebraops/blob/main/docs/glossary.md" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>glossary.md</a> · LICENSE / SECURITY / CONTRIBUTING</>],
                ["问题反馈与贡献", <>GitHub {gh("", "github.com/ZebraOps")} 提 Issue / PR，或邮件 <a href="mailto:iamnumachen@gmail.com" style={{ color: "inherit", textUnderlineOffset: "3px" }}>iamnumachen@gmail.com</a></>]
              ]}
              small
            />
          </section>

          <footer className="doc-foot">
            <div><b>ZebraOps</b> · 黑白分明 运维有道</div>
            <div className="doc-foot-links">
              <a href="/">返回首页</a>
              <a href="/services.html">技术服务</a>
              <a href="mailto:iamnumachen@gmail.com">iamnumachen@gmail.com</a>
            </div>
          </footer>
          </> : EnComp ? <EnComp /> : <p className="doc-p">Loading…</p>}
        </main>
      </div>
      <button className={`doc-top ${showTop ? "is-visible" : ""}`} onClick={toTop} aria-label={lang === "zh" ? "回到顶部" : "Back to top"}>↑</button>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<Docs />);
