import { useMemo } from "react";

/**
 * 首屏右侧的整服务架构图。
 * 分层画（控制台 → 网关 → 服务面板 → 数据层 → 外部依赖），
 * 只用一枚箭头把「网关」接到「服务面板」，不给每个服务单独拉线 ——
 * 那样第二排的线会看起来像挂在前一排方框下面，容易被读成级联调用。
 * 不画任何第三方托管节点（CDN / 隧道 / 云厂商）。
 */

const SERVICES = [
  { name: "ZebraRBAC", sub: "用户 · 角色 · 权限", subEn: "Users · Roles · RBAC", port: "4122" },
  { name: "ZebraCICD", sub: "构建 · 发布 · 集群", subEn: "Build · Deploy · K8s", port: "4123" },
  { name: "ZebraRAG", sub: "检索 · 切片 · 评测", subEn: "Search · Chunk · Eval", port: "4124" },
  { name: "ZebraAlert", sub: "归一 · 降噪 · 值班", subEn: "Dedupe · Mute · On-call", port: "4127" },
  { name: "ZebraJob", sub: "调度 · 编排 · 审批", subEn: "Cron · Flow · Approve", port: "4128" },
  { name: "ZebraAgent", sub: "控制面 · MCP · 小马", subEn: "Control · MCP · Xiaoma", port: "4125/4126", ai: true },
];

const CHIP_W = 186;
const CHIP_H = 52;
const COLS = [18, 217, 416];
const ROWS = [184, 244];

export default function ArchDiagram({ lang = "zh" }) {
  const en = lang === "en";

  const chips = useMemo(
    () => SERVICES.map((s, i) => ({ ...s, x: COLS[i % 3], y: ROWS[Math.floor(i / 3)] })),
    []
  );

  const t = {
    console: en ? "ZebraAdmin console" : "ZebraAdmin 控制台",
    consoleSub: en ? "React · single page app" : "React · 单页应用",
    gateway: en ? "ZebraGateway · single entry" : "ZebraGateway · 统一入口",
    gatewaySub: en ? "JWT · routes · allowlist" : "JWT 鉴权 · 动态路由 · 白名单",
    svcLabel: en ? "BACKEND SERVICES × 6" : "后端服务 × 6",
    data: en ? "PostgreSQL (pgvector) · Redis" : "PostgreSQL（pgvector）· Redis",
    ext: en
      ? "External: Kubernetes · GitLab/Jenkins/Harbor · LLM provider"
      : "外部依赖：Kubernetes 集群 · GitLab / Jenkins / Harbor · 模型服务",
  };

  return (
    <svg
      className="arch-svg"
      viewBox="0 0 620 424"
      role="img"
      aria-label={en ? "ZebraOps service architecture" : "ZebraOps 服务架构图"}
    >
      <defs>
        <marker id="arch-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="rgba(255,255,255,.5)" />
        </marker>
      </defs>

      {/* 控制台 */}
      <rect x="150" y="2" width="320" height="44" className="arch-box arch-box-strong" />
      <text x="310" y="21" className="arch-name" textAnchor="middle">{t.console}</text>
      <text x="310" y="36" className="arch-sub" textAnchor="middle">{t.consoleSub}</text>
      <line x1="310" y1="46" x2="310" y2="64" className="arch-line" markerEnd="url(#arch-arrow)" />

      {/* 网关 */}
      <rect x="80" y="66" width="460" height="46" className="arch-box arch-box-strong" />
      <text x="96" y="86" className="arch-name">{t.gateway}</text>
      <text x="96" y="101" className="arch-sub">{t.gatewaySub}</text>
      <text x="524" y="86" className="arch-port" textAnchor="end">4121</text>
      <line x1="310" y1="112" x2="310" y2="132" className="arch-line" markerEnd="url(#arch-arrow)" />

      {/* 服务面板 */}
      <rect x="8" y="134" width="604" height="170" className="arch-panel" />
      <text x="20" y="151" className="arch-port">{t.svcLabel}</text>
      {chips.map((c) => (
        <g key={c.name}>
          <rect x={c.x} y={c.y} width={CHIP_W} height={CHIP_H} className={c.ai ? "arch-chip arch-chip-ai" : "arch-chip"} />
          <text x={c.x + 11} y={c.y + 21} className="arch-name arch-name-sm">{c.name}</text>
          <text x={c.x + CHIP_W - 11} y={c.y + 21} className="arch-port" textAnchor="end">{c.port}</text>
          <text x={c.x + 11} y={c.y + 38} className="arch-sub arch-sub-sm">{en ? c.subEn : c.sub}</text>
        </g>
      ))}

      {/* 数据层 */}
      <line x1="310" y1="304" x2="310" y2="322" className="arch-line" markerEnd="url(#arch-arrow)" />
      <rect x="80" y="324" width="460" height="42" className="arch-box" />
      <text x="96" y="350" className="arch-name arch-name-sm">{t.data}</text>

      {/* 外部依赖：虚线，出站 */}
      <line x1="310" y1="366" x2="310" y2="384" className="arch-line arch-line-dashed" markerEnd="url(#arch-arrow)" />
      <rect x="8" y="386" width="604" height="36" className="arch-box arch-box-dashed" />
      <text x="20" y="409" className="arch-sub arch-sub-sm">{t.ext}</text>
    </svg>
  );
}
