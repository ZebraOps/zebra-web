import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";
import "./docs.css";
import { SiteHeader } from "./site-header.jsx";
import { Badge, Cards, Code, DocTabs, H2, H3, LinkBar, Note, P, PrevNext, Steps, Table } from "./doc-ui.jsx";
import { ALL_DOCS, DOC_GROUPS } from "./docs-meta.js";
import { readLang, saveLang } from "./lang.js";

const gh = (repo, text) => (
  <a href={`https://github.com/ZebraOps/${repo}`} target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>
    {text || repo}
  </a>
);

const ghDoc = (path) => `https://github.com/ZebraOps/zebraops/blob/main/${path}`;
const ghTree = (path) => `https://github.com/ZebraOps/zebraops/tree/main/${path}`;

const zhChapters = {
  overview: () => (
    <section className="doc-section">
      <H2 id="overview" num="01">快速认识</H2>
      <P lead>
        ZebraOps 是一套 Apache-2.0 开源的 AI Native 运维平台：底层是微服务 + RBAC 底座，上层是一套受治理的 MCP 工具面与运维助手「小马」。
      </P>
      <P>
        传统运维 AI 往往落入两个极端：要么给模型超管权限（做错了拦不住），要么只能只读问答（真正耗时的变更干不了）。
        ZebraOps 的答案很简单——模型只能调<strong>登记过的工具</strong>，权限跟随<strong>发起人 JWT</strong>，所有写操作强制走完{" "}
        <code>dry-run → 人工审批 → 执行 → Verify → 可回滚</code>。
      </P>
      <Cards
        cols={3}
        items={[
          { title: "不直连 DB / K8s", badge: <Badge tone="accent">硬边界</Badge>, desc: "小马进程没有任何数据库或集群客户端，一切动作都是 MCP 工具调用。", meta: "代码审查强制阻断" },
          { title: "授权只在网关", badge: <Badge tone="read">on-behalf-of</Badge>, desc: "工具携带发起人 JWT，实际权限 = 发起人权限 ∩ 工具上限，越权返回 403。", meta: "工具层不兜底" },
          { title: "严禁模型自批", badge: <Badge tone="danger">人工把关</Badge>, desc: "所有 /approve、/reject、/decide 端点在契约生成阶段全局硬排除。", meta: "模型永不可见" }
        ]}
      />
      <H3>平台规模基线（2026-12 实测）</H3>
      <Table
        head={["指标", "实测值", "验证来源"]}
        rows={[
          ["业务路由 / 暴露动作", "367 条路由 → 排除 29 条 → 338 个动作（read 159 / write 131 / destructive 48）", "contracts/routes_actual.yaml"],
          ["MCP 工具面", "67 契约工具（cicd 32 · alert 15 · rbac 13 · job 6 · gateway 1）+ 4 控制面 + 1 rag_query = 72", "tools/catalog.yaml + server.py"],
          ["写操作验证", "179 个非只读动作 = 149 条生成规则（strong 112 · medium 15 · weak 22）+ 30 不可验证（未覆盖 0；合并 154）", "gen_verify_all.py --check"],
          ["热生效配置", "35 项 / 7 组（默认 30s 热拉取）", "db/settings_schema.sql"],
          ["标准资产与技能", "20 套标准预案 + 11 项排障技能", "agent_api/asset_pack.py"],
          ["知识库评测", "23 篇 / 80 块 · Recall@5 100% / MRR@5 0.967（64 用例）", "logs/kb-eval/"],
          ["管理控制台", "7 个一级菜单组 / 46 个叶页面 / 52 条页面路由", "ZebraAdmin/src/router/"]
        ]}
        small
      />
      <LinkBar
        label="深入阅读"
        links={[
          ["快速开始", ghDoc("docs/user-guide/quickstart.md")],
          ["术语表", ghDoc("docs/glossary.md")],
          ["架构决策 ADR", ghTree("docs/adr")]
        ]}
      />
    </section>
  ),

  capabilities: () => (
    <section className="doc-section">
      <H2 id="capabilities" num="02">核心能力</H2>
      <P lead>
        平台将日常值班排障、发布变更、知识检索与 AI 协同全部串在一条可审计、可回放的链路上。
      </P>
      <Cards
        cols={2}
        items={[
          { title: "统一入口与权限", badge: <Badge tone="muted">Gateway + RBAC</Badge>, desc: "JWT 鉴权、动态路由、访问审计、资源级作用域，并提供四层权限与爆炸半径透视（支持按用户/角色模拟及 CSV 导出）。", meta: "/governance/logs · /agent/capabilities" },
          { title: "三合一统一审批中心", badge: <Badge tone="accent">Human-in-the-loop</Badge>, desc: "在一个收件箱聚合 AI 写操作、编排预案与生产发布三类审批，顶栏实时显示待办角标；支持导出带 SHA-256 摘要的只读证据单。", meta: "/agent/approvals" },
          { title: "交互式服务拓扑", badge: <Badge tone="muted">4 Views</Badge>, desc: "内置「业务服务 / 本地全栈 / 网络架构 / 发布链路」四视图，支持动态流量与告警红脉冲、节点拖拽持久化、滚轮缩放、全屏巡检与详情抽屉。", meta: "/agent/topology" },
          { title: "告警与自愈编排", badge: <Badge tone="read">20 Playbooks</Badge>, desc: "多源接入、指纹去重、父压子抑制、值班排班、风险自动定档（1/2/3 人审批）；内置 20 套标准预案包与无副作用沙盒干跑演练。", meta: "/alerts · /playbooks · /jobs" },
          { title: "发布与基础设施", badge: <Badge tone="write">Watch Guard</Badge>, desc: "构建模板、Deployment SSA、HTTP/exec 探针、batch-command 双步确认；非回滚发布成功后自动进入观察窗，遇未静默 P0/P1 自动拉起回滚审批。", meta: "/publish/tasks · /infra/*" },
          { title: "知识库与小马 AI", badge: <Badge tone="accent">Failover + Billing</Badge>, desc: "混合检索（向量 + pg_trgm + rerank）；四类现场带证据一键唤起小马；支持主备模型自动降级、全渠道流式账单熔断与复盘草稿飞轮。", meta: "/knowledge/* · /agent/models" }
        ]}
      />
      <LinkBar
        label="深入阅读"
        links={[
          ["完整用户手册", ghTree("docs/user-guide")],
          ["常见问题 FAQ", ghDoc("docs/user-guide/faq.md")]
        ]}
      />
    </section>
  ),

  architecture: () => (
    <section className="doc-section">
      <H2 id="architecture" num="03">系统架构与数据</H2>
      <P lead>
        平台由 <strong>8 个业务服务（9 个运行进程）</strong> 与 <strong>5 类基础设施</strong> 组成；浏览器与小马均只经 <code>ZebraGateway :4121</code> 访问后端。
      </P>
      <Code label="全链路请求与控制流">{`浏览器 ──▶ ZebraAdmin :4120 ──▶ ZebraGateway :4121（JWT / 权限判定 / 访问审计）
                                      │
   ┌──────────┬──────────┬────────────┼────────────┬──────────┐
   ▼          ▼          ▼            ▼            ▼          ▼
 RBAC       CICD        RAG      agent_api       Alert       Job
:4122      :4123       :4124       :4125         :4127      :4128
   └──────────┴──────────┴────────────┼────────────┴──────────┘
                                      ▼
                     PostgreSQL 16 (pgvector) :15432  ·  Redis :6379

小马 :4126 ──MCP(stdio)──▶ MCP Server（72 工具）──HTTP + 发起人 JWT──▶ Gateway :4121`}</Code>
      <DocTabs
        tabs={[
          {
            label: "网关路由与前缀重写（7 条）",
            content: (
              <Table
                head={["网关前缀", "目标服务", "rewrite", "职责"]}
                rows={[
                  ["/rbac", "ZebraRBAC :4122", "/api", "用户、角色、权限点、菜单、组织与授权判定"],
                  ["/cicd", "ZebraCICD :4123", "\"\"", "应用、构建、发布、K8s 集群、主机与发布审批"],
                  ["/rag", "ZebraRAG :4124", "/api", "集合、文档、切片、版本、混合检索与流式问答"],
                  ["/agent/api", "agent_api :4125", "/api", "事件、审批、拓扑、观察窗、预案干跑、复盘与平台设置"],
                  ["/assistant", "小马 :4126", "\"\"", "SSE 对话、会话、记忆、模型容灾、账单与爆炸半径"],
                  ["/alert", "ZebraAlert :4127", "/alert", "告警接入、去重抑制、值班排班、探针与事件聚合"],
                  ["/job", "ZebraJob :4128", "/job", "调度内核、多步编排、并发组、风险定档与审批"]
                ]}
                small
              />
            )
          },
          {
            label: "PostgreSQL 数据库分层（6 库）",
            content: (
              <Table
                head={["数据库", "核心表与内容"]}
                rows={[
                  ["zebra_rbac", "用户（superuser=\"0\" 为超管）、角色、权限点、菜单、user_grants、role_repos、role_collections"],
                  ["zebra_gateway", "service_routes、whitelist_routes、gateway_access_log（访问审计）"],
                  ["zebra_cicd", "应用、发布任务、deploy_approvals / snapshots、观察窗表，以及 agent_* 控制面与审计表"],
                  ["zebra_rag", "collections、documents、chunks（1536 维 pgvector）、document_versions、query_history（含 token 计费）"],
                  ["zebra_alert", "18 张表 + 8 视图：告警、事件时间线、静默、探针、路由、值班、预案与演练记录"],
                  ["zebra_job", "5 张表 + 3 视图：jobs、job_runs、job_locks、job_approvals、job_approval_rules"]
                ]}
                small
              />
            )
          }
        ]}
      />
      <Note title="为什么 agent_* 控制面与审计表放在 zebra_cicd 库">
        <code>agent_tool_call</code> 与观察窗守卫需要直接关联发布记录与版本快照，跨库无法 JOIN；生产大流量场景下建议对审计表按时间分区。
      </Note>
      <LinkBar
        label="深入阅读"
        links={[
          ["数据模型总览", ghDoc("docs/data-model.md")],
          ["API 索引", ghDoc("docs/api/README.md")]
        ]}
      />
    </section>
  ),

  access: () => (
    <section className="doc-section">
      <H2 id="access" num="04">权限与安全边界</H2>
      <P lead>
        平台采用<strong>默认拒绝（Default Deny）</strong>与<strong>四层收敛</strong>模型：同一套小马助手，管理员与只读用户看到的工具与数据完全不同。
      </P>
      <Table
        head={["层级", "控制范围", "实现机制"]}
        rows={[
          ["1 功能与菜单", "能否访问页面与 API", "RBAC role_functions/menus ∪ user_grants（网关 300s 缓存，可调 /__internal/purge-auth-cache 刷新）"],
          ["2 数据作用域", "能看哪些项目与知识集合", "网关透传 X-Allowed-Repos / X-Allowed-Collections（并集规则，空即无权）"],
          ["3 AI 能力可见面", "模型能看见哪些工具与技能", "/agent/capabilities 白名单；只读模式下从工具 action 枚举直接裁剪写动作"],
          ["4 爆炸半径透视", "授权后实际影响哪些写操作", "GET /assistant/capabilities/blast-radius 逐用户/角色模拟并标注 Verify 强度"]
        ]}
      />
      <H3>on-behalf-of：AI 的权限永远不会大于发起人</H3>
      <Code label="授权透传链路">{`用户发起对话（JWT = user:12）
  └─▶ 小马 runtime 原样透传该用户 JWT（不用超管账号）
        └─▶ MCP Server ─▶ Gateway :4121
              └─▶ RBAC 判定：user:12 的角色 + user_grants 是否放行当前 method + uri`}</Code>
      <Note title="排障提示：ZebraRBAC 的 superuser == &quot;0&quot;">
        <code>users.superuser</code> 为字符串列：<code>&quot;0&quot;</code> 代表超级管理员，<code>&quot;10&quot;</code> 代表普通用户。
        RBAC 自身管理类写接口除网关校验外，还依赖 <code>get_current_active_superuser</code> 二次校验（非超管返回 HTTP 400）。
      </Note>
      <LinkBar
        label="深入阅读"
        links={[
          ["单网关 on-behalf-of ADR", ghDoc("docs/adr/0001-single-gateway-on-behalf-of.md")],
          ["错误码说明", ghDoc("docs/errors.md")]
        ]}
      />
    </section>
  ),

  "ai-loop": () => (
    <section className="doc-section">
      <H2 id="ai-loop" num="05">AI 工具面与写闭环</H2>
      <P lead>
        工具目录 <code>tools/catalog.yaml</code> 从后端真实路由自动生成（<strong>367 → 67 契约工具 / 338 个动作</strong>），加 4 个控制面工具与 <code>rag_query</code>，共 <strong>72 个 MCP 工具</strong>。
      </P>
      <Steps
        items={[
          { title: "dry_run 预览", desc: "计算预期变更与风险等级，不真实调用后端、不落审批单。" },
          { title: "人工审批（approval）", desc: "采集 pre_state 快照并生成 agent_approval；若被拒绝，事件自动从 awaiting_approval 回退至 plan 重做方案。" },
          { title: "两阶段执行（execute）", desc: "携带 approval_id 调用网关，先写 in-flight 预记账，完成后回写终态（中断由 v_orphan_writes 对账）。" },
          { title: "自动回查验证（verify）", desc: "按三层合并规则（154 条运行时有效规则）回查业务状态，结果落 verify_status。" },
          { title: "快照回滚（rollback）", desc: "依据 pre_state 与 rollback_rules 白名单字段撤回变更，并记录 rollback_of 关联原记录。" }
        ]}
      />
      <H3>验证规则质量门禁（179 个写操作 · 0 未覆盖）</H3>
      <Table
        head={["档位", "数量", "含义与约束"]}
        rows={[
          [<Badge tone="read">strong</Badge>, "112", "断言具体业务字段或回读 ID 一致，不只是判 200"],
          [<Badge tone="write">medium</Badge>, "15", "按返回 ID 或列表存在性做回查校验"],
          [<Badge tone="muted">weak</Badge>, "22", "仅确认 2xx（多为无持久状态探测/触发接口），单测硬门禁 <= 25"],
          [<Badge tone="danger">unverifiable</Badge>, "30", "显式标注客观原因（如 exec / connect / 瞬时通道）"]
        ]}
        small
      />
      <Note title="模型容灾与全渠道统一计费">
        模型 API Key 以 Fernet 密文存储（只写不读），支持配置 <code>fallback_model_id</code>（429/5xx/超时自动单次切换备选模型）。
        <code>assistant/billing.py</code> 统一合并小马（同步/流式）与 RAG 问答 Token/费用，支持日/月预算告警（<code>ModelBudgetExceeded</code>）与超额自动降级只读熔断。
      </Note>
      <LinkBar
        label="深入阅读"
        links={[
          ["工具面生成 ADR", ghDoc("docs/adr/0002-generated-tool-surface.md")],
          ["写闭环 ADR", ghDoc("docs/adr/0003-write-closed-loop.md")]
        ]}
      />
    </section>
  ),

  subsystems: () => (
    <section className="doc-section">
      <H2 id="subsystems" num="06">四大业务引擎</H2>
      <P lead>
        知识库、告警、调度与发布四个子系统各自边界清晰，通过网关、事件与审批中心协同成闭环。
      </P>
      <DocTabs
        tabs={[
          {
            label: "ZebraRAG · 知识库",
            content: (
              <>
                <P>按 Markdown 结构切片 + 内容哈希增量索引 + 版本快照回滚；检索采用 <code>pgvector</code> 余弦向量与 <code>pg_trgm</code> 关键词加权 RRF + Cross-Encoder Rerank（阈值 <code>0.45</code>）。</P>
                <Note tone="warn" title="草稿隔离机制（重要）">
                  在线检索（<code>/api/query</code>、<code>/api/query/stream</code>、<code>/api/search</code>）自动排除{" "}
                  <code>archived</code> 与 <code>draft</code> 文档。已结案 Incident 与审计 Trace 可一键沉淀{" "}
                  <code>status=&quot;draft&quot;</code> 复盘草稿，人工审核切换为 <code>published</code> 后才会被小马召回。
                </Note>
              </>
            )
          },
          {
            label: "ZebraAlert · 告警",
            content: (
              <>
                <P>支持 Alertmanager / Zabbix / CloudEvents / 通用 HTTP 四类源与字段映射向导（贴样例自动推断规则）；实体指纹去重、父压子抑制、抖动转每日摘要、L4 事件簇聚合及值班排班（节假日 + 飞书 <code>@</code> 到人）。</P>
                <P>对外暴露 <strong>15 个 MCP 工具</strong>；内置 <strong>20 套标准预案包</strong>，支持无副作用沙盒干跑演练（实测只读 <code>GET</code>、拦截写操作与审批外呼，记录 <code>drilled / drill_failed</code>）。</P>
              </>
            )
          },
          {
            label: "ZebraJob · 调度编排",
            content: (
              <>
                <P>cron / interval 定时调度、多步编排、连续并发组（<code>MAX_PARALLEL = 4</code>）、瞬时故障重试与指数退避；审批人数由风险评分自动决定（DELETE +3、生产 +1、批量 +1 → 1/2/3 人，声明只能加严）。</P>
                <P>对外暴露 <strong>6 个 MCP 工具</strong>（<code>approvals/{`{id}`}/decide</code> 全局硬排除，防止模型自批）；待审批单自动汇聚到控制台统一审批中心。</P>
              </>
            )
          },
          {
            label: "ZebraCICD · 发布",
            content: (
              <>
                <P><code>Deployment</code> 采用 dynamic client Server-Side Apply；支持 HTTP / <code>exec</code> SPDY 探针、<code>batch-command</code> 两步 <code>confirm_token</code> 与飞书文本通知（终态 + 审批流转）。</P>
                <P>非回滚发布成功后自动进入<strong>发布后观察窗</strong>（默认 10 分钟），若关联服务出现未静默 P0/P1 告警，自动计算 YAML 快照 diff 并拉起回滚审批单。</P>
              </>
            )
          }
        ]}
      />
    </section>
  ),

  demo: () => (
    <section className="doc-section">
      <H2 id="demo" num="07">一键演示栈</H2>
      <P lead>
        最快上手方式：<strong>13 个常驻容器 + 1 个一次性种子</strong>，内置本地桩模型（zero API key），所有端口仅绑定 <code>127.0.0.1</code>。
      </P>
      <Steps
        items={[
          {
            title: "克隆总仓并一键启动",
            desc: "up.sh 会自动探测同级目录（兼容 PascalCase 与 kebab-case），完成构建、启栈与种子数据注入。",
            label: "SHELL",
            code: `git clone https://github.com/ZebraOps/zebraops.git\ncd zebraops\nbash demo/up.sh`
          },
          {
            title: "运行 13 段端到端验收",
            desc: "覆盖全部健康探针（含 /job/health 与 slow:5133）、401 鉴权拦截、SSE 对话、映射向导、并发组加速比与审批队列。",
            label: "SHELL",
            code: `bash demo/verify.sh`
          },
          {
            title: "登录控制台体验",
            desc: "访问 http://127.0.0.1:8080/login ，使用演示账号 admin / demo-admin-2026（仅限本地演示）。"
          },
          {
            title: "停止与清理",
            desc: "需要释放内存与数据卷时执行：",
            label: "SHELL",
            code: `docker compose -p zebrademo -f demo/docker-compose.demo.yml down -v`
          }
        ]}
      />
      <H3>演示端口与开发端口对照</H3>
      <Table
        head={["服务", "演示端口", "开发端口"]}
        rows={[
          ["ZebraAdmin（Web）", "8080", "4120"],
          ["ZebraGateway", "5121", "4121"],
          ["ZebraRBAC / CICD / RAG", "5122 / 5123 / 5124", "4122 / 4123 / 4124"],
          ["agent_api / 小马", "5125 / 5126", "4125 / 4126"],
          ["ZebraAlert / ZebraJob", "5127 / 5128（/job/health）", "4127 / 4128"],
          ["StubModel / slow（并发基准靶）", "5199 / 容器内 5133", "4199 / —"],
          ["PostgreSQL / Redis", "55432 / 56379", "15432 / 6379"]
        ]}
        small
      />
    </section>
  ),

  "local-stack": () => (
    <section className="doc-section">
      <H2 id="local-stack" num="08">本地全栈与监控</H2>
      <P lead>
        日常改代码联调推荐从 <code>ZebraAgent</code> 一键拉起基础设施、后端服务与前端 Vite（约 40–45 秒）。
      </P>
      <DocTabs
        tabs={[
          {
            label: "Windows PowerShell 全栈启动",
            content: (
              <Code label="PowerShell">{`# 首次克隆：复制模板（切勿提交 .env）\nCopy-Item deploy/.env.example deploy/.env\nCopy-Item deploy/local/stack.env.example deploy/local/stack.env\n\n# 拉起全栈（等每个端口真正监听就绪）\n$env:ZEBRAOPS_ROOT = "F:/code/zebraops"\npowershell -NoProfile -ExecutionPolicy Bypass -File deploy/local/start-all.ps1`}</Code>
            )
          },
          {
            label: "可选监控栈（约 322 MB 内存）",
            content: (
              <Code label="VictoriaMetrics + Grafana + vmalert">{`# 复用 ZebraAlert 统一降噪，不装第二套 Alertmanager\ndocker compose -p zebramon -f deploy/monitoring/docker-compose.monitoring.yml --env-file deploy/.env up -d\n\n# Grafana: http://127.0.0.1:3000（22 块面板已 provision）\n# VictoriaMetrics: http://127.0.0.1:8428（保留 90 天，12 个目标）\n# vmalert: :8880（17 条告警 + 3 条 SLO recording）→ alert-shim :9094 → ZebraAlert :4127`}</Code>
            )
          }
        ]}
      />
      <Note tone="warn" title="容器内热拉取 platform_config（35 项）必配">
        <code>ZebraCICD</code> / <code>ZebraRAG</code> / <code>ZebraRBAC</code> 默认读取{" "}
        <code>http://127.0.0.1:4125/internal/settings/effective</code>。容器部署时必须显式注入{" "}
        <code>ZEBRA_SETTINGS_URL=http://host.docker.internal:4125/internal/settings/effective</code> 与{" "}
        <code>ZEBRA_INTERNAL_TOKEN</code>，否则会静默回退代码默认值。
      </Note>
      <LinkBar
        label="深入阅读"
        links={[
          ["部署指南", ghDoc("docs/operations/deploy.md")],
          ["配置参考", ghDoc("docs/operations/config.md")],
          ["排障手册", ghDoc("docs/operations/troubleshooting.md")]
        ]}
      />
    </section>
  ),

  deploy: () => (
    <section className="doc-section">
      <H2 id="deploy" num="09">入口与生产化</H2>
      <P lead>
        对外官网与系统文档为纯静态多页产物（Cloudflare Workers），运维控制台通过 Cloudflare Tunnel 安全暴露，宿主机无需公网 IP。
      </P>
      <Table
        head={["域名", "指向", "访问控制"]}
        rows={[
          ["zops.org.cn / www / web", "Cloudflare Workers 静态资源（dist）", "公开（push main 自动部署）"],
          ["zebra.zops.org.cn", "本机 18080（nginx：前端 dist + API 反代）", "SSO / Access"],
          ["jenkins.zops.org.cn", "本机 9080", "SSO / Access"]
        ]}
      />
      <Note tone="warn" title="对外承诺生产 SLA 前必做三件事">
        ① 将 HTTPS 终止放到网关或边缘；② 所有启动密钥迁入 KMS/Vault（不留在 <code>.env</code>）；
        ③ 对 <code>gateway_access_log</code> 与 <code>agent_*</code> 审计表做按时间分区并定期执行恢复演练。
      </Note>
      <LinkBar
        label="运维手册"
        links={[
          ["升级指南", ghDoc("docs/operations/upgrade.md")],
          ["备份与恢复", ghDoc("docs/operations/backup-restore.md")],
          ["容量规划", ghDoc("docs/operations/capacity.md")],
          ["SLO 定义", ghDoc("docs/operations/slo.md")]
        ]}
      />
    </section>
  ),

  repos: () => (
    <section className="doc-section">
      <H2 id="repos" num="10">仓库地图与测试</H2>
      <P lead>
        全部 <strong>11 个公开仓库</strong>托管于 {gh("", "github.com/ZebraOps")}（Apache-2.0）。前置工具：Go 1.24/1.25、Python 3.11+、Node 18/20+、PostgreSQL 16（<code>pgvector</code> + <code>pg_trgm</code>）、Redis 与 Docker Desktop。
      </P>
      <Table
        head={["仓库", "职责与技术栈", "测试命令与当前基线"]}
        rows={[
          [gh("zebra-agent"), "Python · 控制面 / MCP / 小马 / 自检", "pytest tests（127）· check-all --fast（11 项）"],
          [gh("zebra-admin"), "React 19 + Vite + antd 5 · 控制台", "npm run typecheck · vitest run（17）"],
          [gh("zebra-gateway"), "Go 1.24 / Gin · 鉴权与动态路由", "go test ./...（90）"],
          [gh("zebra-rbac"), "FastAPI · 身份、权限与资源作用域", "pytest（122）"],
          [gh("zebra-cicd"), "Go 1.25 / Gin · 发布、K8s 与审批", "go test ./...（175）"],
          [gh("zebra-rag"), "FastAPI + pgvector · 混合检索与评测", "pytest（118，zebra_rag_test 库）"],
          [gh("zebra-alert"), "FastAPI · 告警、值班与干跑预案", "pytest（74 离线）+ acceptance.py（21）"],
          [gh("zebra-job"), "FastAPI · 调度、并发组与风险定档", "pytest（35）"],
          [gh("zebra-demo"), "Docker Compose · 演示栈源仓", "bash demo/verify.sh（13 段断言）"],
          [gh("zebraops"), "Docs + 同步演示栈 · 平台总文档", "静态与编排 CI 校验"],
          [gh("zebra-web"), "React 18 + Vite · 官网与系统文档", "npm run build + dist 完整性校验"]
        ]}
        small
      />
      <LinkBar
        label="开发参考"
        links={[
          ["本地开发指南", ghDoc("docs/development.md")],
          ["代码规范", ghDoc("docs/coding-standards.md")],
          ["文档总规划（42 项）", ghDoc("docs/DOCS-PLAN.md")]
        ]}
      />
    </section>
  ),

  workflow: () => (
    <section className="doc-section">
      <H2 id="workflow" num="11">新增接口与工具</H2>
      <P lead>
        后端新增或修改接口后，小马不会自动看见它——必须在 <code>ZebraAgent</code> 执行以下三步契约同步与质量门禁：
      </P>
      <Steps
        items={[
          {
            title: "抽取并校验真实路由契约",
            desc: "扫描各后端仓库源码，更新 contracts/routes_actual.yaml（367 条路由）。",
            label: "SHELL",
            code: `python scripts/extract_routes.py <zebraops_root> contracts/routes_actual.yaml\npython contracts/check_contracts.py`
          },
          {
            title: "重生成 MCP 工具目录与验证规则",
            desc: "全局排除 /approve、/reject、/decide，强制 weak <= 25 与 0 未覆盖。",
            label: "SHELL",
            code: `python tools/gen_catalog.py\npython tools/gen_verify_all.py --check`
          },
          {
            title: "同步能力中心并跑自检 / 评测",
            desc: "同步至 DB 后，跑平台快速自检、Agent 行为基准与 RAG 评测。",
            label: "SHELL",
            code: `curl -X POST http://127.0.0.1:4126/assistant/capabilities/sync -H "Authorization: Bearer <TOKEN>"\npython deploy/scripts/check-all.py --fast     # 11 项平台自检\npython deploy/scripts/agent-eval.py --run     # 30 题 Agent 基准集\npython deploy/scripts/kb-eval.py --run        # 64 题 RAG 评测`
          }
        ]}
      />
      <Note tone="warn" title="三条高频踩坑提醒">
        ① <strong>不要并发跑两套 ZebraRAG 单测</strong>（如同时推送 ZebraRAG 与 ZebraAgent 的 pre-push 钩子），会抢同一测试库导致死锁；
        ② 前端类型检查准绳是 <code>npx tsc -b</code>（而非 <code>tsc --noEmit</code>）；
        ③ <code>ZebraRBAC</code> 登录接口 <code>/api/login/access-token</code> 仅接受 <code>application/json</code>。
      </Note>
    </section>
  ),

  design: () => (
    <section className="doc-section">
      <H2 id="design" num="12">规范、边界与参与</H2>
      <P lead>
        视觉克制、边界诚实：先把能做的做到可验证，再把还没做的明明白白写出来。
      </P>
      <H3>视觉规范（着色黑白灰 + 安全橙）</H3>
      <Table
        head={["Token", "色值", "用途"]}
        rows={[
          ["墨 / 黑", "#141311 / #08090B", "浅色区正文 / 深色区主背景"],
          ["白 / 灰", "#FDFDFB / #7C7C77", "浅色区底色 / 层次与辅助信息"],
          ["安全橙", "#F97316", "仅用于标点级强调（编号、主按钮、hover、当前章节）"]
        ]}
        small
      />
      <H3>当前已知边界</H3>
      <Table
        head={["边界", "现状"]}
        rows={[
          ["高危删除动作", "destructive 动作默认不对模型开放；write 模式仅放开 read / write"],
          ["weak 验证规则", "149 条基线规则中保留 22 条 weak（主要为无持久状态探测/触发，CI 硬上限 <= 25）"],
          ["单租户 / 单实例", "一套部署服务一个团队；PG 无主从，暂无 HA 与审计表时间分区"],
          ["网关权限缓存", "TTL 为 300s，变更权限后最长等一个 TTL 或触发内部 purge"],
          ["Agent 评测集", "30 题基准集默认基于确定性桩回归，商业模型长尾行为需持续观测线上指标"]
        ]}
        small
      />
      <LinkBar
        label="开源治理与联系"
        links={[
          ["贡献指南", ghDoc("CONTRIBUTING.md")],
          ["安全披露", ghDoc("SECURITY.md")],
          ["商业服务", "/services.html"],
          ["邮件联系", "mailto:iamnumachen@gmail.com"]
        ]}
      />
    </section>
  )
};

/* ---------------- 文档门户壳 ---------------- */
function Docs() {
  const initialId = () => {
    const raw = (window.location.hash || "").replace(/^#\/?/, "");
    return ALL_DOCS.some((d) => d.id === raw) ? raw : ALL_DOCS[0].id;
  };

  const [active, setActive] = useState(initialId);
  const [mode, setMode] = useState("focus"); // "focus" | "all"
  const [query, setQuery] = useState("");
  const [lang, setLang] = useState(readLang);
  const [showTop, setShowTop] = useState(false);
  const [enChapters, setEnChapters] = useState(null);
  const searchRef = useRef(null);

  const curIdx = ALL_DOCS.findIndex((d) => d.id === active);
  const curDoc = ALL_DOCS[curIdx] || ALL_DOCS[0];
  const prevDoc = curIdx > 0 ? ALL_DOCS[curIdx - 1] : null;
  const nextDoc = curIdx < ALL_DOCS.length - 1 ? ALL_DOCS[curIdx + 1] : null;

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh"
      ? `${curDoc.zh} · 系统文档 — ZebraOps`
      : `${curDoc.en} · System Docs — ZebraOps`;
  }, [lang, curDoc]);

  // 英文按需加载
  useEffect(() => {
    if (lang === "en" && !enChapters) {
      import("./docs-en.jsx")
        .then((m) => setEnChapters(m.enChapters))
        .catch(() => { saveLang("zh"); setLang("zh"); });
    }
  }, [lang, enChapters]);

  // "/" 快捷键聚焦搜索框
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "/" && document.activeElement?.tagName !== "INPUT" && document.activeElement?.tagName !== "TEXTAREA") {
        e.preventDefault();
        searchRef.current?.focus();
      } else if (e.key === "Escape" && document.activeElement === searchRef.current) {
        setQuery("");
        searchRef.current.blur();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // hashchange 支持浏览器前进/后退
  useEffect(() => {
    const onHash = () => {
      const raw = (window.location.hash || "").replace(/^#\/?/, "");
      if (ALL_DOCS.some((d) => d.id === raw)) setActive(raw);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // 全文模式下 scroll-spy 高亮
  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 560);
      if (mode !== "all") return;
      let cur = ALL_DOCS[0].id;
      for (const d of ALL_DOCS) {
        const el = document.getElementById(d.id);
        if (el && el.getBoundingClientRect().top <= 160) cur = d.id;
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        cur = ALL_DOCS[ALL_DOCS.length - 1].id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mode]);

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DOC_GROUPS;
    return DOC_GROUPS.map((g) => ({
      ...g,
      items: g.items.filter((it) =>
        `${it.num} ${it.zh} ${it.en} ${it.keywords}`.toLowerCase().includes(q)
      )
    })).filter((g) => g.items.length > 0);
  }, [query]);

  const selectDoc = (id) => {
    setActive(id);
    window.history.replaceState(null, "", `#${id}`);
    if (mode === "all") {
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 84, behavior: "smooth" });
      });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  };

  const switchLang = async () => {
    const next = lang === "zh" ? "en" : "zh";
    if (next === "en" && !enChapters) {
      try {
        const m = await import("./docs-en.jsx");
        setEnChapters(m.enChapters);
      } catch {
        return;
      }
    }
    saveLang(next);
    setLang(next);
  };

  const chapters = lang === "zh" ? zhChapters : enChapters;
  const isZh = lang === "zh";
  const showHero = mode === "all" || active === "overview";

  return (
    <div className="docs">
      <SiteHeader solid active="docs" lang={lang} onToggleLang={switchLang} />

      <div className="doc-shell">
        <aside className="doc-aside">
          <div className="doc-aside-head">
            <div className="doc-aside-title">{isZh ? "系统文档" : "System Docs"}</div>
            <div className="doc-aside-meta">v1.0 · 2026-12</div>
          </div>

          <div className="doc-search">
            <input
              ref={searchRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isZh ? "筛选章节或关键词…" : "Filter chapters…"}
              aria-label={isZh ? "筛选文档章节" : "Filter documentation chapters"}
            />
            {query
              ? <button type="button" onClick={() => setQuery("")} aria-label="Clear">×</button>
              : <kbd>/</kbd>}
          </div>

          <ol className="doc-toc">
            {filteredGroups.length === 0 ? (
              <li className="doc-toc-empty">{isZh ? "无匹配章节" : "No matching chapters"}</li>
            ) : filteredGroups.map((group) => (
              <React.Fragment key={group.key}>
                <li className="doc-toc-group" aria-hidden="true">{isZh ? group.zh : group.en}</li>
                {group.items.map((it) => (
                  <li key={it.id} className={active === it.id ? "is-active" : ""}>
                    <a href={`#${it.id}`} onClick={(e) => { e.preventDefault(); selectDoc(it.id); }}>
                      <span>{it.num}</span>{isZh ? it.zh : it.en}
                    </a>
                  </li>
                ))}
              </React.Fragment>
            ))}
          </ol>

          <div className="doc-aside-foot">
            <div className="doc-mode-switch" role="group" aria-label={isZh ? "阅读模式" : "Reading mode"}>
              <button type="button" className={mode === "focus" ? "is-active" : ""} onClick={() => setMode("focus")}>
                {isZh ? "按章阅读" : "Chapter"}
              </button>
              <button type="button" className={mode === "all" ? "is-active" : ""} onClick={() => setMode("all")}>
                {isZh ? "全文浏览" : "All"}
              </button>
            </div>
            <div className="doc-aside-hint">
              {isZh
                ? <>按「介绍 → 架构 → 部署 → 开发」编排；<br />深度手册见 <a href="https://github.com/ZebraOps/zebraops/tree/main/docs" target="_blank" rel="noreferrer">zebraops/docs</a>。</>
                : <>Intro → Architecture → Deploy → Develop.<br />Full manuals in <a href="https://github.com/ZebraOps/zebraops/tree/main/docs" target="_blank" rel="noreferrer">zebraops/docs</a>.</>}
            </div>
          </div>
        </aside>

        <main className={`doc-main ${mode === "all" ? "is-all" : ""}`}>
          {mode === "focus" && (
            <div className="doc-crumb-row">
              <div>
                {isZh ? "系统文档" : "Docs"}
                <span className="doc-crumb-sep">/</span>
                {isZh ? curDoc.groupZh : curDoc.groupEn}
                <span className="doc-crumb-sep">/</span>
                <b>{isZh ? curDoc.zh : curDoc.en}</b>
              </div>
              <span>{isZh ? `约 ${curDoc.readZh}` : `${curDoc.readEn} read`}</span>
            </div>
          )}

          {showHero && (
            <div className="doc-hero">
              <div className="doc-eyebrow">ZEBRAOPS / SYSTEM DOCUMENTATION</div>
              <h1>
                {isZh
                  ? <>把运维做成<em>可授权、可验证、可回放</em>的系统</>
                  : <>Operations you can <em>authorize, verify and replay</em></>}
              </h1>
              <p>
                {isZh
                  ? "按介绍、架构、部署、开发四段组织，点击任意卡片即可直达对应章节；也可在左下角切换「全文浏览」用于检索或打印。"
                  : "Structured around Introduction, Architecture, Deployment and Development. Jump straight to any part below, or switch to All for Ctrl+F and printing."}
              </p>
              <div className="doc-start-grid">
                {[
                  { id: "overview", k: isZh ? "01 · 介绍" : "01 · Intro", t: isZh ? "快速认识" : "Overview", d: isZh ? "定位、硬边界与最新规模" : "Core premise & verified scale" },
                  { id: "architecture", k: isZh ? "03 · 架构" : "03 · Arch", t: isZh ? "架构与 AI 闭环" : "Architecture & AI", d: isZh ? "8 服务拓扑、4 层权限与写闭环" : "Topology, RBAC & write loop" },
                  { id: "demo", k: isZh ? "07 · 部署" : "07 · Deploy", t: isZh ? "一键跑起来" : "Quick Start", d: isZh ? "13 容器零 Key 演示与监控栈" : "Zero-key demo & monitoring" },
                  { id: "repos", k: isZh ? "10 · 开发" : "10 · Dev", t: isZh ? "参与与扩展" : "Develop & Extend", d: isZh ? "11 仓库、测试与 MCP 同步" : "11 repos, tests & MCP workflow" }
                ].map((c) => (
                  <a
                    key={c.id}
                    className={`doc-start-card ${active === c.id && mode === "focus" ? "is-current" : ""}`}
                    href={`#${c.id}`}
                    onClick={(e) => { e.preventDefault(); selectDoc(c.id); }}
                  >
                    <small>{c.k}</small>
                    <b>{c.t}</b>
                    <span>{c.d}</span>
                  </a>
                ))}
              </div>
            </div>
          )}

          {!chapters ? (
            <p className="doc-p">Loading…</p>
          ) : mode === "focus" ? (
            <>
              {chapters[active]?.()}
              <PrevNext prev={prevDoc} next={nextDoc} onSelect={selectDoc} lang={lang} />
            </>
          ) : (
            ALL_DOCS.map((d) => <React.Fragment key={d.id}>{chapters[d.id]?.()}</React.Fragment>)
          )}

          <footer className="doc-foot">
            <div><b>ZebraOps</b> · {isZh ? "黑白分明 运维有道" : "Distinctive Clarity, Masterful Operations"}</div>
            <div className="doc-foot-links">
              <a href="/">{isZh ? "返回首页" : "Home"}</a>
              <a href="/services.html">{isZh ? "技术服务" : "Services"}</a>
              <a href="mailto:iamnumachen@gmail.com">iamnumachen@gmail.com</a>
            </div>
          </footer>
        </main>
      </div>

      <button
        className={`doc-top ${showTop ? "is-visible" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
        aria-label={isZh ? "回到顶部" : "Back to top"}
      >
        ↑
      </button>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<Docs />);
