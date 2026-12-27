export const DOC_GROUPS = [
  {
    key: "intro",
    zh: "介绍",
    en: "Introduction",
    items: [
      {
        id: "overview",
        num: "01",
        zh: "快速认识",
        en: "Overview",
        readZh: "2 分钟",
        readEn: "2 min",
        keywords: "overview intro aiops apache mcp 边界 规模 367 72 179 149 35"
      },
      {
        id: "capabilities",
        num: "02",
        zh: "核心能力",
        en: "Core capabilities",
        readZh: "2 分钟",
        readEn: "2 min",
        keywords: "capabilities approval topology blast radius 审批 拓扑 爆炸半径 观察窗 证据单 账单"
      }
    ]
  },
  {
    key: "arch",
    zh: "架构",
    en: "Architecture",
    items: [
      {
        id: "architecture",
        num: "03",
        zh: "系统架构与数据",
        en: "Architecture & data",
        readZh: "3 分钟",
        readEn: "3 min",
        keywords: "architecture gateway rbac cicd rag alert job agent 4120 4121 4122 4123 4124 4125 4126 4127 4128 15432 6379 postgres redis rewrite"
      },
      {
        id: "access",
        num: "04",
        zh: "权限与安全边界",
        en: "Auth & boundaries",
        readZh: "3 分钟",
        readEn: "3 min",
        keywords: "auth jwt rbac superuser user_grants blast radius on-behalf-of 权限 安全 默认拒绝 403"
      },
      {
        id: "ai-loop",
        num: "05",
        zh: "AI 工具面与写闭环",
        en: "AI tools & write loop",
        readZh: "3 分钟",
        readEn: "3 min",
        keywords: "mcp catalog verify_rules rollback dry_run approval billing fallback 容灾 计费 预算 熔断 weak 25"
      },
      {
        id: "subsystems",
        num: "06",
        zh: "四大业务引擎",
        en: "Core subsystems",
        readZh: "4 分钟",
        readEn: "4 min",
        keywords: "rag pgvector pg_trgm draft archived alert playbook drill job parallel cicd ssa watch guard 飞书 feishu"
      }
    ]
  },
  {
    key: "deploy",
    zh: "部署",
    en: "Deployment",
    items: [
      {
        id: "demo",
        num: "07",
        zh: "一键演示栈",
        en: "Demo stack",
        readZh: "2 分钟",
        readEn: "2 min",
        keywords: "demo up.sh verify.sh 8080 5121 5122 5123 5124 5125 5126 5127 5128 5199 5133 4127 4128 stub slow admin docker compose 零 key"
      },
      {
        id: "local-stack",
        num: "08",
        zh: "本地全栈与监控",
        en: "Local stack & monitoring",
        readZh: "3 分钟",
        readEn: "3 min",
        keywords: "local start-all.ps1 windows env ZEBRA_SETTINGS_URL ZEBRA_INTERNAL_TOKEN victoriametrics grafana vmalert 3000 8428 8880 9094 9182 监控"
      },
      {
        id: "deploy",
        num: "09",
        zh: "入口与生产化",
        en: "Entry points & production",
        readZh: "2 分钟",
        readEn: "2 min",
        keywords: "cloudflare workers tunnel zops.org.cn jenkins https backup production sla 域名 生产"
      }
    ]
  },
  {
    key: "dev",
    zh: "开发",
    en: "Development",
    items: [
      {
        id: "repos",
        num: "10",
        zh: "仓库地图与测试",
        en: "Repos & test suites",
        readZh: "3 分钟",
        readEn: "3 min",
        keywords: "github repos zebraops pytest vitest go test 127 118 122 90 175 74 35 17 仓库 测试"
      },
      {
        id: "workflow",
        num: "11",
        zh: "新增接口与工具",
        en: "APIs & MCP workflow",
        readZh: "3 分钟",
        readEn: "3 min",
        keywords: "extract_routes gen_catalog gen_verify_all capabilities sync check-all agent-eval kb-eval tsc 开发 坑"
      },
      {
        id: "design",
        num: "12",
        zh: "规范、边界与参与",
        en: "Design, limits & links",
        readZh: "2 分钟",
        readEn: "2 min",
        keywords: "design tokens orange license contributing security adr glossary docs 规范 边界 参与"
      }
    ]
  }
];

export const ALL_DOCS = DOC_GROUPS.flatMap((g) =>
  g.items.map((item) => ({ ...item, groupKey: g.key, groupZh: g.zh, groupEn: g.en }))
);

export function findDoc(id) {
  return ALL_DOCS.find((d) => d.id === id) || ALL_DOCS[0];
}
