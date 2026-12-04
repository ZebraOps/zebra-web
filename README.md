# ZebraOps 官网（ZebraWeb）

[English](./README.en.md) | 中文

ZebraOps（斑马智能运维平台）的对外官网：React 18.3 + Vite 6，单页、双语，
着色黑白灰为基底、**安全橙**作强调色。独立仓库：`gitlab.com/zebra-ops/zebra-web`
（私有 GitLab `zebra-ops` 组），只有静态前端，不含业务逻辑。

> 黑白分明，运维有道。<br>Distinctive Clarity, Masterful Operations.

<!-- zebra-platform-map: 各仓库同一份，改一处要跟着改其余 9 个 -->
> **ZebraOps 平台的一个服务。** 官网 <https://web.zops.org.cn> · 系统文档 <https://web.zops.org.cn/docs.html> · 一条命令起全套演示见 [ZebraDemo](https://gitlab.com/zebra-ops/zebraops)

| 服务 | 职责 | 端口 |
| --- | --- | --- |
| [ZebraGateway](https://gitlab.com/zebra-ops/zebra-gateway) | 唯一入口：JWT 认证、动态路由、白名单、访问日志 | 4121 |
| [ZebraRBAC](https://gitlab.com/zebra-ops/zebra-rbac) | 用户 / 部门 / 角色 / 权限点 / 菜单树 | 4122 |
| [ZebraCICD](https://gitlab.com/zebra-ops/zebra-cicd) | 应用、构建、发布、K8s 集群与主机 | 4123 |
| [ZebraRAG](https://gitlab.com/zebra-ops/zebra-rag) | 知识库、切片、检索、评测 | 4124 |
| [ZebraAgent](https://gitlab.com/zebra-ops/zebra-agent) | 智能体、MCP 工具面、小马助手 | 4125 |
| [ZebraAlert](https://gitlab.com/zebra-ops/zebraalert) | 告警接入、归一、降噪、值班、事件 | 4127 |
| [ZebraJob](https://gitlab.com/zebra-ops/zebrajob) | 调度内核、多步编排、审批、重试 | 4128 |
| [ZebraAdmin](https://gitlab.com/zebra-ops/zebra-admin) | 控制台（React，唯一前端） | 4120 |
| [**ZebraWeb**](https://gitlab.com/zebra-ops/zebraweb) | 官网（静态单页，双语） | 5173 |
| [ZebraDemo](https://gitlab.com/zebra-ops/zebraops) | 演示栈编排 + 项目总览 | 8080 |

[![ci](https://github.com/ZebraOps/zebra-web/actions/workflows/ci.yml/badge.svg)](https://github.com/ZebraOps/zebra-web/actions/workflows/ci.yml)

## 📊 现状

| 页面 | 内容 |
|---|---|
| 首页 `index.html` → `src/main.jsx` | 品牌主张 + 真实后台截图 + 实测数据、能力索引、真实界面、如何工作、开源、联系（约 6 屏） |
| 品牌故事 `brand.html` → `src/brand.jsx` | 十二年一线经历、命名由来、使命 / 愿景 / 价值主张、价值观与信念 |
| 系统文档 `docs.html` → `src/docs.jsx` | 15 章，支持中英文切换：架构与服务、身份与权限、写操作闭环、AI 工具面、知识库、告警、发布、审计回放、演示栈、部署、设计系统、仓库地图与已知边界 |
| 品牌规范 | `docs/BRAND-STRATEGY.md`、`docs/BRAND.md`、`docs/DESIGN-legacy.md` |

公网：`web.zops.org.cn`（Cloudflare Tunnel → 5173，前置 Cloudflare Access）。

`vite.config.js` 配了三个 Rollup 入口，一次构建同时产出 `dist/index.html`、`dist/docs.html` 与 `dist/brand.html`；
文档页和品牌页都是独立 HTML 入口，不是 SPA 路由。

## 🚀 快速开始

需要 Node.js 18+。

```bash
npm install
npm run dev        # http://localhost:5173（绑定 0.0.0.0）
npm run build      # 产出 dist/
npm run preview    # 预览构建产物 http://localhost:4173
```

- 开发 / 预览都绑定 `0.0.0.0`；`server.allowedHosts` 放行 `*.zops.org.cn` 与 `*.trycloudflare.com`，便于经隧道访问。
- Windows 下可用 `serve-local.cmd` 以 Python 静态服务器托起 `dist/`（默认 http://127.0.0.1:5180）。
- 仓库没有测试 / lint 脚本。CI（`.gitlab-ci.yml`）在 `node:20-alpine` 上跑 `npm ci && npm run build`，用 npmmirror 源加速。

## 🎨 设计系统

以着色黑白灰为基底，**安全橙 `#F97316`** 只作强调：AI 标识、指标箭头、文档页当前章节、favicon。
颜色通过 `:root` 上的 CSS 自定义属性统一管理；边框用半透明发丝线而非实心灰。
字体为 DM Sans / DM Mono / Noto Sans SC。

| Token | 色值 | 用途 |
| --- | --- | --- |
| `--ink` | `#141311` | 正文、浅色区文字 |
| `--surface` | `#FDFDFB` | 浅色区底色（着色白，不用纯白） |
| `--night` | `#08090B` | 深色区背景（品牌近黑） |
| `--muted` | `#7C7C77` | 次级文字、层次 |
| `--accent` | `#F97316` | 安全橙强调色 |

品牌资产原始文件在 `logo/`（含 `logo/README-品牌规范.md`），页面实际使用 `public/brand/` 下的裁切版：
深色底用 `logo-on-dark.png`（反白），浅色底用 `logo-on-light.png`（金属黑），小尺寸用 `symbol-on-dark.png`。
金属版**不能**放在近黑底上（对比度不够），必须换反白版。favicon 为安全橙圆角底 + 白色 Z。

动效遵循 `prefers-reduced-motion`：用户开启「减少动态」时，动画与平滑滚动自动关闭。

## 🧩 页面结构

首页锚点：

| 区块 | 内容 | 锚点 |
| --- | --- | --- |
| Hero | 品牌主张 + 真实后台截图（任务表裁切）+ 4 个实测数字 | `#hero` |
| 产品能力 | 6 项能力索引（编号列表，非卡片） | `#capabilities` |
| 真实界面 | 3 张真实后台截图（构建任务 / 项目管理 / 用户权限），非设计稿 | `#screens` |
| 如何工作 | AI 能力说明 + COLLECT → UNDERSTAND → DECIDE → ACT 四阶段 + 适用环境 | `#how` |
| 开源 | Apache-2.0、真实项目规模、系统文档与演示栈入口 | `#opensource` |
| 联系 | 邮件入口 | `#contact` |

品牌故事已独立为 `/brand.html`，顶部导航「品牌故事」直达。

文档页 `/docs.html` 共 15 章，从架构、权限、写操作闭环，到 AI 工具面、知识库、告警、发布、
审计回放、演示栈、部署、设计系统、仓库地图与已知边界；通过页头的中/EN 按钮切换中英文。

## ✍️ 文案与联系方式

- 所有文案在 `src/copy.jsx` 的 `copy.zh` / `copy.en`（首页与品牌页共用），两种语言必须同步改。
  `features` / `stages` / `useCases` / `metrics` 是**按位置解构的数组元组**，改顺序会错位，见 `CLAUDE.md`。
- 联系方式：`iamnumachen@gmail.com`（底部 CTA 与页脚「联系方式」）。换邮箱时全局搜索该地址。
- 语言选择保存在浏览器 `localStorage`（键 `zebra-lang`），首页 / 品牌 / 文档三页共享，并随页面切换保留。

## 📁 目录

```text
zebra-web/
├── index.html              # 首页入口
├── docs.html               # 文档页入口
├── brand.html              # 品牌故事入口
├── vite.config.js          # 三入口 + 0.0.0.0 + 隧道 allowedHosts
├── serve-local.cmd         # Windows 下用 Python 托管 dist/
├── public/
│   ├── brand/              # 网页用 logo / symbol
│   ├── shots/              # 真实后台截图（首页 Hero / 真实界面）；tasks-detail.jpg 为任务表裁切
│   └── favicon*            # 安全橙底 + 白 Z
├── logo/                   # 品牌资产包（原始文件 + 规范）
└── src/
    ├── main.jsx            # 首页 UI
    ├── copy.jsx            # 双语文案（首页 / 品牌页共用）
    ├── site-header.jsx     # 全站共用导航（首页 / 品牌 / 文档三页复用）
    ├── style.css           # 首页全局样式（按区块一行一条规则）
    ├── docs.jsx            # 文档页骨架 + 中文 15 章内容
    ├── docs-en.jsx         # 文档页英文 15 章内容
    ├── doc-ui.jsx          # 文档页共用的小组件（标题/表格/代码/提示）
    ├── docs.css            # 文档页样式
    ├── brand.jsx           # 品牌故事页
    └── brand.css           # 品牌页样式
```

## 🌐 部署

`npm run build` 后的 `dist/` 是纯静态文件。页面内用锚点跳转、没有前端路由，
因此不需要 history fallback；三个 HTML 入口（`index.html` / `docs.html` / `brand.html`）都要能直接访问。

**线上跑在 Cloudflare Workers（静态资源）+ 自定义域名**，三个域名指向同一个 Worker：

| 域名 | 说明 |
|---|---|
| `zops.org.cn` | 主入口（apex） |
| `www.zops.org.cn` | 同上 |
| `web.zops.org.cn` | 旧入口，保留兼容 |

```bash
npm run build
CLOUDFLARE_API_TOKEN=… CLOUDFLARE_ACCOUNT_ID=… npx wrangler deploy
```

`wrangler.toml` 里用 `[assets]` 指向 `./dist`，三个域名用 `[[routes]] … custom_domain = true` 绑定——
证书和 DNS 记录由 Cloudflare 自己签发，不需要手写 CNAME。

> 为什么不用 Cloudflare Pages：`cf` CLI 已经不支持 legacy Pages（会提示改用 `cf deploy`），
> Workers + assets 是同一条线且自定义域名更省事。也不要再用 Tunnel 把 Vite dev server 暴露到公网。


## 🚧 已知限制

- **截图是静态文件**（`public/shots/`），产品改版后要手动重截；没有自动截图流水线。
- **文档页与各服务 README 是两份文本**，靠人同步：路由数、工具数这类数字改了要两边一起改。
- 纯静态单页，没有站内搜索索引，文档里检索只能靠浏览器 Ctrl+F。
- 官网不接任何分析脚本（没有 GA / 埋点），流量只能看 nginx 日志。
## 📄 License

[Apache-2.0](./LICENSE)，署名见 [NOTICE](./NOTICE)。

## 🔗 相关仓库

平台按仓库拆分，托管在私有 GitLab（`zebra-ops` 组），完整清单见 [`../zebra-ops`](../zebra-ops) 的仓库地图。
本仓库是官网、品牌故事页与系统文档页，不含业务逻辑。
