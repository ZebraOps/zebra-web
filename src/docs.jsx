import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";
import "./docs.css";
import { SiteHeader } from "./site-header.jsx";
import { H2, H3, P, Table, Code, Note } from "./doc-ui.jsx";
import { readLang, saveLang } from "./lang.js";

/* ---------------- 结构：目录 ---------------- */
const toc = [
  ["overview", "01", "这是什么", "What this is"],
  ["architecture", "02", "架构与服务", "Architecture and services"],
  ["access", "03", "身份与权限", "Identity and permissions"],
  ["write-path", "04", "写操作闭环", "The write-operation loop"],
  ["tools", "05", "AI 工具面", "The AI tool surface"],
  ["rag", "06", "知识库与检索", "Knowledge base and retrieval"],
  ["alerting", "07", "告警与响应", "Alerting and response"],
  ["cicd", "08", "发布与基础设施", "Release and infrastructure"],
  ["audit", "09", "审计与回放", "Audit and replay"],
  ["demo", "10", "一键演示栈", "One-command demo stack"],
  ["deploy", "11", "部署与入口", "Deployment and entry points"],
  ["design", "12", "设计系统", "Design system"],
  ["repos", "13", "仓库地图", "Repository map"],
  ["limits", "14", "已知边界", "Known limits"],
  ["links", "15", "相关文档与参与", "Related docs and participation"]
];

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
      ? "ZebraOps 系统文档：架构、权限模型、写操作闭环、AI 工具面、知识库、发布流水线、演示栈与部署。"
      : "ZebraOps system documentation: architecture, permission model, the write-operation loop, the AI tool surface, knowledge base, release pipelines, demo stack and deployment.");
    if (langRef.current !== lang) {
      langRef.current = lang;
      if (window.scrollY >= 200) {
        const el = document.getElementById(active);
        if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 82, behavior: "auto" });
      }
    }
  }, [lang]);

  useEffect(() => {
    const ids = toc.map((t) => t[0]);
    const onScroll = () => {
      // 用视口坐标判断，避免 offsetParent 不同导致的高亮滞后
      let cur = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) cur = id;
      }
      // 滚到底部时，最后一节可能永远到不了顶部 —— 直接高亮最后一节
      const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      if (atBottom) cur = ids[ids.length - 1];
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

  // 首次进入时若上次选择的是英文，直接加载英文包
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

  return (
    <div className="docs">
      <SiteHeader solid active="docs" lang={lang} onToggleLang={switchLang} />

      <div className="doc-shell">
        <aside className="doc-aside">
          <div className="doc-aside-title">{lang === "zh" ? "系统文档" : "System Docs"}</div>
          <div className="doc-aside-meta">v1.0 · 2026-12</div>
          <ol className="doc-toc">
            {toc.map(([id, num, zh, en]) => (
              <li key={id} className={active === id ? "is-active" : ""}>
                <a href={`#${id}`}><span>{num}</span>{lang === "zh" ? zh : en}</a>
              </li>
            ))}
          </ol>
          <div className="doc-aside-foot">
            {lang === "zh"
              ? <>文档中的数字均为本机实测，<br />核对时间见每节标注。</>
              : <>Numbers were measured on the local stack;<br />see each section for the check date.</>}
          </div>
        </aside>

        <main className="doc-main">
          {lang === "zh" ? <>
          <div className="doc-hero">
            <div className="doc-eyebrow">ZEBRAOPS / SYSTEM DOCUMENTATION</div>
            <h1>把运维做成<em>可授权、可验证、可回放</em>的系统</h1>
            <p>
              这份文档描述 ZebraOps 的完整形态：一个经典微服务 + RBAC 的运维平台，
              外面套了一层受治理的 AI 工具面。它不是产品宣传页，写的是实现细节、
              实测数字，以及还没做好的地方。
            </p>
            <div className="doc-hero-meta">
              <span>15 章</span><span>·</span><span>2026-12</span><span>·</span>
              <span>平台 v1.0</span>
            </div>
          </div>

          {/* 01 */}
          <section className="doc-section">
            <H2 id="overview" num="01">这是什么</H2>
            <P>
              ZebraOps 把「权限、发布、基础设施、知识库、AI 助手」放在同一个入口里。
              它的核心主张不是「接入大模型」，而是让模型的动作<strong>可被授权、可被验证、可被回放</strong>。
            </P>
            <Table
              head={["边界", "实现方式", "违反的后果"]}
              rows={[
                ["Agent 不直连数据库 / K8s", "小马进程里没有任何 DB / K8s 客户端，只有 MCP 工具", "代码审查直接拒绝"],
                ["授权在网关", "工具调用带 on-behalf-of JWT，权限 = 发起人权限 ∩ 工具上限", "越权返回 403，工具层不兜底"],
                ["写操作必须闭环", "dry-run + 审批 + Verify + 回滚声明，缺一项不给模型调用资格", "该工具不进模型的可见列表"]
              ]}
            />
            <H3>当前规模（2026-12 实测）</H3>
            <Table
              head={["指标", "数值", "怎么核的"]}
              rows={[
                ["路由 / 暴露", "287 / 270", "contracts/routes_actual.yaml"],
                ["可调用动作", "270（read 126 / write 107 / destructive 37）", "catalog.yaml 展开计数"],
                ["工具", "46（read 13 / write 8 / destructive 25）；MCP 另含 4 控制面 + 1 rag_query = 51", "catalog.yaml + server.py"],
                ["写操作 / 验证规则", "144 个写操作 / 126 条规则（strong 47 · medium 13 · weak 66）· 18 条不可验证", "gen_verify_all.py --check"],
                ["知识库语料", "23 篇 / 80 块 / 12,975 字", "chunks 表"],
                ["管理端页面", "7 个一级菜单组（61 个菜单项）/ 69 条前端路由", "ZebraAdmin/src/router/routes.tsx"]
              ]}
              small
            />
            <Note title="为什么接口数不等于工具数">
              287 → 46 是<strong>收敛</strong>，不是删减。原先宽泛的 K8s 路由按资源拆分为 <code>cicd_k8s_pods</code>、
              <code>cicd_k8s_workloads</code>、<code>cicd_k8s_cluster</code> 等 15 个精细工具；单个 <code>cicd_k8s_workloads</code>
              就聚合了查询、Pod 列表、资源配额、扩缩容与滚动重启 6 个动作，参数决定行为，模型看到的是「重启工作负载」而非 287 条散乱 URL。
            </Note>
          </section>

          {/* 02 */}
          <section className="doc-section">
            <H2 id="architecture" num="02">架构与服务</H2>
            <P>
              八个平台服务（九个运行进程，其中 ZebraAgent 拆分为控制面与小马两进程）+ 五个基础设施。
              所有外部请求只进网关，前端不直连任何后端服务 —— 这是权限模型成立的前提。
            </P>
            <Table
              head={["服务", "端口", "技术栈", "职责"]}
              rows={[
                ["ZebraAdmin", "4120", "React 19 + Vite + antd 5", "唯一前端：业务页 + AI 页 + 小马入口"],
                ["ZebraGateway", "4121", "Go / Gin", "唯一入口：JWT 校验 → 权限判定 → 反代"],
                ["ZebraRBAC", "4122", "FastAPI + SQLAlchemy 2.0", "身份与权限判定中心"],
                ["ZebraCICD", "4123", "Go / Gin + Jenkins + K8s client", "发布、K8s 操作、机器管理"],
                ["ZebraRAG", "4124", "FastAPI + pgvector", "文档入库与检索问答"],
                ["ZebraAgent 控制面", "4125", "FastAPI", "incident / approval / 写入对账 / resume"],
                ["小马 assistant", "4126", "FastAPI + SSE", "对话 runtime：loop / 工具 / 记忆 / 计费"],
                ["ZebraAlert", "4127", "FastAPI", "告警接入 / 归一 / 关联 / 抑制 / 推送 / 预案点火"],
                ["ZebraJob", "4128", "FastAPI", "定时与编排：条件、验证、人工审批、参数化"],
                ["PostgreSQL", "15432", "PG 16 + pgvector", "六个业务库 + 全部审计表"],
                ["Redis", "6379", "Redis", "CICD 异步队列与缓存"],
                ["Jenkins", "9080", "LTS 自建镜像", "流水线执行"],
                ["registry", "5000", "registry:2", "镜像仓库"],
                ["kind 集群", "—", "kind zebra", "K8s 演练环境"]
              ]}
            />
            <H3>请求链路</H3>
            <Code label="浏览器 → 网关 → 服务">{`浏览器
  │  HTTPS（Cloudflare 隧道）/ HTTP
  ▼
ZebraAdmin :4120 ──fetch──▶ ZebraGateway :4121
                              │ 1. 验 JWT
                              │ 2. method + uri → RBAC 判定（带 TTL 缓存）
                              │ 3. 反代
      ┌───────────┬───────────┼───────────┬───────────┬───────────┐
      ▼           ▼           ▼           ▼           ▼           ▼
  ZebraRBAC   ZebraCICD   ZebraRAG   ZebraAgent  ZebraAlert   ZebraJob
    :4122       :4123       :4124       :4125       :4127       :4128
      └───────────┴───────────┴─────┬─────┴───────────┴───────────┘
                                    ▼
                            PostgreSQL :15432`}</Code>
            <Code label="小马是另一条链路，但终点相同">{`小马 :4126 ──MCP(stdio)──▶ MCP server（46 契约工具 + 4 控制面 + 1 rag_query = 51）
             ──HTTP + on-behalf-of JWT──▶ Gateway :4121`}</Code>
            <H3>数据分层</H3>
            <Table
              head={["库", "内容"]}
              rows={[
                ["zebra_rbac", "用户、组、角色、权限点、菜单、组织、岗位"],
                ["zebra_gateway", "动态路由表、白名单、访问日志"],
                ["zebra_cicd", "仓库、应用、环境、模板、部署记录、审批记录（deploy_approvals）、K8s 集群、机器"],
                ["zebra_rag", "文档、chunk、embedding（pgvector，1536 维）、检索与配置（platform_config 30 项）"],
                ["zebra_alert", "告警源、告警实例、事件时间线、推送记录、静默、主动探针、通道/路由/值班表、预案绑定"],
                ["zebra_job", "任务定义、执行历史（job_runs）、选主租约（job_locks）、审批单与业务域路由规则"],
                ["zebra_cicd（agent_* 控制面表，主要如下）", "trace / tool_call / approval / incident / session / message / tool / skill / capability / memory / model / llm_call / mcp_server"]
              ]}
            />
            <Note title="审计表为什么和发布表同库">
              <code>agent_tool_call</code> 需要频繁 JOIN 发布记录，跨库做不到。
              代价是这张库的写入压力更集中，生产化时要按时间分区。
            </Note>
          </section>

          {/* 03 */}
          <section className="doc-section">
            <H2 id="access" num="03">身份与权限</H2>
            <P>
              权限模型是 RBAC：用户 → 组/角色 → 权限点（method + uri）。
              判定只有一处 —— 网关。各业务服务不自己判权限，也不信任请求头里的身份。
            </P>
            <H3>一次请求的判定顺序</H3>
            <Table
              head={["步骤", "做什么", "失败返回"]}
              rows={[
                ["1", "解析 JWT，取 userId / 角色", "401"],
                ["2", "查 RBAC：该角色有没有 method + uri 这个权限点（带 TTL 缓存）", "403"],
                ["3", "写入 gateway 访问日志（用户、路径、状态码、耗时、IP、转发目标）", "—"],
                ["4", "反代到目标服务，透传身份头", "502/504"]
              ]}
              small
            />
            <H3>on-behalf-of：AI 不会比人更大</H3>
            <Code>{`用户点点鼠标（发起人 = user:1）
   │
   ▼
小马 runtime 拿「发起人」的 JWT（不是服务账号）
   │
   ▼
MCP → Gateway：Authorization: Bearer <发起人 JWT>
   │
   ▼
RBAC 判定：这个人的角色有没有这条权限`}</Code>
            <P>
              结果很直接：管理员用助手能改集群，只读用户用同一个助手只能看。
              <code>agent-mcp</code> 服务账号只用于平台自身的后台动作，不跑对话。
            </P>
            <H3>能力治理两层</H3>
            <Table
              head={["层", "管什么", "在哪"]}
              rows={[
                ["能力层", "模型能「看见」什么：无绑定 = 全部只读；有绑定 = 白名单", "/agent/capabilities，字段 agent_capability_binding"],
                ["权限层", "模型「能不能做成」：RBAC + 网关", "ZebraRBAC + ZebraGateway"]
              ]}
            />
            <Note title="为什么拆两层">
              「给某个角色开放 K8s 重启」和「给这个角色开放审批权」是两件独立的事。
              混在一起时，一次授权会顺带放开审批 —— 那等于让模型自己批自己。
            </Note>
          </section>

          {/* 04 */}
          <section className="doc-section">
            <H2 id="write-path" num="04">写操作闭环</H2>
            <P>
              任何会改变系统状态的动作，都必须走完五步。少一步，这个工具就不会出现在模型的可见列表里。
            </P>
            <Table
              head={["步骤", "做什么", "落库"]}
              rows={[
                ["1 dry_run", "算出「会发生什么」，不落库、不真调", "—"],
                ["2 approval", "生成审批单，附 pre_state 快照，等人批准", "agent_approval"],
                ["3 execute", "执行真实请求，两阶段记账（先记 in-flight，再补结果）", "agent_tool_call"],
                ["4 verify", "按 verify_rules 回查真实状态", "agent_tool_call.verify_status"],
                ["5 rollback", "失败时按 rollback_rules 白名单字段撤回", "agent_tool_call.rollback_of"]
              ]}
            />
            <H3>一个真实的例子</H3>
            <P>
              incident #13：把应用探针从 <code>/readyz</code> 改成 <code>/healthz</code>。
            </P>
            <Table
              head={["步骤", "证据"]}
              rows={[
                ["dry-run", "差异只有 1 个字段（health_check_path）"],
                ["审批", "approval #16，actor = 人（页面操作）"],
                ["执行", "agent_tool_call #449"],
                ["验证", "verify_status = verified（回查 /healthz 已生效）"],
                ["回滚", "agent_tool_call #451，rollback_of = 449，approval 状态 → rolled_back"]
              ]}
              small
            />
            <H3>验证强度：不假装都能验</H3>
            <P>
              144 个写操作，126 条验证规则，18 个明确标为不可验证，<strong>未覆盖 0</strong>。规则按可信度分三档：
              <strong>strong 47</strong>（断言具体字段值）、<strong>medium 13</strong>（用返回的 id 回查）、
              <strong>weak 66</strong>（只证明接口返回 2xx，<em>不证明事情做对了</em>）。
              另有 18 个动作（<code>exec</code> / <code>connect</code> / 一次性触发类）明确标为不可验证，
              因为输出只存在于目标机器或瞬时通道上（<code>126 + 18 = 144</code>；运行时合并手写与自动规则去重后共 131 条有效规则）。
            </P>
            <Note tone="warn" title="这条要写清楚">
              把 weak 验证包装成 strong，等于给自己发一张假的验收单。
              所以平台里有一个视图专门列未验证的写入（<code>v_unverified_writes</code>），
              它应该是空的，不空就说明有写操作没走完闭环。
            </Note>
          </section>

          {/* 05 */}
          <section className="doc-section">
            <H2 id="tools" num="05">AI 工具面</H2>
            <P>
              工具不是接口的镜像，是动作的语义聚合。工具声明里写死三件事：动作清单、每个动作的
              风险等级、风险上限。
            </P>
            <Code label="tools/catalog.yaml 摘录">{`- name: cicd_k8s_pods
  service: cicd
  resource: k8s_pods
  risk_max: destructive
  actions:
    - { id: get_pods, action: get,    risk: read,        method: GET,    gw_path: /cicd/api/k8s/clusters/{cluster_id}/pods }
    - { id: get_logs, action: get,    risk: read,        method: GET,    gw_path: /cicd/api/k8s/clusters/{cluster_id}/pods/{pod}/logs }
    - { id: delete,   action: delete, risk: destructive, method: DELETE, gw_path: /cicd/api/k8s/clusters/{cluster_id}/pods/{namespace}/{name} }
    - { id: exec,     action: exec,   risk: destructive, method: POST,   gw_path: /cicd/api/k8s/clusters/{cluster_id}/pods/{pod}/exec }`}</Code>
            <P>
              模型看到的是 <code>cicd_k8s_pods(action="get_pods", cluster_id=1)</code>，不是拼 URL。
              <strong>按动作风险裁剪可见性</strong>：只读模式下并不是粗暴隐藏整个工具，而是将工具内非 <code>read</code>
              的写 / 高危动作直接从 <code>action</code> 枚举中裁掉（裁剪后若无可读动作才整工具隐藏），
              模型连传入写动作参数的机会都没有。除 46 个契约工具外，MCP Server 另注册 4 个控制面工具与 1 个 <code>rag_query</code>，共 51 个 MCP 工具。
            </P>
            <Table
              head={["当前工具面", "数值"]}
              rows={[
                ["工具总数", "46"],
                ["read 工具 / write 工具 / destructive 工具", "13 / 8 / 25"],
                ["动作总数（read / write / destructive）", "270（126 / 107 / 37）"]
              ]}
              small
            />
            <H3>技能与记忆</H3>
            <Table
              head={["能力", "机制"]}
              rows={[
                ["技能（Skill）", "目录常驻（名字+一句说明进 prompt）/ 匹配预载（按问题分词，最多 1 个正文）/ 主动加载（模型调 load_skill）"],
                ["记忆", "会话历史（agent_session/message）+ 长期记忆（agent_memory）+ 历史检索（recall_history）"],
                ["记忆的删除", "软删除：归档后不再注入 prompt，但可恢复；淘汰走同一条路"]
              ]}
            />
            <Note title="计费">
              三段计价（缓存命中 / 未命中 / 输出）+ 峰谷半价。实测一次 4218 prompt
              （3968 命中 / 250 未命中 / 85 输出）= ¥0.001339，比「全按未命中」粗算省 6.6 倍。
              上下文工程不只是省钱，也更快。
            </Note>
          </section>

          {/* 06 */}
          <section className="doc-section">
            <H2 id="rag" num="06">知识库与检索</H2>
            <P>
              知识库解决的是「模型凭什么知道我们这台机器的约定」。它不是把文档塞进 prompt，
              而是先检索、再生成，并且每个回答都能指回具体文档块。
            </P>
            <Code label="两条链路">{`入库：文档 ─▶ 解析/清洗 ─▶ 分块 ─▶ embedding(1536) ─▶ pgvector
检索：问题 ─▶ embedding ─▶ 向量召回 ─▶ 阈值过滤 ─▶ 重排 ─▶ 拼上下文 ─▶ 生成（带出处）`}</Code>
            <Table
              head={["指标", "实测值", "怎么核的"]}
              rows={[
                ["语料", "23 篇 / 80 块 / 12,975 字", "select count(*), sum(length(content)) from chunks"],
                ["向量维度", "1536，全库一致", "select distinct vector_dims(embedding)"],
                ["块所属模型", "全部 text-embedding-v4", "chunks.embedding_model"],
                ["评测", "Recall 100% / MRR 0.967 / 拒答 100% / 误拒 0%", "logs/kb-eval/v10-chunker-fix.json"],
                ["全量重建", "23 篇 10.5 秒", "rebuild-embeddings.py --apply"],
                ["接口", "28 条业务接口（总路由 31 条）", "/openapi.json"]
              ]}
              small
            />
            <Note tone="warn" title="评测要看语料规模">
              23 篇、80 块的语料只有 12,975 字，这个规模下 Recall 100% 不难。
              真正的考验在千篇量级：分块策略、混合检索、重排都要重做。
              这组数字能证明链路是通的，不能证明它在你的资料上一定好用。
            </Note>
          </section>

          {/* 07 告警与响应 */}
          <section className="doc-section">
            <H2 id="alerting" num="07">告警与响应</H2>
            <P>
              别的平台把「监控」和「处置」做成两个产品，中间靠人肉接。这里是一条链：
              <strong>信号进来 → 归一与降噪 → 绑预案 → 跑编排 → 人批准 → 验证留痕</strong>。
              链上每一环都有边界，谁都不越界替别人干活。
            </P>
            <Table
              head={["环节", "能力", "边界"]}
              rows={[
                ["接入", "Alertmanager / Zabbix / CloudEvents / 通用 HTTP / 字段映射模板", "只收信号，不存指标与日志"],
                ["探测", "http / tcp / promql，配置驱动；连续失败 N 次才告警、连续成功 M 次才恢复（默认 N=2、M=1）", "单次抖动只改计数，不告警，也不会误关"],
                ["治理", "实体指纹去重 · 静默 · 抖动抑制 · 父告警压子告警", "抑制不等于丢弃，子告警仍可查"],
                ["关联", "最近变更（CICD）· 拓扑影响面快照（agent_api）", "不判根因，只给依据"],
                ["推送", "分级路由 · P0 升级 · 每日摘要（P2 + 抖动）", "抖动降为摘要，恢复正常推"],
                ["决策", "处置预案绑定（匹配 + 冷却，只点火）", "ZebraAlert 不执行处置"],
                ["执行", "ZebraJob：条件步骤 / 验证门禁 / 参数化 / 人工审批 / 失败中止", "不写业务逻辑"],
                ["把关", "多人审批 · 风险定档（声明只能加严）· 超时升级→宽限→中止", "身份取网关注入，不信任请求体"]
              ]}
            />
            <H3>三个必须写清楚的设计取舍</H3>
            <P>
              <strong>1. 父压子。</strong>一台宿主机挂了，下面几十个 pod 会同时炸。值班要的是
              「这个节点挂了，连带 59 条」，不是 60 条各自都在响。父一恢复，仍 firing 的子告警会
              重新推一次 —— 那才是真正要处理的那条。
            </P>
            <P>
              <strong>2. 审批人数由风险算。</strong>让填表的人自己决定要几个人批，等于把安全等级
              交给随手一选。DELETE +3、生产环境 +1、批量语义 +1，分数决定 1/2/3 人；
              声明值只能加严不能放宽 —— 把删库填成「1 人」不会生效。
            </P>
            <P>
              <strong>3. 新接一个源不改代码。</strong>字段映射模板只描述「怎么读字段」，
              用真实样本当场试映射；实体推断、指纹、去重仍走统一管线。
              否则每个源一套规则，平台会被拆成 N 个半成品。
            </P>
            <Note tone="warn" title="已知边界">
              拓扑影响面依赖 agent_api 的拓扑快照，匹配不到节点时明确显示「未知」——
              猜一个影响面比不显示更耽误排障。
            </Note>
          </section>

          {/* 08 */}
          <section className="doc-section">
            <H2 id="cicd" num="08">发布与基础设施</H2>
            <P>
              发布中心做三件事：把「项目 / 仓库 / 应用 / 环境」登记清楚，把构建和部署串成可重复的流水线，
              把每一次发布留成服务端记录。
            </P>
            <Table
              head={["环节", "实现", "留痕"]}
              rows={[
                ["触发", "手动 / 批量 / 定时；可指定版本（commit / tag / 时间戳）", "deploy_task"],
                ["构建", "Jenkins 流水线，构建模板 + 参数模板", "构建日志 + 镜像 tag"],
                ["部署", "K8s Deployment / 原生服务，按环境区分", "application_deployment"],
                ["审批", "生产发布可要求人工审批，超时自动拒绝", "deploy_approvals"],
                ["验证", "部署后健康检查（Pod 就绪、/healthz 探测）", "verify 结果写回任务"],
                ["回滚", "按版本回滚，保留 rollback_of 关系", "任务链"]
              ]}
            />
            <P>
              任务状态机：<code>PENDING / PENDING_APPROVAL → BUILDING → PUSHING → DEPLOYING → SUCCESS | FAILED | CANCELLED</code>，
              失败不是死路 —— 表格里每一行都有「重新发布」。
            </P>
            <H3>K8s 与主机</H3>
            <Table
              head={["对象", "能做什么"]}
              rows={[
                ["集群 / 工作负载", "查看、扩缩、重启、滚动更新、查看 Pod 与事件"],
                ["节点 / Pod", "只读诊断；容器终端（xterm）按权限开放"],
                ["Linux 机器", "登记、探活、批量命令（高危动作，需审批）"],
                ["镜像仓库 / Git 服务器", "登记与连通性探测"]
              ]}
            />
          </section>

          {/* 08 */}
          <section className="doc-section">
            <H2 id="audit" num="09">审计与回放</H2>
            <P>
              所有外部请求都经过网关，所以访问日志是完整的；所有 AI 动作都落在 <code>agent_*</code> 表里，
              所以「模型为什么这么做」可以事后回放。
            </P>
            <Table
              head={["表", "记录什么"]}
              rows={[
                ["gateway 访问日志", "时间、用户、方法、路径、状态码、耗时、IP、转发目标"],
                ["agent_trace", "一次会话的调用链（trace_id 串起整条）"],
                ["agent_tool_call", "每次工具调用：参数、结果、耗时、verify_status、rollback_of"],
                ["agent_approval", "审批单：谁发起、谁批、什么时候、批的还是拒的"],
                ["agent_incident", "事件状态机：observe → hypothesize → plan → awaiting_approval → acting → verifying → closed"]
              ]}
            />
            <P>
              审计回放页把一次 AI 调用链按时间轴摊开：模型 → 工具 → 审批 → 验证。
              它解决的不是「查日志」，而是回答「上周三 14:20 那次重启，是谁批的、批之前系统看到了什么」。
            </P>
          </section>

          {/* 09 */}
          <section className="doc-section">
            <H2 id="demo" num="10">一键演示栈</H2>
            <P>
              把整套平台装进 13 个常驻容器 + 1 个一次性种子，一条命令起，不需要模型 key
              —— 模型走容器内的桩服务。
            </P>
            <Code label="起 / 验 / 停">{`cd zebraops
bash demo/up.sh          # 构建 + 起栈 + 种数据
bash demo/verify.sh      # 验收（13 段断言）：健康检查、登录、数据、SSE 等
docker compose -p zebrademo -f demo/docker-compose.demo.yml down -v`}</Code>
            <Table
              head={["服务", "演示端口", "开发端口"]}
              rows={[
                ["web（nginx + 前端包）", "8080", "4120"],
                ["gateway", "5121", "4121"],
                ["rbac", "5122", "4122"],
                ["cicd", "5123", "4123"],
                ["rag", "5124", "4124"],
                ["agent-api", "5125", "4125"],
                ["xiaoma", "5126", "4126"],
                ["alert", "5127", "4127"],
                ["job", "5128", "4128"],
                ["stub（桩模型）", "5199", "4199"],
                ["slow（内网慢端点演练靶）", "容器内 5133", "—"],
                ["postgres", "55432", "15432"],
                ["redis", "56379", "6379"]
              ]}
              small
            />
            <Note title="为什么要独立隔离">
              演示栈用独立 project（<code>zebrademo</code>）、容器名（<code>demo-*</code>）、网络、卷，
              端口全部绑 <code>127.0.0.1</code>，和开发栈（<code>zebra-*</code>，4120-4128）互不影响。
              演示账号是 <code>admin / demo-admin-2026</code>（假值，仅本地）。
            </Note>
          </section>

          {/* 10 */}
          <section className="doc-section">
            <H2 id="deploy" num="11">部署与入口</H2>
            <P>
              官网是纯静态产物，跑在 Cloudflare Workers 上，与这台机器无关；
              运维台和 Jenkins 是「本机跑通」形态：服务绑 127.0.0.1，经 Cloudflare Tunnel 进来，
              不做端口映射、不需要公网 IP。
            </P>
            <Table
              head={["域名", "指向", "保护"]}
              rows={[
                ["zops.org.cn / www.zops.org.cn", "Cloudflare Workers 静态资源（dist）", "公开"],
                ["web.zops.org.cn", "同上（旧入口，保留兼容）", "公开"],
                ["zebra.zops.org.cn", "本机 18080（nginx：托管前端 dist + 反代 API）", "访问控制（SSO / Access）"],
                ["jenkins.zops.org.cn", "本机 9080", "访问控制（SSO / Access）"],
              ]}
            />
            <Note tone="warn" title="生产化要改的三件事">
              ① HTTPS 终止放到网关或边缘；② 密钥进密钥管理，不能留在 <code>.env</code>；
              ③ 审计表按时间分区。这三条没做，就不该对外承诺 SLA。
            </Note>
          </section>

          {/* 11 */}
          <section className="doc-section">
            <H2 id="design" num="12">设计系统</H2>
            <P>
              基础是着色的黑白灰，强调靠<strong>反白</strong>而不是换色。官网在此之上只加一个跳色——<strong>安全橙</strong>，且只落在标点级位置（章节小方块、编号、主按钮、hover），不堆色、不做渐变。控制台沿用同一套黑白灰 token。
            </P>
            <Table
              head={["颜色", "色值", "用在哪"]}
              rows={[
                ["墨", "#141311", "浅色区正文"],
                ["黑", "#08090B", "主视觉、品牌、深色区背景"],
                ["白", "#FDFDFB", "浅色区底色、深色区强调与主文字"],
                ["灰", "#7C7C77", "层次、辅助信息、界面细节（深色下提亮到 #8F8F8A）"],
                ["深灰", "#151517", "产品展示、数据面板、卡片"]
              ]}
            />
            <Table
              head={["规则", "约定"]}
              rows={[
                ["强调色", "默认跟随明暗（浅底墨 / 深底白）；用户可自定义，但对比度 < 3:1 时交互元素自动退回默认"],
                ["官网跳色", "安全橙 #f97316，仅用于标点级强调（小方块 / 编号 / 主按钮 / hover）"],
                ["状态色", "success / warning / danger 低饱和，面积 < 5%，底色一律中性灰"],
                ["字体", "DM Sans + Noto Sans SC；数字、ID、路径一律等宽（DM Mono）"],
                ["动效", "只有两种：入场位移淡入、加载呼吸；prefers-reduced-motion 下关闭"],
                ["禁止", "渐变文字、玻璃拟态、霓虹光晕、AI 紫 / 科技青绿、无来源的百分比"]
              ]}
            />
          </section>

          {/* 12 */}
          <section className="doc-section">
            <H2 id="repos" num="13">仓库地图</H2>
            <Table
              head={["仓库", "职责", "技术栈"]}
              rows={[
                ["zebra-admin", "管理控制台：业务页 + AI 页 + 小马入口", "React 19 + Vite + antd 5"],
                ["zebra-gateway", "API 网关：JWT、动态路由、访问日志", "Go / Gin"],
                ["zebra-rbac", "权限中心：用户、组、角色、菜单、组织", "FastAPI + PG"],
                ["zebra-cicd", "发布中心 + 基础设施 + K8s 操作", "Go / Gin"],
                ["zebra-rag", "知识库：入库、检索、评测", "FastAPI + pgvector"],
                ["zebra-agent", "工具面（MCP）、控制面、小马助手、架构文档", "Python"],
                ["zebra-alert", "告警接入 / 治理 / 路由 / 值班 / 事件聚合", "FastAPI + PG"],
                ["zebra-job", "调度内核：定时、编排、审批、风险定档", "FastAPI + PG"],
                ["zebra-demo", "一键演示栈源仓：13 常驻容器编排、种子、13 段验收", "Docker Compose"],
                ["zebraops", "项目门面 + 同步演示栈 + 平台运维与开源治理文档", "Docs + Docker Compose"],
                ["zebra-web", "对外官网（4 个独立 HTML 多页入口，本页所在仓库）", "React 18 + Vite"]
              ]}
            />
            <P>
              十一个公开仓库（托管于 GitHub <code>ZebraOps</code> 组织，Apache-2.0）、一套 PostgreSQL 实例（6 个业务库）。
              架构与设计说明的原始文档放在 ZebraAgent 的 <code>docs/</code> 与 zebraops 的 <code>docs/</code> 下
              （ARCHITECTURE、AI-NATIVE、RAG-ARCHITECTURE、operations 等），这份文档是它们的对外整理版。
              本页代码在 zebra-web 仓库。
            </P>
          </section>

          {/* 14 */}
          <section className="doc-section">
            <H2 id="limits" num="14">已知边界</H2>
            <P>这一节只写没做好的地方，不做修饰。</P>
            <Table
              head={["边界", "现状"]}
              rows={[
                ["验证强度", "126 条规则里 66 条是 weak（只证明 2xx），strong 47、medium 13；weak 还在继续收敛"],
                ["删除类动作", "写模式只放开 read / write，delete 仍不暴露给模型"],
                ["外部 MCP 服务器", "已支持 stdio / HTTP 常驻会话接入小马 runtime，暂做 60s 清单缓存（无热推送通知）"],
                ["多租户", "没有做租户隔离，一套部署服务一个团队"],
                ["高可用", "全部单实例，PG 无主从，重启即中断"],
                ["权限缓存", "网关侧带 TTL 缓存，改权限后最长 TTL 才生效"],
                ["审计分区", "未分区，量大后需要按时间切分"],
                ["官网内容", "营销文案与 AI 示意基于演示环境，非生产数据"]
              ]}
            />
            <Note title="为什么要把这些写出来">
              一个运维平台最容易被高估的地方就是「它能自己修」。上面这些边界决定了它现在能承担什么：
              能承担「有人在环里的加速」，还不能承担「无人值守的自愈」。
            </Note>
          </section>

          {/* 15 相关文档与参与 */}
          <section className="doc-section">
            <H2 id="links" num="15">相关文档与参与</H2>
            <P>
              这是对外整理版。完整文档在开源仓库里，按需深入：
            </P>
            <Table
              head={["想了解", "去哪里"]}
              rows={[
                ["开源许可证 / 安全 / 贡献 / 商标", <><a href="https://github.com/ZebraOps/zebraops" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>zebraops</a>：LICENSE、SECURITY.md、CONTRIBUTING.md、CODE_OF_CONDUCT.md、TRADEMARK.md</>],
                ["部署 / 升级 / 备份恢复 / 排障 / 配置 / 容量", <a href="https://github.com/ZebraOps/zebraops/tree/main/docs/operations" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>zebraops/docs/operations/</a>],
                ["用户手册 / FAQ / 术语表", <><a href="https://github.com/ZebraOps/zebraops/tree/main/docs/user-guide" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>zebraops/docs/user-guide/</a>、<a href="https://github.com/ZebraOps/zebraops/blob/main/docs/glossary.md" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>docs/glossary.md</a></>],
                ["文档总规划（索引 42 项）", <a href="https://github.com/ZebraOps/zebraops/blob/main/docs/DOCS-PLAN.md" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>zebraops/docs/DOCS-PLAN.md</a>],
                ["演示栈源仓（编排 / 种子 / 验收）", <a href="https://github.com/ZebraOps/zebra-demo" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>zebra-demo</a>],
                ["各服务的数据表 / 配置 / 错误码", "各仓 docs/schema.md、docs/configuration.md、docs/errors.md"],
                ["源码（11 个公开仓，Apache-2.0）", <>GitHub：<a href="https://github.com/ZebraOps" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>github.com/ZebraOps</a>（<a href="https://github.com/ZebraOps/zebraops" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>zebraops</a> · <a href="https://github.com/ZebraOps/zebra-demo" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>zebra-demo</a> · <a href="https://github.com/ZebraOps/zebra-admin" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>zebra-admin</a> · <a href="https://github.com/ZebraOps/zebra-gateway" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>zebra-gateway</a> · <a href="https://github.com/ZebraOps/zebra-rbac" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>zebra-rbac</a> · <a href="https://github.com/ZebraOps/zebra-cicd" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>zebra-cicd</a> · <a href="https://github.com/ZebraOps/zebra-rag" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>zebra-rag</a> · <a href="https://github.com/ZebraOps/zebra-agent" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>zebra-agent</a> · <a href="https://github.com/ZebraOps/zebra-alert" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>zebra-alert</a> · <a href="https://github.com/ZebraOps/zebra-job" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>zebra-job</a> · <a href="https://github.com/ZebraOps/zebra-web" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>zebra-web</a>）</>]
              ]}
              small
            />
            <P>
              欢迎参与：提 issue、贡献代码，或联系作者交流。
            </P>
          </section>

          <footer className="doc-foot">
            <div>
              <b>ZebraOps</b> · 黑白分明 运维有道
            </div>
            <div className="doc-foot-links">
              <a href="/">返回首页</a>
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
