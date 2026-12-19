import React from "react";
import { H2, H3, P, Table, Code, Note } from "./doc-ui.jsx";

export function EnContent() {
  return <>
    <div className="doc-hero">
      <div className="doc-eyebrow">ZEBRAOPS / SYSTEM DOCUMENTATION</div>
      <h1>Operations you can <em>authorize, verify and replay</em></h1>
      <p>
        This document describes ZebraOps as a whole: a classic microservice + RBAC operations
        platform wrapped in a governed AI tool surface. It is not a marketing page. It covers
        implementation details, measured numbers, and the parts that are not finished yet.
      </p>
      <div className="doc-hero-meta">
        <span>15 chapters</span><span>·</span><span>2026-12</span><span>·</span>
        <span>Platform v1.0</span>
      </div>
    </div>

    {/* 01 */}
    <section className="doc-section">
      <H2 id="overview" num="01">What this is</H2>
      <P>
        ZebraOps puts permissions, release, infrastructure, the knowledge base and the AI
        assistant behind one entry point. Its core claim is not “we plugged in an LLM”, but
        that the model's actions can be <strong>authorized, verified and replayed</strong>.
      </P>
      <Table
        head={["Boundary", "How it is enforced", "Consequence if violated"]}
        rows={[
          ["The Agent never connects to the database / K8s directly", "The Xiaoma process has no DB / K8s client, only MCP tools", "Rejected in code review"],
          ["Authorization lives in the gateway", "Tool calls carry an on-behalf-of JWT; permission = caller permission ∩ tool ceiling", "403 on overreach; the tool layer does not fall back"],
          ["Writes must close the loop", "dry-run + approval + Verify + rollback declaration; missing any one disqualifies the tool", "The tool never enters the model's visible list"]
        ]}
      />
      <H3>Current scale (measured 2026-12)</H3>
      <Table
        head={["Metric", "Value", "How it was checked"]}
        rows={[
          ["Routes / exposed", "287 / 270", "contracts/routes_actual.yaml"],
          ["Callable actions", "270 (read 126 / write 107 / destructive 37)", "counts expanded from catalog.yaml"],
          ["Tools", "46 (read 13 / write 8 / destructive 25); MCP adds 4 control-plane + 1 rag_query = 51", "catalog.yaml + server.py"],
          ["Write operations / verification rules", "144 writes / 126 rules (strong 47 · medium 13 · weak 66) · 18 unverifiable", "gen_verify_all.py --check"],
          ["Knowledge-base corpus", "23 documents / 80 chunks / 12,975 characters", "chunks table"],
          ["Admin console pages", "7 top-level menu groups (61 menu items) / 69 frontend routes", "ZebraAdmin/src/router/routes.tsx"]
        ]}
        small
      />
      <Note title="Why interface count is not tool count">
        287 → 46 is <strong>convergence</strong>, not deletion. Broad K8s routes were split by
        resource into 15 focused tools such as <code>cicd_k8s_pods</code>, <code>cicd_k8s_workloads</code>
        {" "}and <code>cicd_k8s_cluster</code>; a single <code>cicd_k8s_workloads</code> tool aggregates
        six actions across queries, Pod listing, resource quotas, scaling and rolling restarts.
        Parameters decide the behavior, so the model sees “restart a workload”, not 287 scattered URLs.
      </Note>
    </section>

    {/* 02 */}
    <section className="doc-section">
      <H2 id="architecture" num="02">Architecture and services</H2>
      <P>
        Eight platform services (nine running processes, with ZebraAgent split into control plane
        and Xiaoma) plus five infrastructure pieces. Every external request enters through the
        gateway, and no frontend connects directly to a backend service — that is the precondition
        for the permission model.
      </P>
      <Table
        head={["Service", "Port", "Stack", "Responsibility"]}
        rows={[
          ["ZebraAdmin", "4120", "React 19 + Vite + antd 5", "The only frontend: business pages + AI pages + Xiaoma entry"],
          ["ZebraGateway", "4121", "Go / Gin", "The only entry: JWT validation → permission decision → reverse proxy"],
          ["ZebraRBAC", "4122", "FastAPI + SQLAlchemy 2.0", "Identity and permission decision center"],
          ["ZebraCICD", "4123", "Go / Gin + Jenkins + K8s client", "Release, K8s operations, machine management"],
          ["ZebraRAG", "4124", "FastAPI + pgvector", "Document ingestion and retrieval Q&A"],
          ["ZebraAgent control plane", "4125", "FastAPI", "incident / approval / write reconciliation / resume"],
          ["Xiaoma assistant", "4126", "FastAPI + SSE", "Conversation runtime: loop / tools / memory / billing"],
          ["ZebraAlert", "4127", "FastAPI", "Alert intake / normalization / correlation / suppression / routing / playbook trigger"],
          ["ZebraJob", "4128", "FastAPI", "Scheduling and orchestration: conditions, verification, human approval, parameterization"],
          ["PostgreSQL", "15432", "PG 16 + pgvector", "Six business databases + all audit tables"],
          ["Redis", "6379", "Redis", "CICD async queues and cache"],
          ["Jenkins", "9080", "Self-built LTS image", "Pipeline execution"],
          ["registry", "5000", "registry:2", "Image registry"],
          ["kind cluster", "—", "kind zebra", "K8s rehearsal environment"]
        ]}
      />
      <H3>Request path</H3>
      <Code label="Browser → gateway → services">{`Browser
  │  HTTPS (Cloudflare Tunnel) / HTTP
  ▼
ZebraAdmin :4120 ──fetch──▶ ZebraGateway :4121
                              │ 1. verify JWT
                              │ 2. method + uri → RBAC decision (TTL cache)
                              │ 3. reverse proxy
      ┌───────────┬───────────┼───────────┬───────────┬───────────┐
      ▼           ▼           ▼           ▼           ▼           ▼
  ZebraRBAC   ZebraCICD   ZebraRAG   ZebraAgent  ZebraAlert   ZebraJob
    :4122       :4123       :4124       :4125       :4127       :4128
      └───────────┴───────────┴─────┬─────┴───────────┴───────────┘
                                    ▼
                            PostgreSQL :15432`}</Code>
      <Code label="Xiaoma is a separate path with the same destination">{`Xiaoma :4126 ──MCP(stdio)──▶ MCP server (46 tools; +4 control-plane +1 rag_query = 51)
             ──HTTP + on-behalf-of JWT──▶ Gateway :4121`}</Code>
      <H3>Data layers</H3>
      <Table
        head={["Database", "Contents"]}
        rows={[
          ["zebra_rbac", "Users, groups, roles, permission points, menus, organizations, positions"],
          ["zebra_gateway", "Dynamic route table, allowlist, access logs"],
          ["zebra_cicd", "Repositories, applications, environments, templates, deployment records, approvals (deploy_approvals), K8s clusters, machines"],
          ["zebra_rag", "Documents, chunks, embeddings (pgvector, 1536 dimensions), retrieval & platform_config (30 items)"],
          ["zebra_alert", "Alert sources, alert instances, event timelines, notification logs, silences, active probes, channels/routes/on-call, playbook bindings"],
          ["zebra_job", "Job definitions, execution history (job_runs), leader leases (job_locks), approval requests and domain routing rules"],
          ["zebra_cicd (agent_* control-plane tables, key ones below)", "trace / tool_call / approval / incident / session / message / tool / skill / capability / memory / model / llm_call / mcp_server"]
        ]}
      />
      <Note title="Why audit tables share the release database">
        <code>agent_tool_call</code> frequently JOINs release records, and cross-database
        joins are not possible. The cost is more concentrated write pressure, so production
        should partition by time.
      </Note>
    </section>

    {/* 03 */}
    <section className="doc-section">
      <H2 id="access" num="03">Identity and permissions</H2>
      <P>
        The model is RBAC: user → group/role → permission point (method + uri). Exactly one
        place makes the decision — the gateway. Business services do not check permissions
        themselves and do not trust identity headers.
      </P>
      <H3>Decision order for one request</H3>
      <Table
        head={["Step", "What happens", "On failure"]}
        rows={[
          ["1", "Parse the JWT and read userId / role", "401"],
          ["2", "Ask RBAC whether the role holds this method + uri permission (TTL cache)", "403"],
          ["3", "Write the gateway access log (user, path, status, latency, IP, upstream)", "—"],
          ["4", "Reverse-proxy to the target service and pass identity headers through", "502/504"]
        ]}
        small
      />
      <H3>on-behalf-of: the AI is never larger than the person</H3>
      <Code>{`User clicks (initiator = user:1)
   │
   ▼
Xiaoma runtime takes the initiator's JWT (not a service account)
   │
   ▼
MCP → Gateway: Authorization: Bearer <initiator JWT>
   │
   ▼
RBAC decides: does this person's role hold this permission?`}</Code>
      <P>
        The result is direct: an administrator using the assistant can change a cluster;
        a read-only user using the same assistant can only look. The
        <code>agent-mcp</code> service account is used only for the platform's own
        background work, never to run conversations.
      </P>
      <H3>Two layers of capability governance</H3>
      <Table
        head={["Layer", "What it governs", "Where"]}
        rows={[
          ["Capability", "What the model can “see”: no binding = read-only everywhere; with a binding = allowlist", "/agent/capabilities, field agent_capability_binding"],
          ["Permission", "Whether the model can “actually do it”: RBAC + gateway", "ZebraRBAC + ZebraGateway"]
        ]}
      />
      <Note title="Why split the two layers">
        “Allow a role to restart K8s workloads” and “allow that role to approve” are two
        independent things. Merged together, one grant would also hand over approval — which
        means letting the model approve itself.
      </Note>
    </section>

    {/* 04 */}
    <section className="doc-section">
      <H2 id="write-path" num="04">The write-operation loop</H2>
      <P>
        Any action that changes system state must complete five steps. Miss one, and the
        tool never appears in the model's visible list.
      </P>
      <Table
        head={["Step", "What happens", "Recorded in"]}
        rows={[
          ["1 dry_run", "Compute “what would happen”; no writes, no real call", "—"],
          ["2 approval", "Create an approval request with a pre_state snapshot and wait for a human", "agent_approval"],
          ["3 execute", "Execute the real call with two-phase accounting (in-flight first, result after)", "agent_tool_call"],
          ["4 verify", "Re-read the real state against verify_rules", "agent_tool_call.verify_status"],
          ["5 rollback", "On failure, roll back allowlisted fields per rollback_rules", "agent_tool_call.rollback_of"]
        ]}
      />
      <H3>A real example</H3>
      <P>
        Incident #13: change the application probe from <code>/readyz</code> to
        <code>/healthz</code>.
      </P>
      <Table
        head={["Step", "Evidence"]}
        rows={[
          ["dry-run", "The diff is a single field (health_check_path)"],
          ["approval", "approval #16, actor = a human (page action)"],
          ["execute", "agent_tool_call #449"],
          ["verify", "verify_status = verified (re-read confirms /healthz is live)"],
          ["rollback", "agent_tool_call #451, rollback_of = 449, approval status → rolled_back"]
        ]}
        small
      />
      <H3>Verification strength: no pretending everything can be verified</H3>
      <P>
        144 write operations, 126 verification rules, 18 explicitly marked unverifiable, <strong>0 uncovered</strong>. Rules are
        graded by confidence: <strong>strong 47</strong> (assert specific field values),
        {" "}<strong>medium 13</strong> (re-read using the returned id), and
        {" "}<strong>weak 66</strong> (only proves the endpoint returned 2xx,
        {" "}<em>not that the change was correct</em>). Another 18 actions
        (<code>exec</code> / <code>connect</code> / one-shot trigger kinds) are explicitly marked unverifiable,
        because their output exists only on the target machine or transient stream (<code>126 + 18 = 144</code>;
        merging handwritten and generated rule files yields 131 effective runtime rules).
      </P>
      <Note tone="warn" title="State this clearly">
        Dressing a weak verification up as strong is handing yourself a fake acceptance
        sheet. That is why the platform has a view dedicated to unverified writes
        (<code>v_unverified_writes</code>). It should be empty; if it is not, some write did
        not close the loop.
      </Note>
    </section>

    {/* 05 */}
    <section className="doc-section">
      <H2 id="tools" num="05">The AI tool surface</H2>
      <P>
        Tools are not mirrors of endpoints; they are semantic aggregates of actions. Each
        tool declaration hard-codes three things: the action list, each action's risk level,
        and the risk ceiling.
      </P>
      <Code label="tools/catalog.yaml excerpt">{`- name: cicd_k8s_pods
  service: cicd
  resource: k8s_pods
  risk_max: destructive
  actions:
    - { id: get_pods, action: get,    risk: read,        method: GET,    gw_path: /cicd/api/k8s/clusters/{cluster_id}/pods }
    - { id: get_logs, action: get,    risk: read,        method: GET,    gw_path: /cicd/api/k8s/clusters/{cluster_id}/pods/{pod}/logs }
    - { id: delete,   action: delete, risk: destructive, method: DELETE, gw_path: /cicd/api/k8s/clusters/{cluster_id}/pods/{namespace}/{name} }
    - { id: exec,     action: exec,   risk: destructive, method: POST,   gw_path: /cicd/api/k8s/clusters/{cluster_id}/pods/{pod}/exec }`}</Code>
      <P>
        The model sees <code>cicd_k8s_pods(action="get_pods", cluster_id=1)</code>, not a
        hand-assembled URL. <strong>Visibility is trimmed per action risk</strong>: read-only mode
        does not blindly hide an entire mixed tool; instead it strips non-<code>read</code> write and
        destructive entries directly out of the tool's <code>action</code> enum (hiding the tool only
        when zero readable actions remain), so the model never gets the chance to pass a mutating
        action. Beyond the 46 contract tools, the MCP server registers 4 control-plane tools and 1
        {" "}<code>rag_query</code> tool (51 MCP tools total).
      </P>
      <Table
        head={["Current tool surface", "Value"]}
        rows={[
          ["Total tools", "46"],
          ["read / write / destructive tools", "13 / 8 / 25"],
          ["Total actions (read / write / destructive)", "270 (126 / 107 / 37)"]
        ]}
        small
      />
      <H3>Skills and memory</H3>
      <Table
        head={["Capability", "Mechanism"]}
        rows={[
          ["Skill", "Always in the catalog (name + one line in the prompt) / preloaded on match (tokenized by question, at most one body) / loaded on demand (the model calls load_skill)"],
          ["Memory", "Session history (agent_session/message) + long-term memory (agent_memory) + history recall (recall_history)"],
          ["Deleting memory", "Soft delete: archived entries stop being injected into prompts but can be restored; eviction uses the same path"]
        ]}
      />
      <Note title="Billing">
        Three-part pricing (cache hit / miss / output) plus off-peak half price. One measured
        call with 4218 prompt tokens (3968 hit / 250 miss / 85 output) cost ¥0.001339 — 6.6×
        cheaper than a naive “all miss” estimate. Context engineering is not just cheaper; it
        is also faster.
      </Note>
    </section>

    {/* 06 */}
    <section className="doc-section">
      <H2 id="rag" num="06">Knowledge base and retrieval</H2>
      <P>
        The knowledge base answers “how does the model know the conventions of this machine?”.
        It does not stuff documents into the prompt; it retrieves first, then generates, and
        every answer can point back to a specific chunk.
      </P>
      <Code label="Two pipelines">{`Ingest: document ─▶ parse/clean ─▶ chunk ─▶ embedding(1536) ─▶ pgvector
Retrieve: question ─▶ embedding ─▶ vector recall ─▶ threshold filter ─▶ rerank ─▶ assemble context ─▶ generate (with citations)`}</Code>
      <Table
        head={["Metric", "Measured value", "How it was checked"]}
        rows={[
          ["Corpus", "23 documents / 80 chunks / 12,975 characters", "select count(*), sum(length(content)) from chunks"],
          ["Vector dimensions", "1536, consistent across the database", "select distinct vector_dims(embedding)"],
          ["Embedding model", "text-embedding-v4 for all chunks", "chunks.embedding_model"],
          ["Evaluation", "Recall 100% / MRR 0.967 / refusal 100% / false refusal 0%", "logs/kb-eval/v10-chunker-fix.json"],
          ["Full rebuild", "23 documents in 10.5 seconds", "rebuild-embeddings.py --apply"],
          ["API", "28 business endpoints (31 routes total)", "/openapi.json"]
        ]}
        small
      />
      <Note tone="warn" title="Read evaluation numbers against corpus size">
        23 documents and 80 chunks are only 12,975 characters; Recall 100% is not hard at
        this scale. The real test is the thousand-document range: chunking strategy, hybrid
        retrieval and reranking all have to be redone. These numbers prove the pipeline
        works; they do not prove it will work well on your material.
      </Note>
    </section>

    {/* 07 */}
    <section className="doc-section">
      <H2 id="alerting" num="07">Alerting and response</H2>
      <P>
        Other platforms make monitoring and remediation two products joined by manual work.
        Here it is one chain: <strong>signal in → normalize and reduce noise → bind a playbook
        → run orchestration → human approval → verify and record</strong>. Every link has a
        boundary; none does another's job.
      </P>
      <Table
        head={["Stage", "Capability", "Boundary"]}
        rows={[
          ["Intake", "Alertmanager / Zabbix / CloudEvents / generic HTTP / field-mapping templates", "Signals only; it does not store metrics or logs"],
          ["Probing", "http / tcp / promql, configuration-driven; N consecutive failures to fire, M consecutive successes to recover (defaults N=2, M=1)", "Single blips only change counters; no false alert or premature recovery"],
          ["Governance", "Entity-fingerprint dedupe · silence · flapping suppression · parent alerts suppress children", "Suppression is not discard; suppressed children remain queryable"],
          ["Correlation", "Recent changes (CICD) · topology impact snapshot (agent_api)", "Does not decide root cause; only supplies evidence"],
          ["Delivery", "Tiered routing · P0 escalation · daily digest (P2 + flapping)", "Flapping drops to the digest; recovery is pushed"],
          ["Decision", "Playbook binding (match + cooldown; trigger only)", "ZebraAlert does not execute remediation"],
          ["Execution", "ZebraJob: conditional steps / verification gates / parameterization / human approval / abort on failure", "No business logic"],
          ["Gatekeeping", "Multi-person approval · risk tiering (declarations can only tighten) · timeout → escalate → grace → abort", "Identity comes from the gateway, not the request body"]
        ]}
      />
      <H3>Three design trade-offs that must be stated</H3>
      <P>
        <strong>1. Parent suppresses child.</strong> When a host dies, dozens of pods below it
        fire at once. On-call needs “this node is down, with 59 children”, not 60 separate
        pages. When the parent recovers, still-firing children are pushed again — that is the
        alert that actually needs handling.
      </P>
      <P>
        <strong>2. The approver count is computed from risk.</strong> Letting the person filling
        in the form choose how many approvals are needed hands the security level to a casual
        click. DELETE +3, production +1, batch semantics +1; the score decides 1/2/3 people.
        Declarations can only tighten, never loosen — labelling a database deletion as
        “1 person” does not take effect.
      </P>
      <P>
        <strong>3. Adding a source requires no code change.</strong> A field-mapping template
        only describes how to read fields; try the mapping live against a real sample. Entity
        inference, fingerprints and dedupe still go through the shared pipeline. Otherwise
        every source grows its own rules and the platform fractures into N half-products.
      </P>
      <Note tone="warn" title="Known boundary">
        Topology impact depends on the agent_api topology snapshot. When no node matches, it
        explicitly shows “unknown” — guessing an impact surface is worse for troubleshooting
        than showing nothing.
      </Note>
    </section>

    {/* 08 */}
    <section className="doc-section">
      <H2 id="cicd" num="08">Release and infrastructure</H2>
      <P>
        The release center does three things: register projects / repositories / applications
        / environments clearly, chain builds and deployments into a repeatable pipeline, and
        keep every release as a server-side record.
      </P>
      <Table
        head={["Stage", "Implementation", "Recorded in"]}
        rows={[
          ["Trigger", "Manual / batch / scheduled; a version can be pinned (commit / tag / timestamp)", "deploy_task"],
          ["Build", "Jenkins pipeline, build template + parameter template", "build log + image tag"],
          ["Deploy", "K8s Deployment / native services, separated by environment", "application_deployment"],
          ["Approval", "Production releases can require human approval, with auto-reject on timeout", "deploy_approvals"],
          ["Verify", "Post-deploy health checks (Pod readiness, /healthz probe)", "verify result written back to the task"],
          ["Rollback", "Roll back by version, preserving the rollback_of relation", "task chain"]
        ]}
      />
      <P>
        Task state machine: <code>PENDING / PENDING_APPROVAL → BUILDING → PUSHING → DEPLOYING → SUCCESS | FAILED | CANCELLED</code>.
        Failure is not a dead end — every row in the table has “redeploy”.
      </P>
      <H3>K8s and hosts</H3>
      <Table
        head={["Object", "What you can do"]}
        rows={[
          ["Clusters / workloads", "View, scale, restart, rolling update, inspect Pods and events"],
          ["Nodes / Pods", "Read-only diagnostics; container terminal (xterm) opened by permission"],
          ["Linux machines", "Register, liveness probe, batch commands (high-risk actions require approval)"],
          ["Image registry / Git servers", "Register and probe connectivity"]
        ]}
      />
    </section>

    {/* 09 */}
    <section className="doc-section">
      <H2 id="audit" num="09">Audit and replay</H2>
      <P>
        All external requests pass through the gateway, so access logs are complete; all AI
        actions land in <code>agent_*</code> tables, so “why did the model do this” can be
        replayed afterwards.
      </P>
      <Table
        head={["Table", "What it records"]}
        rows={[
          ["gateway access log", "Time, user, method, path, status, latency, IP, upstream"],
          ["agent_trace", "The call chain of one session (trace_id ties the whole chain together)"],
          ["agent_tool_call", "Each tool call: parameters, result, latency, verify_status, rollback_of"],
          ["agent_approval", "Approval request: who started it, who approved, when, approved or rejected"],
          ["agent_incident", "Incident state machine: observe → hypothesize → plan → awaiting_approval → acting → verifying → closed"]
        ]}
      />
      <P>
        The audit replay page lays an AI call chain out on a timeline: model → tool → approval
        → verification. It is not about “searching logs”; it answers “that restart at 14:20
        last Wednesday — who approved it, and what did the system see before approving?”.
      </P>
    </section>

    {/* 10 */}
    <section className="doc-section">
      <H2 id="demo" num="10">One-command demo stack</H2>
      <P>
        The whole platform fits into 13 long-running containers plus a one-shot seed. It starts
        with one command and needs no model key — the model runs against an in-container stub.
      </P>
      <Code label="Up / verify / down">{`cd zebraops
bash demo/up.sh          # build + start the stack + seed data
bash demo/verify.sh      # acceptance (13 assertion sections): health, login, data, SSE, etc.
docker compose -p zebrademo -f demo/docker-compose.demo.yml down -v`}</Code>
      <Table
        head={["Service", "Demo port", "Dev port"]}
        rows={[
          ["web (nginx + frontend bundle)", "8080", "4120"],
          ["gateway", "5121", "4121"],
          ["rbac", "5122", "4122"],
          ["cicd", "5123", "4123"],
          ["rag", "5124", "4124"],
          ["agent-api", "5125", "4125"],
          ["xiaoma", "5126", "4126"],
          ["alert", "5127", "4127"],
          ["job", "5128", "4128"],
          ["stub (stub model)", "5199", "4199"],
          ["slow (in-network slow target)", "5133 (in-container)", "—"],
          ["postgres", "55432", "15432"],
          ["redis", "56379", "6379"]
        ]}
        small
      />
      <Note title="Why isolate it">
        The demo stack uses its own project (<code>zebrademo</code>), container names
        (<code>demo-*</code>), network and volumes, and binds every port to
        <code>127.0.0.1</code>, so it never interferes with the dev stack
        (<code>zebra-*</code>, 4120-4128). The demo account is
        <code>admin / demo-admin-2026</code> (a fake value, local only).
      </Note>
    </section>

    {/* 11 */}
    <section className="doc-section">
      <H2 id="deploy" num="11">Deployment and entry points</H2>
      <P>
        The public website is a pure static bundle running on Cloudflare Workers static assets,
        independent of the host machine; the admin console and Jenkins run in “single-machine”
        form: every service binds 127.0.0.1, public access comes in through Cloudflare Tunnel,
        and there is no port mapping or public IP.
      </P>
      <Table
        head={["Domain", "Points to", "Protection"]}
        rows={[
          ["zops.org.cn / www.zops.org.cn", "Cloudflare Workers static assets (dist)", "Public"],
          ["web.zops.org.cn", "Same worker (legacy entry, kept for links)", "Public"],
          ["zebra.zops.org.cn", "Local 18080 (nginx: serves the frontend dist + proxies the API)", "Access control (SSO / Access)"],
          ["jenkins.zops.org.cn", "Local 9080", "Access control (SSO / Access)"]
        ]}
      />
      <Note tone="warn" title="Three things to change for production">
        ① Move HTTPS termination to the gateway or the edge; ② put secrets in secret
        management, not <code>.env</code>; ③ partition audit tables by time. Without these
        three, do not promise an SLA externally.
      </Note>
    </section>

    {/* 12 */}
    <section className="doc-section">
      <H2 id="design" num="12">Design system</H2>
      <P>
        The base is a tinted black-white-gray set; emphasis comes from <strong>inversion</strong>,
        not extra colors. The website adds exactly one accent — <strong>safety orange</strong> —
        only at punctuation level (section dots, numbers, primary buttons, hover). No color
        stacking, no gradients. The console uses the same black-and-white token set.
      </P>
      <Table
        head={["Color", "Value", "Where it is used"]}
        rows={[
          ["Ink", "#141311", "Body text and text on light surfaces"],
          ["Black", "#08090B", "Primary visual weight, brand, dark backgrounds"],
          ["White", "#FDFDFB", "Light surfaces, emphasis and primary text on dark"],
          ["Gray", "#7C7C77", "Hierarchy, secondary information, interface detail (lifted to #8F8F8A on dark)"],
          ["Dark gray", "#151517", "Product panels, data surfaces, cards"]
        ]}
      />
      <Table
        head={["Rule", "Convention"]}
        rows={[
          ["Accent", "Follows lightness by default (ink on light / white on dark); users may customize, but below 3:1 contrast interactive elements fall back to the default"],
          ["Website accent", "Safety orange #f97316, only for punctuation-level emphasis (dots / numbers / primary buttons / hover)"],
          ["Status colors", "success / warning / danger are low-saturation, under 5% of the surface, always on neutral backgrounds"],
          ["Typography", "DM Sans + Noto Sans SC; numbers, IDs and paths are always monospace (DM Mono)"],
          ["Motion", "Only two: enter (translate + fade) and loading (breathing); disabled under prefers-reduced-motion"],
          ["Forbidden", "Gradient text, glassmorphism, neon glow, AI purple / tech teal, unsourced percentages"]
        ]}
      />
    </section>

    {/* 13 */}
    <section className="doc-section">
      <H2 id="repos" num="13">Repository map</H2>
      <Table
        head={["Repository", "Responsibility", "Stack"]}
        rows={[
          ["zebra-admin", "Admin console: business pages + AI pages + Xiaoma entry", "React 19 + Vite + antd 5"],
          ["zebra-gateway", "API gateway: JWT, dynamic routing, access logs", "Go / Gin"],
          ["zebra-rbac", "Permission center: users, groups, roles, menus, organizations", "FastAPI + PG"],
          ["zebra-cicd", "Release center + infrastructure + K8s operations", "Go / Gin"],
          ["zebra-rag", "Knowledge base: ingestion, retrieval, evaluation", "FastAPI + pgvector"],
          ["zebra-agent", "Tool surface (MCP), control plane, Xiaoma assistant, architecture docs", "Python"],
          ["zebra-alert", "Alert intake / governance / routing / on-call / incident aggregation", "FastAPI + PG"],
          ["zebra-job", "Scheduling kernel: timers, orchestration, approval, risk tiering", "FastAPI + PG"],
          ["zebra-demo", "One-command demo stack source: 13-container orchestration, seed, 13-section acceptance", "Docker Compose"],
          ["zebraops", "Project front door + synced demo stack + platform operations & governance docs", "Docs + Docker Compose"],
          ["zebra-web", "Public website (4 standalone HTML entries; this page lives here)", "React 18 + Vite"]
        ]}
      />
      <P>
        Eleven public repositories (hosted under the GitHub <code>ZebraOps</code> organization,
        Apache-2.0), one PostgreSQL instance (six business databases). The original architecture
        and operations documents live under ZebraAgent's <code>docs/</code> and zebraops's
        {" "}<code>docs/</code> (ARCHITECTURE, AI-NATIVE, RAG-ARCHITECTURE, operations and more);
        this page is their public-facing consolidation. The code for this page lives in the
        zebra-web repository.
      </P>
    </section>

    {/* 14 */}
    <section className="doc-section">
      <H2 id="limits" num="14">Known limits</H2>
      <P>This section lists only what is not finished, without polishing.</P>
      <Table
        head={["Limit", "Current state"]}
        rows={[
          ["Verification strength", "Of 126 rules, 66 are weak (prove 2xx only), 47 are strong and 13 are medium; weak rules are still converging"],
          ["Delete-type actions", "Write mode only opens read / write; delete is still not exposed to the model"],
          ["External MCP servers", "Connected to the Xiaoma runtime via persistent stdio / HTTP sessions; tool catalogs currently use a 60s cache without push invalidation"],
          ["Multi-tenancy", "No tenant isolation; one deployment serves one team"],
          ["High availability", "All single-instance; PG has no replica; a restart interrupts service"],
          ["Permission cache", "The gateway caches with a TTL, so permission changes take up to one TTL to apply"],
          ["Audit partitioning", "Not partitioned; large volumes will need time-based splits"],
          ["Website content", "Marketing copy and AI illustrations are based on the demo environment, not production data"]
        ]}
      />
      <Note title="Why write these down">
        The easiest thing to overestimate about an operations platform is that it “fixes
        itself”. The limits above define what it can take on today: human-in-the-loop
        acceleration, not unattended self-healing.
      </Note>
    </section>

    {/* 15 */}
    <section className="doc-section">
      <H2 id="links" num="15">Related docs and participation</H2>
      <P>
        This is the public consolidation. Full documentation lives in the open-source
        repositories; go deeper as needed:
      </P>
      <Table
        head={["To learn about", "Where to go"]}
        rows={[
          ["License / security / contributing / trademark", <><a href="https://github.com/ZebraOps/zebraops" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>zebraops</a>: LICENSE, SECURITY.md, CONTRIBUTING.md, CODE_OF_CONDUCT.md, TRADEMARK.md</>],
          ["Deployment / upgrade / backup-restore / troubleshooting / configuration / capacity", <a href="https://github.com/ZebraOps/zebraops/tree/main/docs/operations" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>zebraops/docs/operations/</a>],
          ["User guide / FAQ / glossary", <><a href="https://github.com/ZebraOps/zebraops/tree/main/docs/user-guide" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>zebraops/docs/user-guide/</a>, <a href="https://github.com/ZebraOps/zebraops/blob/main/docs/glossary.md" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>docs/glossary.md</a></>],
          ["Documentation master plan (42 indexed items)", <a href="https://github.com/ZebraOps/zebraops/blob/main/docs/DOCS-PLAN.md" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>zebraops/docs/DOCS-PLAN.md</a>],
          ["Demo stack source (orchestration / seed / acceptance)", <a href="https://github.com/ZebraOps/zebra-demo" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>zebra-demo</a>],
          ["Per-service schemas / configuration / error codes", "each repo's docs/schema.md, docs/configuration.md, docs/errors.md"],
          ["Source code (11 public repos, Apache-2.0)", <>GitHub: <a href="https://github.com/ZebraOps" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>github.com/ZebraOps</a> (<a href="https://github.com/ZebraOps/zebraops" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>zebraops</a> · <a href="https://github.com/ZebraOps/zebra-demo" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>zebra-demo</a> · <a href="https://github.com/ZebraOps/zebra-admin" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>zebra-admin</a> · <a href="https://github.com/ZebraOps/zebra-gateway" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>zebra-gateway</a> · <a href="https://github.com/ZebraOps/zebra-rbac" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>zebra-rbac</a> · <a href="https://github.com/ZebraOps/zebra-cicd" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>zebra-cicd</a> · <a href="https://github.com/ZebraOps/zebra-rag" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>zebra-rag</a> · <a href="https://github.com/ZebraOps/zebra-agent" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>zebra-agent</a> · <a href="https://github.com/ZebraOps/zebra-alert" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>zebra-alert</a> · <a href="https://github.com/ZebraOps/zebra-job" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>zebra-job</a> · <a href="https://github.com/ZebraOps/zebra-web" target="_blank" rel="noreferrer" style={{ color: "inherit", textUnderlineOffset: "3px" }}>zebra-web</a>)</>]
        ]}
        small
      />
      <P>
        Contributions welcome: open an issue, send code, or reach out to the author.
      </P>
    </section>

    <footer className="doc-foot">
      <div>
        <b>ZebraOps</b> · Distinctive Clarity, Masterful Operations
      </div>
      <div className="doc-foot-links">
        <a href="/">Back to home</a>
        <a href="mailto:iamnumachen@gmail.com">iamnumachen@gmail.com</a>
      </div>
    </footer>
  </>;
}
