import React from "react";
import { H2, H3, P, Table, Code, Note } from "./doc-ui.jsx";

const gh = (repo, text) => (
  <a href={`https://github.com/ZebraOps/${repo}`} target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>
    {text || repo}
  </a>
);

export function EnContent() {
  return <>
    <div className="doc-hero">
      <div className="doc-eyebrow">ZEBRAOPS / SYSTEM DOCUMENTATION</div>
      <h1>Operations you can <em>authorize, verify and replay</em></h1>
      <p>
        ZebraOps is an open-source (Apache-2.0) AI-native operations platform: a classic microservice
        and RBAC core wrapped in a governed MCP tool surface and the ops assistant “Xiaoma”.
        Organized as <strong>Introduction, Architecture, Deployment and Development</strong> —
        every number reflects the verified 2026-12 baseline.
      </p>
      <div className="doc-hero-meta">
        <span>12 chapters · 4 parts</span><span>·</span><span>2026-12 baseline</span><span>·</span><span>Apache-2.0</span>
      </div>
      <div className="doc-start-grid">
        <a className="doc-start-card" href="#overview">
          <small>01 · Intro</small>
          <b>Overview</b>
          <span>Positioning, 3 hard boundaries &amp; verified scale</span>
        </a>
        <a className="doc-start-card" href="#architecture">
          <small>03 · Arch</small>
          <b>Architecture &amp; AI</b>
          <span>8-service topology, 4-layer auth &amp; write loop</span>
        </a>
        <a className="doc-start-card" href="#demo">
          <small>07 · Deploy</small>
          <b>Quick Start</b>
          <span>13-container zero-key demo &amp; monitoring stack</span>
        </a>
        <a className="doc-start-card" href="#repos">
          <small>10 · Dev</small>
          <b>Develop &amp; Extend</b>
          <span>11 repos, test suites &amp; MCP tool workflow</span>
        </a>
      </div>
    </div>

    {/* ================= Introduction ================= */}
    <section className="doc-section">
      <H2 id="overview" num="01">Overview</H2>
      <P>
        Operations AI typically fails in two ways: giving the model a superuser account (nobody can stop
        mistakes) or limiting it to read-only Q&amp;A (real operational toil remains). ZebraOps forces
        every model action through <strong>registered tools</strong> using the <strong>initiator’s JWT</strong>,
        wrapping every mutation in <code>dry-run → human approval → execute → verify → rollback</code>.
      </P>
      <Table
        head={["Hard boundary", "How it is enforced", "On violation"]}
        rows={[
          ["No direct DB / K8s access", "Xiaoma contains no DB or K8s clients — only MCP tools", "Rejected in code review"],
          ["Authorization at gateway only", "Calls carry an on-behalf-of JWT; effective permission = caller ∩ tool ceiling", "HTTP 403; no tool-layer fallback"],
          ["No self-approval", "All /approve, /reject and /decide endpoints are excluded during catalog generation", "Models never see approval endpoints"]
        ]}
      />
      <H3>Verified platform baseline (2026-12)</H3>
      <Table
        head={["Metric", "Value", "Source"]}
        rows={[
          ["Routes / exposed actions", "367 routes → 29 excluded → 338 actions (read 159 / write 131 / destructive 48)", "contracts/routes_actual.yaml"],
          ["MCP tool surface", "67 contract tools (cicd 32 · alert 15 · rbac 13 · job 6 · gateway 1) + 4 control + 1 rag_query = 72", "tools/catalog.yaml + server.py"],
          ["Write verification", "179 writes = 149 generated rules (strong 112 · medium 15 · weak 22) + 30 unverifiable (0 uncovered; 154 runtime merged)", "gen_verify_all.py --check"],
          ["Hot-reloaded config", "35 keys / 7 groups (30s refresh)", "db/settings_schema.sql"],
          ["Standard asset pack", "20 standard playbooks + 11 troubleshooting skills", "agent_api/asset_pack.py"],
          ["RAG evaluation", "23 docs / 80 chunks · Recall@5 100% / MRR@5 0.967 (64 cases)", "logs/kb-eval/"],
          ["Admin console", "7 menu groups / 46 leaf pages / 52 page routes", "ZebraAdmin/src/router/"]
        ]}
        small
      />
    </section>

    <section className="doc-section">
      <H2 id="capabilities" num="02">Core capabilities</H2>
      <P>
        Six operational pillars share one auditable, replayable chain from signal intake to post-change verification:
      </P>
      <Table
        head={["Module", "Core capabilities", "Highlights"]}
        rows={[
          ["Gateway & RBAC", "JWT auth, dynamic routes, access audit, RBAC + resource scoping", "4-layer Permission & Blast-Radius Simulator (per-user/role with CSV export)"],
          ["Unified Approvals", "AI writes, runbook playbooks and production deploys in one inbox", "Global pending badge + SHA-256 read-only Evidence Receipt export"],
          ["Interactive Topology", "Business Services / Local Full Stack / Network / Release Pipeline", "Animated traffic & alert pulses, localStorage drag, zoom, fullscreen & drawer"],
          ["Alerting & Runbooks", "Multi-source dedupe, parent-child suppression, on-call, risk-based approvals", "20 built-in standard playbooks + zero-side-effect dry-run sandbox drills"],
          ["Release & Infra", "Build templates, SSA deploys, K8s triage, 2-step batch commands", "Post-deploy watch window guard (auto-raises rollback approval on P0/P1)"],
          ["RAG & Xiaoma AI", "Hybrid retrieval (vector + pg_trgm + rerank), 4-scene evidence handoff", "Primary-backup model failover, unified streaming billing & draft postmortems"]
        ]}
      />
    </section>

    {/* ================= Architecture ================= */}
    <section className="doc-section">
      <H2 id="architecture" num="03">Architecture &amp; data</H2>
      <P>
        <strong>8 platform services (9 processes)</strong> plus <strong>5 infrastructure pieces</strong>.
        Both browsers and Xiaoma enter exclusively through <code>ZebraGateway :4121</code>.
      </P>
      <Code label="End-to-end topology">{`Browser ──▶ ZebraAdmin :4120 ──▶ ZebraGateway :4121 (JWT / RBAC / access log)
                                      │
   ┌──────────┬──────────┬────────────┼────────────┬──────────┐
   ▼          ▼          ▼            ▼            ▼          ▼
 RBAC       CICD        RAG      agent_api       Alert       Job
:4122      :4123       :4124       :4125         :4127      :4128
   └──────────┴──────────┴────────────┼────────────┴──────────┘
                                      ▼
                     PostgreSQL 16 (pgvector) :15432  ·  Redis :6379

Xiaoma :4126 ──MCP(stdio)──▶ MCP Server (72 tools) ──HTTP + caller JWT──▶ Gateway :4121`}</Code>
      <H3>Active gateway prefixes &amp; rewrite rules</H3>
      <Table
        head={["Prefix", "Upstream", "Rewrite & responsibility"]}
        rows={[
          ["/rbac", "ZebraRBAC :4122", "→ /api · Users, roles, permissions, menus, orgs & authz decisions"],
          ["/cicd", "ZebraCICD :4123", "→ \"\" · Apps, builds, releases, K8s, Linux hosts & deploy approvals"],
          ["/rag", "ZebraRAG :4124", "→ /api · Collections, docs, chunks, versions, hybrid search & SSE Q&A"],
          ["/agent/api", "agent_api :4125", "→ /api · Incidents, approvals, topology, watch guard, drills & settings"],
          ["/assistant", "Xiaoma :4126", "→ \"\" · SSE chat, sessions, memory, failover, billing & blast radius"],
          ["/alert", "ZebraAlert :4127", "→ /alert · Alert intake, suppression, on-call, probes & L4 incidents"],
          ["/job", "ZebraJob :4128", "→ /job · Scheduler, parallel groups, risk grading & runbook approvals"]
        ]}
        small
      />
      <H3>Data layers (1 PostgreSQL instance, 6 business DBs)</H3>
      <Table
        head={["Database", "Key tables / contents"]}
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
    </section>

    <section className="doc-section">
      <H2 id="access" num="04">Auth &amp; boundaries</H2>
      <P>
        Authorization is <strong>default-deny</strong> across four layers: administrators and read-only users
        talk to the same assistant, yet each only sees and operates on resources inside their own grants.
      </P>
      <Table
        head={["Layer", "Controls", "Mechanism"]}
        rows={[
          ["1 Functions & menus", "Page and API access", "RBAC role_functions/menus ∪ user_grants (300s gateway cache + purge endpoint)"],
          ["2 Data scope", "Visible repos & KB collections", "X-Allowed-Repos / X-Allowed-Collections headers (union; empty = deny)"],
          ["3 AI tool visibility", "Tools/skills visible to the model", "/agent/capabilities allowlist; read-only mode trims mutating action enums"],
          ["4 Blast radius", "Effective write exposure & verify tier", "GET /assistant/capabilities/blast-radius simulates per user/role"]
        ]}
      />
      <Note title="Important note: superuser == &quot;0&quot;">
        In <code>ZebraRBAC</code>, <code>users.superuser</code> is a string column: <code>&quot;0&quot;</code> means superuser
        and <code>&quot;10&quot;</code> means regular user. RBAC admin write endpoints add an internal
        <code>get_current_active_superuser</code> check behind the gateway (returning HTTP 400 otherwise).
      </Note>
    </section>

    <section className="doc-section">
      <H2 id="ai-loop" num="05">AI tools &amp; write loop</H2>
      <P>
        <code>tools/catalog.yaml</code> converges real backend routes (<strong>367 → 67 contract tools / 338 actions</strong>).
        Together with 4 control-plane tools and <code>rag_query</code>, the MCP server exposes <strong>72 tools</strong>.
        Every mutating action completes five steps:
      </P>
      <Table
        head={["Step", "Action", "Recorded in"]}
        rows={[
          ["1 dry_run", "Preview diff & risk with zero side effects", "Preview response"],
          ["2 approval", "Capture pre_state snapshot and await human decision (reject returns incident to plan)", "agent_approval"],
          ["3 execute", "Run with approval_id using two-phase accounting (in-flight → final)", "agent_tool_call"],
          ["4 verify", "Re-read live state via 3-file rule set (154 runtime merged rules)", "verify_status"],
          ["5 rollback", "Restore pre_state / allowlisted fields while preserving linkage", "rollback_of"]
        ]}
      />
      <P>
        <strong>Verification gate</strong>: across 179 non-read-only actions, the generated baseline covers all 179
        with <code>149</code> rules (<strong>strong 112 · medium 15 · weak 22</strong>) + <code>30</code> explicitly
        unverifiable actions (0 uncovered). <code>tests/test_verify_coverage.py</code> enforces <code>weak &lt;= 25</code>.
      </P>
      <P>
        <strong>Failover &amp; unified billing</strong>: model keys are Fernet-encrypted (write-only) with optional
        <code>fallback_model_id</code> (automatic single retry on 429/5xx/timeout). <code>assistant/billing.py</code>
        unifies Xiaoma (sync &amp; streaming) and RAG token costs with daily/monthly budget alerts and read-only circuit breaking.
      </P>
    </section>

    <section className="doc-section">
      <H2 id="subsystems" num="06">Core subsystems</H2>
      <Table
        head={["Subsystem", "Key design &amp; current behavior"]}
        rows={[
          ["ZebraRAG", "Structure chunking + incremental re-index + version snapshots; pgvector + pg_trgm RRF + rerank (0.45 threshold). Online retrieval excludes both archived and draft docs so AI postmortem/SOP drafts require human review before recall."],
          ["ZebraAlert", "Multi-source ingest, mapping wizard, dedupe, parent-child/flap suppression, topology impact correlation & L4 incidents. Exposes 15 MCP tools; 20 standard playbooks + zero-side-effect dry-run drills (drilled / drill_failed)."],
          ["ZebraJob", "Cron/interval scheduler, parallel groups (MAX_PARALLEL=4), step retries with backoff & risk-based 1/2/3 approvers. Exposes 6 MCP tools (approvals/{id}/decide hard-excluded); approvals surface in the Unified Approval Center."],
          ["ZebraCICD", "Deployment uses dynamic client Server-Side Apply; HTTP & exec SPDY probes, 2-step batch-command confirm_token & Feishu notifications. Non-rollback releases enter a watch window that auto-proposes rollback on unsilenced P0/P1 alerts."]
        ]}
      />
    </section>

    {/* ================= Deployment ================= */}
    <section className="doc-section">
      <H2 id="demo" num="07">One-command demo stack</H2>
      <P>
        The fastest way to explore ZebraOps is the isolated <strong>13-container demo stack</strong> (+ one-shot seed):
        bundled with an in-container stub model, requiring zero API keys and binding exclusively to <code>127.0.0.1</code>.
      </P>
      <Code label="Up / 13-section verify / down">{`git clone https://github.com/ZebraOps/zebraops.git
cd zebraops
bash demo/up.sh          # auto-probes sibling repos → build → start → seed
bash demo/verify.sh      # 13 acceptance checks (health, 401 gate, SSE, parallel group)
docker compose -p zebrademo -f demo/docker-compose.demo.yml down -v`}</Code>
      <P>
        Open <code>http://127.0.0.1:8080/login</code> with demo credentials <code>admin / demo-admin-2026</code> (local only).
      </P>
      <Table
        head={["Service", "Demo port", "Dev port"]}
        rows={[
          ["ZebraAdmin (Web)", "8080", "4120"],
          ["ZebraGateway", "5121", "4121"],
          ["ZebraRBAC / CICD / RAG", "5122 / 5123 / 5124", "4122 / 4123 / 4124"],
          ["agent_api / Xiaoma", "5125 / 5126", "4125 / 4126"],
          ["ZebraAlert / ZebraJob", "5127 / 5128 (/job/health)", "4127 / 4128"],
          ["StubModel", "5199", "4199"],
          ["slow (1s parallel benchmark)", "5133 (in-network)", "—"],
          ["PostgreSQL / Redis", "55432 / 56379", "15432 / 6379"]
        ]}
        small
      />
    </section>

    <section className="doc-section">
      <H2 id="local-stack" num="08">Local stack &amp; monitoring</H2>
      <P>
        For active development, start infrastructure, backend services and Vite from <code>ZebraAgent</code>:
      </P>
      <Code label="Windows PowerShell local full-stack">{`# First run: copy env templates (never commit .env)
Copy-Item deploy/.env.example deploy/.env
Copy-Item deploy/local/stack.env.example deploy/local/stack.env

# Start full stack (~40–45s until every port is listening)
$env:ZEBRAOPS_ROOT = "F:/code/zebraops"
powershell -NoProfile -ExecutionPolicy Bypass -File deploy/local/start-all.ps1`}</Code>
      <Note title="Required container override for platform_config">
        Services default to <code>http://127.0.0.1:4125/internal/settings/effective</code>. Inside containers,
        explicitly inject <code>ZEBRA_SETTINGS_URL=http://host.docker.internal:4125/internal/settings/effective</code>
        and <code>ZEBRA_INTERNAL_TOKEN</code> to prevent silent fallback to defaults.
      </Note>
      <H3>Optional monitoring stack (VictoriaMetrics + Grafana + vmalert)</H3>
      <Code label="Start observability stack (routes alerts to ZebraAlert)">{`docker compose -p zebramon -f deploy/monitoring/docker-compose.monitoring.yml --env-file deploy/.env up -d
# Grafana: http://127.0.0.1:3000 (22 provisioned panels)
# vmalert: 17 alerting + 3 SLO recording rules → alert-shim :9094 → ZebraAlert :4127`}</Code>
    </section>

    <section className="doc-section">
      <H2 id="deploy" num="09">Entry points &amp; production</H2>
      <Table
        head={["Domain", "Target", "Access"]}
        rows={[
          ["zops.org.cn / www / web", "Cloudflare Workers static assets (dist)", "Public (auto-deploy on main)"],
          ["zebra.zops.org.cn", "Local 18080 (nginx: dist + API proxy)", "SSO / Access"],
          ["jenkins.zops.org.cn", "Local 9080", "SSO / Access"]
        ]}
      />
      <Note tone="warn" title="Before promising a production SLA">
        ① Terminate HTTPS at the gateway or edge; ② move secrets out of <code>.env</code> into a secret manager;
        ③ partition <code>gateway_access_log</code> and <code>agent_*</code> audit tables by time with off-host backups.
      </Note>
    </section>

    {/* ================= Development ================= */}
    <section className="doc-section">
      <H2 id="repos" num="10">Repos &amp; test suites</H2>
      <P>
        Prerequisites: Go 1.24+ (1.25 for CICD), Python 3.11+, Node 18/20+, PostgreSQL 16 (<code>pgvector</code> + <code>pg_trgm</code>),
        Redis and Docker Desktop. All <strong>11 public Apache-2.0 repositories</strong> live under {gh("", "github.com/ZebraOps")}:
      </P>
      <Table
        head={["Repository", "Stack / role", "Tests &amp; baseline"]}
        rows={[
          [gh("zebra-agent"), "Python · Control plane / MCP / Xiaoma / checks", "pytest tests (127) · check-all --fast (11)"],
          [gh("zebra-admin"), "React 19 + Vite + antd 5 · Web console", "npm run typecheck · vitest run (17)"],
          [gh("zebra-gateway"), "Go 1.24 / Gin · Auth, routing & audit log", "go test ./... (90)"],
          [gh("zebra-rbac"), "FastAPI · Identity, roles, menus & grants", "pytest (122)"],
          [gh("zebra-cicd"), "Go 1.25 / Gin · Releases, K8s & hosts", "go test ./... (175)"],
          [gh("zebra-rag"), "FastAPI + pgvector · Hybrid retrieval & eval", "pytest (118, zebra_rag_test DB)"],
          [gh("zebra-alert"), "FastAPI · Alerting, on-call & playbooks", "pytest (74 offline) + acceptance.py (21)"],
          [gh("zebra-job"), "FastAPI · Scheduler, parallel groups & approvals", "pytest (35)"],
          [gh("zebra-demo"), "Docker Compose · Demo stack source", "bash demo/verify.sh (13 checks)"],
          [gh("zebraops"), "Docs + synced demo · Front door & ops docs", "Static & compose CI checks"],
          [gh("zebra-web"), "React 18 + Vite · Public site & docs (this page)", "npm run build + dist artifact check"]
        ]}
        small
      />
    </section>

    <section className="doc-section">
      <H2 id="workflow" num="11">APIs &amp; MCP workflow</H2>
      <P>
        After adding or changing backend endpoints, Xiaoma will not see them until you re-run the contract pipeline in <code>ZebraAgent</code>:
      </P>
      <Code label="Contract → catalog → verify rules → checks">{`# 1. Re-extract route contract from sibling repos (<zebraops_root> = parent dir)
python scripts/extract_routes.py <zebraops_root> contracts/routes_actual.yaml
python contracts/check_contracts.py

# 2. Regenerate MCP catalog and check verification rules (weak <= 25, 0 uncovered)
python tools/gen_catalog.py
python tools/gen_verify_all.py --check

# 3. Sync capability store, run platform checks and eval suites
curl -X POST http://127.0.0.1:4126/assistant/capabilities/sync -H "Authorization: Bearer <TOKEN>"
python deploy/scripts/check-all.py --fast     # 11 platform checks
python deploy/scripts/agent-eval.py --run     # 30-case agent benchmark
python deploy/scripts/kb-eval.py --run        # 64-case RAG evaluation`}</Code>
      <Note tone="warn" title="Common developer gotchas">
        ① <strong>Never run two ZebraRAG pytest processes concurrently</strong> (e.g. pushing ZebraRAG and ZebraAgent in parallel) — they contend on the shared test DB;
        ② Frontend type-check truth is <code>npx tsc -b</code>, not <code>tsc --noEmit</code>;
        ③ <code>ZebraRBAC</code> <code>/api/login/access-token</code> accepts <code>application/json</code> only.
      </Note>
    </section>

    <section className="doc-section">
      <H2 id="design" num="12">Design, limits &amp; links</H2>
      <H3>Visual system (monochrome + Safety Orange)</H3>
      <Table
        head={["Token", "Value", "Usage"]}
        rows={[
          ["Ink / Black", "#141311 / #08090B", "Light-surface text / dark-surface ground"],
          ["White / Gray", "#FDFDFB / #7C7C77", "Light-surface ground / muted hierarchy"],
          ["Safety Orange", "#F97316", "Punctuation accents only (indices, primary CTA, hover)"]
        ]}
        small
      />
      <H3>Known limits</H3>
      <Table
        head={["Limit", "Current state"]}
        rows={[
          ["Destructive actions", "Not exposed to models; write mode unlocks read / write only"],
          ["Weak verify rules", "22 weak rules remain in the 149-rule baseline (stateless probes/triggers; capped at <= 25 by CI)"],
          ["Single-tenant / single-node", "One deployment per team; no PG replica, HA or audit table partitioning yet"],
          ["Auth cache", "Gateway caches RBAC decisions for 300s (or call internal purge endpoint)"],
          ["Agent eval scope", "30-case benchmark defaults to deterministic stub regression; track live LLM telemetry in production"]
        ]}
        small
      />
      <H3>Further reading &amp; contributing</H3>
      <Table
        head={["Topic", "Where"]}
        rows={[
          ["Deploy / upgrade / backup / troubleshooting", <a href="https://github.com/ZebraOps/zebraops/tree/main/docs/operations" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>zebraops/docs/operations/</a>],
          ["User guide / glossary / governance", <><a href="https://github.com/ZebraOps/zebraops/tree/main/docs/user-guide" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>docs/user-guide/</a> · <a href="https://github.com/ZebraOps/zebraops/blob/main/docs/glossary.md" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>glossary.md</a> · LICENSE / SECURITY / CONTRIBUTING</>],
          ["Issues, PRs &amp; contact", <>GitHub {gh("", "github.com/ZebraOps")} or <a href="mailto:iamnumachen@gmail.com" style={{ color: "inherit", textUnderlineOffset: "3px" }}>iamnumachen@gmail.com</a></>]
        ]}
        small
      />
    </section>

    <footer className="doc-foot">
      <div><b>ZebraOps</b> · Distinctive Clarity, Masterful Operations</div>
      <div className="doc-foot-links">
        <a href="/">Back to home</a>
        <a href="/services.html">Services</a>
        <a href="mailto:iamnumachen@gmail.com">iamnumachen@gmail.com</a>
      </div>
    </footer>
  </>;
}
