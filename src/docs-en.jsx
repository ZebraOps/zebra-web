import React from "react";
import { Badge, Cards, Code, DocTabs, H2, H3, LinkBar, Note, P, Steps, Table } from "./doc-ui.jsx";

const gh = (repo, text) => (
  <a href={`https://github.com/ZebraOps/${repo}`} target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>
    {text || repo}
  </a>
);

const ghDoc = (path) => `https://github.com/ZebraOps/zebraops/blob/main/${path}`;
const ghTree = (path) => `https://github.com/ZebraOps/zebraops/tree/main/${path}`;

export const enChapters = {
  overview: () => (
    <section className="doc-section">
      <H2 id="overview" num="01">Overview</H2>
      <P lead>
        ZebraOps is an Apache-2.0 open-source AI-native operations platform: a classic microservice and RBAC core wrapped in a governed MCP tool surface and the ops assistant “Xiaoma”.
      </P>
      <P>
        Operations AI typically fails in one of two ways: giving the model superuser credentials (nobody can stop mistakes) or keeping it read-only (real toil remains).
        ZebraOps routes every model action through <strong>registered tools</strong> using the <strong>initiator’s JWT</strong>, enforcing{" "}
        <code>dry-run → human approval → execute → verify → rollback</code> on every mutation.
      </P>
      <Cards
        cols={3}
        items={[
          { title: "No direct DB / K8s", badge: <Badge tone="accent">Boundary</Badge>, desc: "Xiaoma holds no DB or K8s clients — every action is an MCP tool call.", meta: "Enforced in code review" },
          { title: "Gateway-only auth", badge: <Badge tone="read">on-behalf-of</Badge>, desc: "Calls carry the initiator’s JWT; effective access = caller ∩ tool ceiling.", meta: "HTTP 403 on overreach" },
          { title: "No self-approval", badge: <Badge tone="danger">Human gate</Badge>, desc: "All /approve, /reject and /decide endpoints are hard-excluded from the catalog.", meta: "Invisible to models" }
        ]}
      />
      <H3>Verified platform baseline (2026-12)</H3>
      <Table
        head={["Metric", "Value", "Source"]}
        rows={[
          ["Routes / exposed actions", "367 routes → 29 excluded → 338 actions (read 159 / write 131 / destructive 48)", "contracts/routes_actual.yaml"],
          ["MCP tool surface", "67 contract tools (cicd 32 · alert 15 · rbac 13 · job 6 · gateway 1) + 4 control + 1 rag_query = 72", "tools/catalog.yaml + server.py"],
          ["Write verification", "179 writes = 149 generated rules (strong 112 · medium 15 · weak 22) + 30 unverifiable (0 uncovered; 154 merged)", "gen_verify_all.py --check"],
          ["Hot-reloaded config", "35 keys / 7 groups (30s refresh)", "db/settings_schema.sql"],
          ["Standard asset pack", "20 standard playbooks + 11 troubleshooting skills", "agent_api/asset_pack.py"],
          ["RAG evaluation", "23 docs / 80 chunks · Recall@5 100% / MRR@5 0.967 (64 cases)", "logs/kb-eval/"],
          ["Admin console", "7 menu groups / 46 leaf pages / 52 page routes", "ZebraAdmin/src/router/"]
        ]}
        small
      />
      <LinkBar
        label="Deep dive"
        links={[
          ["Quickstart", ghDoc("docs/user-guide/quickstart.md")],
          ["Glossary", ghDoc("docs/glossary.md")],
          ["ADRs", ghTree("docs/adr")]
        ]}
      />
    </section>
  ),

  capabilities: () => (
    <section className="doc-section">
      <H2 id="capabilities" num="02">Core capabilities</H2>
      <P lead>
        Six operational pillars share one auditable, replayable chain from alert intake to post-change verification.
      </P>
      <Cards
        cols={2}
        items={[
          { title: "Gateway & RBAC", badge: <Badge tone="muted">Gateway + RBAC</Badge>, desc: "JWT auth, dynamic routing, access audit, resource scoping and a 4-layer Permission & Blast-Radius Simulator (with CSV export).", meta: "/governance/logs · /agent/capabilities" },
          { title: "Unified 3-in-1 Approvals", badge: <Badge tone="accent">Human-in-the-loop</Badge>, desc: "One inbox aggregating AI writes, runbook playbooks and production deploys, with a global pending badge and SHA-256 Evidence Receipt export.", meta: "/agent/approvals" },
          { title: "Interactive Topology", badge: <Badge tone="muted">4 Views</Badge>, desc: "Business Services, Local Full Stack, Network and Release Pipeline views with animated flow/alert pulses, localStorage drag, zoom, fullscreen and drawer.", meta: "/agent/topology" },
          { title: "Alerting & Runbooks", badge: <Badge tone="read">20 Playbooks</Badge>, desc: "Multi-source dedupe, parent-child suppression, on-call rotations, risk-based approvals, 20 built-in playbooks and zero-side-effect dry-run drills.", meta: "/alerts · /playbooks · /jobs" },
          { title: "Release & Infra", badge: <Badge tone="write">Watch Guard</Badge>, desc: "Build templates, Deployment SSA, HTTP/exec probes, 2-step batch commands and post-deploy watch windows that auto-raise rollback approvals on P0/P1.", meta: "/publish/tasks · /infra/*" },
          { title: "RAG & Xiaoma AI", badge: <Badge tone="accent">Failover + Billing</Badge>, desc: "Hybrid retrieval (vector + pg_trgm + rerank), 4-scene contextual handoff, primary-backup failover, unified billing circuit breaker and draft postmortems.", meta: "/knowledge/* · /agent/models" }
        ]}
      />
      <LinkBar
        label="Deep dive"
        links={[
          ["User guide", ghTree("docs/user-guide")],
          ["FAQ", ghDoc("docs/user-guide/faq.md")]
        ]}
      />
    </section>
  ),

  architecture: () => (
    <section className="doc-section">
      <H2 id="architecture" num="03">Architecture &amp; data</H2>
      <P lead>
        <strong>8 platform services (9 processes)</strong> and <strong>5 infrastructure pieces</strong>. Both browsers and Xiaoma enter exclusively through <code>ZebraGateway :4121</code>.
      </P>
      <Code label="End-to-end request & control flow">{`Browser ──▶ ZebraAdmin :4120 ──▶ ZebraGateway :4121 (JWT / RBAC / access log)
                                      │
   ┌──────────┬──────────┬────────────┼────────────┬──────────┐
   ▼          ▼          ▼            ▼            ▼          ▼
 RBAC       CICD        RAG      agent_api       Alert       Job
:4122      :4123       :4124       :4125         :4127      :4128
   └──────────┴──────────┴────────────┼────────────┴──────────┘
                                      ▼
                     PostgreSQL 16 (pgvector) :15432  ·  Redis :6379

Xiaoma :4126 ──MCP(stdio)──▶ MCP Server (72 tools) ──HTTP + caller JWT──▶ Gateway :4121`}</Code>
      <DocTabs
        tabs={[
          {
            label: "Gateway prefixes & rewrites (7)",
            content: (
              <Table
                head={["Prefix", "Upstream", "Rewrite", "Responsibility"]}
                rows={[
                  ["/rbac", "ZebraRBAC :4122", "/api", "Users, roles, functions, menus, orgs & authz"],
                  ["/cicd", "ZebraCICD :4123", "\"\"", "Apps, builds, releases, K8s, hosts & deploy approvals"],
                  ["/rag", "ZebraRAG :4124", "/api", "Collections, docs, chunks, versions, search & SSE Q&A"],
                  ["/agent/api", "agent_api :4125", "/api", "Incidents, approvals, topology, watch guard, drills & settings"],
                  ["/assistant", "Xiaoma :4126", "\"\"", "SSE chat, sessions, memory, failover, billing & blast radius"],
                  ["/alert", "ZebraAlert :4127", "/alert", "Alert intake, suppression, on-call, probes & L4 incidents"],
                  ["/job", "ZebraJob :4128", "/job", "Scheduler, parallel groups, risk grading & approvals"]
                ]}
                small
              />
            )
          },
          {
            label: "PostgreSQL layout (6 DBs)",
            content: (
              <Table
                head={["Database", "Key tables & contents"]}
                rows={[
                  ["zebra_rbac", "Users (superuser=\"0\" = admin), roles, functions, menus, user_grants, role_repos & role_collections"],
                  ["zebra_gateway", "service_routes, whitelist_routes, gateway_access_log"],
                  ["zebra_cicd", "Apps, deploy_tasks, deploy_approvals/snapshots, watch guard & agent_* control/audit tables"],
                  ["zebra_rag", "collections, documents, chunks (1536-d pgvector), document_versions, query_history (token billing)"],
                  ["zebra_alert", "18 tables + 8 views: alerts, events, silences, probes, routing, on-call, playbooks & drill logs"],
                  ["zebra_job", "5 tables + 3 views: jobs, job_runs, job_locks, job_approvals, job_approval_rules"]
                ]}
                small
              />
            )
          }
        ]}
      />
      <Note title="Why agent_* tables share zebra_cicd">
        <code>agent_tool_call</code> and the watch guard JOIN release records and snapshots directly, which cannot cross databases. Partition audit tables by time at high scale.
      </Note>
      <LinkBar
        label="Deep dive"
        links={[
          ["Data model", ghDoc("docs/data-model.md")],
          ["API index", ghDoc("docs/api/README.md")]
        ]}
      />
    </section>
  ),

  access: () => (
    <section className="doc-section">
      <H2 id="access" num="04">Auth &amp; boundaries</H2>
      <P lead>
        Authorization is <strong>default-deny</strong> across four layers: admins and read-only users share one assistant yet see strictly different tools and data.
      </P>
      <Table
        head={["Layer", "Controls", "Mechanism"]}
        rows={[
          ["1 Functions & menus", "Page & API access", "RBAC role_functions/menus ∪ user_grants (300s gateway cache + /__internal/purge-auth-cache)"],
          ["2 Data scope", "Visible repos & KB collections", "X-Allowed-Repos / X-Allowed-Collections headers (union; empty = deny)"],
          ["3 AI tool visibility", "Tools & skills visible to models", "/agent/capabilities allowlist; read-only mode trims mutating action enums"],
          ["4 Blast radius", "Effective write exposure & verify tier", "GET /assistant/capabilities/blast-radius simulates per user/role"]
        ]}
      />
      <H3>on-behalf-of: AI never exceeds the caller</H3>
      <Code label="Identity propagation">{`User sends message (JWT = user:12)
  └─▶ Xiaoma runtime forwards caller JWT (never a service admin token)
        └─▶ MCP Server ─▶ Gateway :4121
              └─▶ RBAC checks user:12 roles + user_grants for method + uri`}</Code>
      <Note title="Troubleshooting note: superuser == &quot;0&quot;">
        <code>users.superuser</code> is a string column: <code>&quot;0&quot;</code> = superuser, <code>&quot;10&quot;</code> = regular user.
        RBAC admin writes enforce <code>get_current_active_superuser</code> internally behind the gateway (HTTP 400 otherwise).
      </Note>
      <LinkBar
        label="Deep dive"
        links={[
          ["Gateway & on-behalf-of ADR", ghDoc("docs/adr/0001-single-gateway-on-behalf-of.md")],
          ["Error codes", ghDoc("docs/errors.md")]
        ]}
      />
    </section>
  ),

  "ai-loop": () => (
    <section className="doc-section">
      <H2 id="ai-loop" num="05">AI tools &amp; write loop</H2>
      <P lead>
        <code>tools/catalog.yaml</code> converges real backend routes (<strong>367 → 67 contract tools / 338 actions</strong>). With 4 control tools and <code>rag_query</code>, the MCP server exposes <strong>72 tools</strong>.
      </P>
      <Steps
        items={[
          { title: "dry_run preview", desc: "Computes expected diff and risk tier with zero backend writes and no approval ticket." },
          { title: "Human approval", desc: "Captures pre_state snapshot in agent_approval; rejection auto-returns awaiting_approval incidents to plan." },
          { title: "Two-phase execute", desc: "Runs with approval_id: records in-flight first, then final outcome (reconciled via v_orphan_writes)." },
          { title: "Auto verify", desc: "Re-reads live state using the 3-file rule set (154 runtime merged rules) and saves verify_status." },
          { title: "Snapshot rollback", desc: "Restores pre_state / allowlisted rollback_rules fields while linking rollback_of." }
        ]}
      />
      <H3>Verification quality gate (179 writes · 0 uncovered)</H3>
      <Table
        head={["Tier", "Count", "Meaning & gate"]}
        rows={[
          [<Badge tone="read">strong</Badge>, "112", "Asserts concrete business fields or read-back ID equality"],
          [<Badge tone="write">medium</Badge>, "15", "Verifies returned ID or list existence"],
          [<Badge tone="muted">weak</Badge>, "22", "HTTP 2xx only (stateless probes/triggers); CI caps weak <= 25"],
          [<Badge tone="danger">unverifiable</Badge>, "30", "Explicit reason required (exec / connect / transient streams)"]
        ]}
        small
      />
      <Note title="Failover & unified streaming billing">
        Model API keys are Fernet-encrypted (write-only) with optional <code>fallback_model_id</code> (single auto-retry on 429/5xx/timeout).
        <code>assistant/billing.py</code> merges Xiaoma (sync &amp; streaming) and RAG token costs with daily/monthly alerts (<code>ModelBudgetExceeded</code>) and read-only circuit breaking.
      </Note>
      <LinkBar
        label="Deep dive"
        links={[
          ["Generated tool surface ADR", ghDoc("docs/adr/0002-generated-tool-surface.md")],
          ["Write closed-loop ADR", ghDoc("docs/adr/0003-write-closed-loop.md")]
        ]}
      />
    </section>
  ),

  subsystems: () => (
    <section className="doc-section">
      <H2 id="subsystems" num="06">Core subsystems</H2>
      <P lead>
        Knowledge base, alerting, scheduler and release center stay cleanly separated yet cooperate through the gateway, events and unified approvals.
      </P>
      <DocTabs
        tabs={[
          {
            label: "ZebraRAG · Knowledge",
            content: (
              <>
                <P>Structure chunking + content-hash incremental indexing + version snapshots; hybrid <code>pgvector</code> + <code>pg_trgm</code> RRF + cross-encoder rerank (<code>0.45</code> threshold).</P>
                <Note tone="warn" title="Draft isolation">
                  Online retrieval (<code>/api/query</code>, <code>/api/query/stream</code>, <code>/api/search</code>) excludes both <code>archived</code> and <code>draft</code> docs so closed-incident/trace postmortems wait for human review before becoming <code>published</code>.
                </Note>
              </>
            )
          },
          {
            label: "ZebraAlert · Alerting",
            content: (
              <>
                <P>Alertmanager / Zabbix / CloudEvents / generic HTTP intake with sample-driven mapping wizard, dedupe, parent-child suppression, digesting, L4 incidents and on-call rotations (holidays + Feishu <code>@</code> mentions).</P>
                <P>Exposes <strong>15 MCP tools</strong>; ships <strong>20 standard playbooks</strong> with zero-side-effect dry-run drills (probing <code>GET</code> steps, blocking writes, logging <code>drilled / drill_failed</code>).</P>
              </>
            )
          },
          {
            label: "ZebraJob · Orchestration",
            content: (
              <>
                <P>Cron/interval scheduling, parallel groups (<code>MAX_PARALLEL = 4</code>), retries with backoff and risk-computed 1/2/3 approvers (DELETE +3, prod +1, batch +1; declarations can only tighten).</P>
                <P>Exposes <strong>6 MCP tools</strong> (<code>approvals/{`{id}`}/decide</code> hard-excluded); pending approvals surface in the Unified Approval Center.</P>
              </>
            )
          },
          {
            label: "ZebraCICD · Releases",
            content: (
              <>
                <P><code>Deployment</code> uses dynamic client Server-Side Apply; HTTP and <code>exec</code> SPDY probes, 2-step <code>batch-command</code> confirm tokens and Feishu text notifications (terminal + approval states).</P>
                <P>Non-rollback releases enter a <strong>post-deploy watch window</strong> (default 10 min) that diffs YAML snapshots and raises a rollback approval on unsilenced P0/P1 alerts.</P>
              </>
            )
          }
        ]}
      />
    </section>
  ),

  demo: () => (
    <section className="doc-section">
      <H2 id="demo" num="07">Demo stack</H2>
      <P lead>
        Fastest start: <strong>13 long-running containers + 1 seed job</strong>, bundled stub model (zero API key), every port bound strictly to <code>127.0.0.1</code>.
      </P>
      <Steps
        items={[
          {
            title: "Clone and start in one command",
            desc: "up.sh auto-probes sibling repos (both PascalCase and kebab-case), builds images, starts services and seeds data.",
            label: "SHELL",
            code: `git clone https://github.com/ZebraOps/zebraops.git\ncd zebraops\nbash demo/up.sh`
          },
          {
            title: "Run the 13-section acceptance check",
            desc: "Verifies health probes (/job/health, slow:5133), 401 gate, SSE chat, mapping wizard, parallel group speedup and approvals.",
            label: "SHELL",
            code: `bash demo/verify.sh`
          },
          {
            title: "Sign in locally",
            desc: "Open http://127.0.0.1:8080/login with admin / demo-admin-2026 (local demo only)."
          },
          {
            title: "Tear down",
            desc: "Stop containers and remove demo volumes:",
            label: "SHELL",
            code: `docker compose -p zebrademo -f demo/docker-compose.demo.yml down -v`
          }
        ]}
      />
      <H3>Demo vs. dev ports</H3>
      <Table
        head={["Service", "Demo port", "Dev port"]}
        rows={[
          ["ZebraAdmin (Web)", "8080", "4120"],
          ["ZebraGateway", "5121", "4121"],
          ["ZebraRBAC / CICD / RAG", "5122 / 5123 / 5124", "4122 / 4123 / 4124"],
          ["agent_api / Xiaoma", "5125 / 5126", "4125 / 4126"],
          ["ZebraAlert / ZebraJob", "5127 / 5128 (/job/health)", "4127 / 4128"],
          ["StubModel / slow (benchmark)", "5199 / 5133 (internal)", "4199 / —"],
          ["PostgreSQL / Redis", "55432 / 56379", "15432 / 6379"]
        ]}
        small
      />
    </section>
  ),

  "local-stack": () => (
    <section className="doc-section">
      <H2 id="local-stack" num="08">Local stack &amp; monitoring</H2>
      <P lead>
        For active development, launch infrastructure, backend services and Vite from <code>ZebraAgent</code> (~40–45 s).
      </P>
      <DocTabs
        tabs={[
          {
            label: "Windows PowerShell full stack",
            content: (
              <Code label="PowerShell">{`# First clone: copy templates (never commit .env)\nCopy-Item deploy/.env.example deploy/.env\nCopy-Item deploy/local/stack.env.example deploy/local/stack.env\n\n# Start everything and wait for ports\n$env:ZEBRAOPS_ROOT = "F:/code/zebraops"\npowershell -NoProfile -ExecutionPolicy Bypass -File deploy/local/start-all.ps1`}</Code>
            )
          },
          {
            label: "Optional monitoring (~322 MB RAM)",
            content: (
              <Code label="VictoriaMetrics + Grafana + vmalert">{`# Routes alerts through ZebraAlert — no second Alertmanager\ndocker compose -p zebramon -f deploy/monitoring/docker-compose.monitoring.yml --env-file deploy/.env up -d\n\n# Grafana: http://127.0.0.1:3000 (22 provisioned panels)\n# VictoriaMetrics: http://127.0.0.1:8428 (90d retention, 12 targets)\n# vmalert: :8880 (17 alerting + 3 SLO recording) → alert-shim :9094 → ZebraAlert :4127`}</Code>
            )
          }
        ]}
      />
      <Note tone="warn" title="Required container env for platform_config (35 keys)">
        <code>ZebraCICD</code>, <code>ZebraRAG</code> and <code>ZebraRBAC</code> default to{" "}
        <code>http://127.0.0.1:4125/internal/settings/effective</code>. Inside containers, explicitly set{" "}
        <code>ZEBRA_SETTINGS_URL=http://host.docker.internal:4125/internal/settings/effective</code> and{" "}
        <code>ZEBRA_INTERNAL_TOKEN</code> to avoid silent fallback to defaults.
      </Note>
      <LinkBar
        label="Deep dive"
        links={[
          ["Deployment guide", ghDoc("docs/operations/deploy.md")],
          ["Config reference", ghDoc("docs/operations/config.md")],
          ["Troubleshooting", ghDoc("docs/operations/troubleshooting.md")]
        ]}
      />
    </section>
  ),

  deploy: () => (
    <section className="doc-section">
      <H2 id="deploy" num="09">Entry points &amp; production</H2>
      <P lead>
        The website runs as static assets on Cloudflare Workers; internal consoles connect via Cloudflare Tunnel with zero public port mapping.
      </P>
      <Table
        head={["Domain", "Target", "Access"]}
        rows={[
          ["zops.org.cn / www / web", "Cloudflare Workers static assets (dist)", "Public (auto-deploy on main)"],
          ["zebra.zops.org.cn", "Local 18080 (nginx: dist + API proxy)", "SSO / Access"],
          ["jenkins.zops.org.cn", "Local 9080", "SSO / Access"]
        ]}
      />
      <Note tone="warn" title="Three prerequisites before production SLAs">
        ① Terminate HTTPS at the gateway or edge; ② move secrets out of <code>.env</code> into KMS/Vault;
        ③ partition <code>gateway_access_log</code> and <code>agent_*</code> audit tables by time with regular restore drills.
      </Note>
      <LinkBar
        label="Operations"
        links={[
          ["Upgrade", ghDoc("docs/operations/upgrade.md")],
          ["Backup & restore", ghDoc("docs/operations/backup-restore.md")],
          ["Capacity", ghDoc("docs/operations/capacity.md")],
          ["SLO", ghDoc("docs/operations/slo.md")]
        ]}
      />
    </section>
  ),

  repos: () => (
    <section className="doc-section">
      <H2 id="repos" num="10">Repos &amp; test suites</H2>
      <P lead>
        All <strong>11 public Apache-2.0 repositories</strong> live under {gh("", "github.com/ZebraOps")}. Prerequisites: Go 1.24/1.25, Python 3.11+, Node 18/20+, PostgreSQL 16 (<code>pgvector</code> + <code>pg_trgm</code>), Redis and Docker Desktop.
      </P>
      <Table
        head={["Repository", "Stack & role", "Tests & baseline"]}
        rows={[
          [gh("zebra-agent"), "Python · Control plane / MCP / Xiaoma / checks", "pytest tests (127) · check-all --fast (11)"],
          [gh("zebra-admin"), "React 19 + Vite + antd 5 · Web console", "npm run typecheck · vitest run (17)"],
          [gh("zebra-gateway"), "Go 1.24 / Gin · Auth & dynamic routes", "go test ./... (90)"],
          [gh("zebra-rbac"), "FastAPI · Identity, roles & grants", "pytest (122)"],
          [gh("zebra-cicd"), "Go 1.25 / Gin · Releases, K8s & approvals", "go test ./... (175)"],
          [gh("zebra-rag"), "FastAPI + pgvector · Hybrid search & eval", "pytest (118, zebra_rag_test DB)"],
          [gh("zebra-alert"), "FastAPI · Alerting, on-call & drills", "pytest (74 offline) + acceptance.py (21)"],
          [gh("zebra-job"), "FastAPI · Scheduler, parallel groups & risk", "pytest (35)"],
          [gh("zebra-demo"), "Docker Compose · Demo stack source", "bash demo/verify.sh (13 checks)"],
          [gh("zebraops"), "Docs + synced demo · Front door & ops", "Static & compose CI checks"],
          [gh("zebra-web"), "React 18 + Vite · Public site & docs", "npm run build + dist artifact check"]
        ]}
        small
      />
      <LinkBar
        label="Developer guides"
        links={[
          ["Development setup", ghDoc("docs/development.md")],
          ["Coding standards", ghDoc("docs/coding-standards.md")],
          ["Docs master plan (42)", ghDoc("docs/DOCS-PLAN.md")]
        ]}
      />
    </section>
  ),

  workflow: () => (
    <section className="doc-section">
      <H2 id="workflow" num="11">APIs &amp; MCP workflow</H2>
      <P lead>
        New or modified backend endpoints stay invisible to Xiaoma until you run the 3-step contract pipeline in <code>ZebraAgent</code>:
      </P>
      <Steps
        items={[
          {
            title: "Extract & validate routes",
            desc: "Scan sibling repos and refresh contracts/routes_actual.yaml (367 routes).",
            label: "SHELL",
            code: `python scripts/extract_routes.py <zebraops_root> contracts/routes_actual.yaml\npython contracts/check_contracts.py`
          },
          {
            title: "Regenerate catalog & verify rules",
            desc: "Excludes /approve, /reject and /decide; enforces weak <= 25 and 0 uncovered.",
            label: "SHELL",
            code: `python tools/gen_catalog.py\npython tools/gen_verify_all.py --check`
          },
          {
            title: "Sync capabilities & run checks / evals",
            desc: "Push updates to the DB, then run fast checks and eval benchmarks.",
            label: "SHELL",
            code: `curl -X POST http://127.0.0.1:4126/assistant/capabilities/sync -H "Authorization: Bearer <TOKEN>"\npython deploy/scripts/check-all.py --fast     # 11 platform checks\npython deploy/scripts/agent-eval.py --run     # 30-case agent benchmark\npython deploy/scripts/kb-eval.py --run        # 64-case RAG evaluation`
          }
        ]}
      />
      <Note tone="warn" title="Three common gotchas">
        ① <strong>Never run two ZebraRAG pytest processes in parallel</strong> (e.g. concurrent ZebraRAG + ZebraAgent pushes) — they contend on the shared test DB;
        ② Frontend type-check truth is <code>npx tsc -b</code> (not <code>tsc --noEmit</code>);
        ③ <code>ZebraRBAC</code> <code>/api/login/access-token</code> accepts <code>application/json</code> only.
      </Note>
    </section>
  ),

  design: () => (
    <section className="doc-section">
      <H2 id="design" num="12">Design, limits &amp; links</H2>
      <P lead>
        Restrained visuals and honest boundaries: ship what can be verified and document what is still unfinished.
      </P>
      <H3>Visual system (tinted monochrome + Safety Orange)</H3>
      <Table
        head={["Token", "Value", "Usage"]}
        rows={[
          ["Ink / Black", "#141311 / #08090B", "Light-surface text / dark-surface ground"],
          ["White / Gray", "#FDFDFB / #7C7C77", "Light-surface ground / muted hierarchy"],
          ["Safety Orange", "#F97316", "Punctuation accents only (indices, primary CTA, hover, active chapter)"]
        ]}
        small
      />
      <H3>Known limits</H3>
      <Table
        head={["Limit", "Current state"]}
        rows={[
          ["Destructive actions", "Hidden from models by default; write mode exposes read / write only"],
          ["Weak verify rules", "22 weak rules remain out of 149 (stateless probes/triggers; CI cap <= 25)"],
          ["Single-tenant / single-node", "One deployment per team; no PG replica, HA or audit partitioning yet"],
          ["Gateway auth cache", "300s TTL (or call internal purge endpoint)"],
          ["Agent eval scope", "30-case suite defaults to deterministic stub regression; track live LLM telemetry"]
        ]}
        small
      />
      <LinkBar
        label="Governance & contact"
        links={[
          ["Contributing", ghDoc("CONTRIBUTING.md")],
          ["Security", ghDoc("SECURITY.md")],
          ["Services", "/services.html"],
          ["Email", "mailto:iamnumachen@gmail.com"]
        ]}
      />
    </section>
  )
};
