# ZebraOps 官网（ZebraWeb）

[English](./README.en.md) | 中文

ZebraOps（斑马智能运维平台）的对外官网：React 18.3 + Vite 6，4 个独立 HTML 多页入口、中英双语，
着色黑白灰为基底、**安全橙**作强调色。公开开源仓库：`https://github.com/ZebraOps/zebra-web`
（GitHub `ZebraOps` 组织，Apache-2.0），纯静态前端，不含后端业务逻辑。

> 黑白分明，运维有道。<br>Distinctive Clarity, Masterful Operations.

<!-- zebra-platform-map: 各仓库同一份，改一处要跟着改其余 10 个 -->
> **ZebraOps 平台仓库导航（11 个公开仓，Apache-2.0）。** 官网 <https://zops.org.cn> · 系统文档 <https://zops.org.cn/docs> · 一条命令起全套演示见 [zebraops](https://github.com/ZebraOps/zebraops)（源仓 [ZebraDemo](https://github.com/ZebraOps/zebra-demo)）

| 仓库 / 服务 | 职责 | 端口 |
| --- | --- | --- |
| [ZebraGateway](https://github.com/ZebraOps/zebra-gateway) | 唯一入口：JWT 认证、动态路由、白名单、访问日志 | 4121 |
| [ZebraRBAC](https://github.com/ZebraOps/zebra-rbac) | 用户 / 部门 / 角色 / 权限点 / 菜单树 | 4122 |
| [ZebraCICD](https://github.com/ZebraOps/zebra-cicd) | 应用、构建、发布、K8s 集群与主机 | 4123 |
| [ZebraRAG](https://github.com/ZebraOps/zebra-rag) | 知识库、切片、检索、评测 | 4124 |
| [ZebraAgent](https://github.com/ZebraOps/zebra-agent) | 智能体控制面、MCP 工具面、小马助手 | 4125 / 4126 |
| [ZebraAlert](https://github.com/ZebraOps/zebra-alert) | 告警接入、归一、降噪、值班、事件 | 4127 |
| [ZebraJob](https://github.com/ZebraOps/zebra-job) | 调度内核、多步编排、审批、重试 | 4128 |
| [ZebraAdmin](https://github.com/ZebraOps/zebra-admin) | 管理控制台（React，唯一前端） | 4120 |
| [**ZebraWeb**](https://github.com/ZebraOps/zebra-web) | 对外官网与系统文档（静态多页，双语） | — |
| [ZebraDemo](https://github.com/ZebraOps/zebra-demo) | 一键演示栈源仓（13 容器编排、种子、验收） | 8080 (demo) |
| [zebraops](https://github.com/ZebraOps/zebraops) | 项目门面、架构与运维总文档、同步演示栈 | — |

[![ci](https://github.com/ZebraOps/zebra-web/actions/workflows/ci.yml/badge.svg)](https://github.com/ZebraOps/zebra-web/actions/workflows/ci.yml)

## 📊 现状

| 页面 | 内容 |
|---|---|
| 首页 `index.html` → `src/main.jsx` | 品牌主张 + 整服务架构图 + 实测数据、能力索引、真实界面、如何工作、开源与服务、联系（约 6 屏） |
| 品牌故事 `brand.html` → `src/brand.jsx` | 十二年一线经历、命名由来、使命 / 愿景 / 价值主张、价值观与信念 |
| 系统文档 `docs.html` → `src/docs.jsx` | 15 章，支持中英文切换：架构与服务、身份与权限、写操作闭环、AI 工具面、知识库、告警、发布、审计回放、演示栈、部署、设计系统、仓库地图与已知边界 |
| 技术服务 `services.html` → `src/services.jsx` | Open Core 商业支持与专业技术服务目录（SRE 咨询、AI 运维落地、私有化部署、定制开发与年度支持） |
| 品牌规范 | `docs/BRAND-STRATEGY.md`、`docs/BRAND.md`、`docs/DESIGN-legacy.md` |

公网：`https://zops.org.cn` / `https://www.zops.org.cn`（Cloudflare Workers 静态资源托管，`web.zops.org.cn` 保留兼容，公开访问）。

`vite.config.js` 配了四个 Rollup HTML 入口，一次构建同时产出 `dist/index.html`、`dist/docs.html`、`dist/brand.html` 与 `dist/services.html`；
各页均为独立静态 HTML 入口，不是客户端 SPA 路由。

## 🚀 快速开始

需要 Node.js 18+。

```bash
npm install
npm run dev        # http://localhost:5173（绑定 0.0.0.0）
npm run build      # 产出 dist/
npm run preview    # 预览构建产物 http://localhost:4173
```

- 开发 / 预览都绑定 `0.0.0.0`；`server.allowedHosts` 放行 `*.zops.org.cn` 与 `*.trycloudflare.com`，便于本地联调访问。
- Windows 下可用 `serve-local.cmd` 以 Python 静态服务器托起 `dist/`（默认 http://127.0.0.1:5180）。
- 仓库没有测试 / lint 脚本。GitHub Actions CI（`.github/workflows/ci.yml`）执行 `npm ci && npm run build`，校验 `dist/` 关键产物完整性（HTML 入口、`404.html`、`robots.txt`、`sitemap.xml`、`_headers`），并在 `push` 到 `main` 且已配置 `CLOUDFLARE_API_TOKEN` 时自动通过 `wrangler@4 deploy` 部署至 Cloudflare Workers。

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

品牌资产原始文件在 `logo/`（含 `logo/README-品牌规范.md`），页面实际使用 `public/brand/` 下的裁切衍生版：
深色顶栏（`src/site-header.jsx` + `src/style.css`）组合渲染安全橙遮罩 `mark-on-dark.png` + `wordmark-on-dark.png`（另提供完整反白横版 `logo-on-dark.png`），浅色页脚使用 `logo-on-light.png`（金属黑），小尺寸徽标使用 `symbol-on-dark.png`。
金属版**不能**放在近黑底上（对比度不够），必须换反白版。favicon 为安全橙圆角底 + 白色 Z。

动效遵循 `prefers-reduced-motion`：用户开启「减少动态」时，动画与平滑滚动自动关闭。

## 🧩 页面结构

首页锚点：

| 区块 | 内容 | 锚点 |
| --- | --- | --- |
| Hero | 品牌主张 + 整服务架构图 + 4 个实测数字 | `#hero` |
| 产品能力 | 6 项能力索引（编号列表，非卡片） | `#capabilities` |
| 真实界面 | 4 张真实控制台截图（`dashboard` 平台状态 / `alerts` 告警中心 / `publish` 发布任务 / `knowledge` 知识检索，JPG + WebP 成对，支持点击放大灯箱），非设计稿 | `#screens` |
| 如何工作 | AI 能力说明 + COLLECT → UNDERSTAND → DECIDE → ACT 四阶段 + 适用环境 | `#how` |
| 开源 | Apache-2.0、真实项目规模、系统文档、演示栈与技术服务入口 | `#opensource` |
| 联系 | 邮件入口 | `#contact` |

品牌故事独立为 `/brand.html`，技术服务目录独立为 `/services.html`，顶部导航均可直达。

文档页 `/docs.html` 共 15 章，从架构、权限、写操作闭环，到 AI 工具面、知识库、告警、发布、
审计回放、演示栈、部署、设计系统、仓库地图与已知边界；通过页头的中/EN 按钮切换中英文。

## ✍️ 文案与联系方式

- 文案维护在 `src/copy.jsx`（首页与品牌页共用）、`src/services.jsx`、`src/docs*.jsx`，以及 `src/site-footer.jsx` / `src/arch.jsx` 的内联双语标签中，中英两种语言必须同步修改。
  `features` / `stages` / `useCases` / `metrics` 是**按位置解构的数组元组**，改顺序会错位，见 `CLAUDE.md`。
- 联系方式：`iamnumachen@gmail.com`（底部 CTA 与页脚「联系方式」）。换邮箱时全局搜索该地址。
- 语言选择保存在浏览器 `localStorage`（键 `zebra-lang`），全站四个独立 HTML 页面共享，并随页面切换保留。

## 📁 目录

```text
zebra-web/
├── index.html              # 首页入口
├── docs.html               # 系统文档页入口
├── brand.html              # 品牌故事页入口
├── services.html           # 技术服务页入口
├── vite.config.js          # 四入口 Rollup 构建配置
├── wrangler.toml           # Cloudflare Workers 静态资源部署配置
├── serve-local.cmd         # Windows 下用 Python 托管 dist/
├── public/
│   ├── brand/              # 网页用 logo / mark / wordmark / symbol
│   ├── shots/              # 4 组真实后台截图（dashboard / alerts / publish / knowledge，JPG + WebP）
│   ├── 404.html            # 静态 404 回退页
│   ├── robots.txt          # 搜索引擎抓取规则
│   ├── sitemap.xml         # 站点地图
│   ├── _headers            # 边缘响应安全与缓存头配置
│   ├── apple-touch-icon.png# iOS / Safari 主屏图标
│   └── favicon*            # 安全橙底 + 白 Z（svg / ico / 32 / 256）
├── docs/                   # 品牌策略与设计演进文档（BRAND-STRATEGY / BRAND / DESIGN-legacy）
├── logo/                   # 品牌资产包（原始文件 + 规范）
└── src/
    ├── main.jsx            # 首页 UI
    ├── arch.jsx            # 首屏整服务架构图（SVG，含内联双语标签）
    ├── copy.jsx            # 双语文案（首页 / 品牌页共用）
    ├── lang.js             # 全站语言状态与 localStorage（zebra-lang）持久化
    ├── site-header.jsx     # 全站共用导航（四页复用）
    ├── site-footer.jsx     # 全站共用页脚（含内联双语链接与联系方式）
    ├── style.css           # 首页全局样式
    ├── docs.jsx            # 文档页骨架 + 中文 15 章内容
    ├── docs-en.jsx         # 文档页英文 15 章内容
    ├── doc-ui.jsx          # 文档页共用的小组件（标题/表格/代码/提示）
    ├── docs.css            # 文档页样式
    ├── brand.jsx           # 品牌故事页
    ├── brand.css           # 品牌页样式
    ├── services.jsx        # 技术服务与商业支持页
    └── services.css        # 技术服务页样式
```

## 🌐 部署

`npm run build` 后的 `dist/` 是纯静态文件。页面内用锚点跳转、没有前端路由，
因此不需要 history fallback；四个 HTML 入口（`index.html` / `docs.html` / `brand.html` / `services.html`）都要能直接访问。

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

GitHub Actions（`.github/workflows/ci.yml`）在每次 `push` / `pull_request` 时执行构建与 `dist/` 产物完整性校验；当 `main` 分支收到 `push` 且仓库配置了 `CLOUDFLARE_API_TOKEN` secret 时，自动执行 `npx --yes wrangler@4 deploy` 发布上线（未配置 secret 时部署步骤自动跳过，不会标红）。

`wrangler.toml` 里用 `[assets]` 指向 `./dist`，三个域名用 `[[routes]] … custom_domain = true` 绑定——
证书和 DNS 记录由 Cloudflare 自己签发，不需要手写 CNAME。

> 为什么不用 Cloudflare Pages：`cf` CLI 已经不支持 legacy Pages（会提示改用 `cf deploy`），
> Workers + assets 是同一条线且自定义域名更省事。也不要再用 Tunnel 把 Vite dev server 暴露到公网。

## 🚧 已知限制

- **截图是静态文件**（`public/shots/`），产品改版后要手动重截；没有自动截图流水线。
- **文档页与各服务 README 是两份文本**，靠人同步：路由数、工具数这类数字改了要两边一起改（当前基线 `2026-12`）。
- 纯静态多页站，没有站内全文搜索索引，文档里检索依靠左侧章节目录与浏览器 `Ctrl+F`。
- 官网不接任何第三方分析脚本（没有 GA / 埋点），流量只看 Cloudflare Workers 边缘指标。

## 📄 License

[Apache-2.0](./LICENSE)，署名见 [NOTICE](./NOTICE)。

## 🔗 相关仓库

平台共 11 个公开仓库，以 Apache-2.0 协议托管在 GitHub [`ZebraOps`](https://github.com/ZebraOps) 组织，完整清单见 [`zebraops`](https://github.com/ZebraOps/zebraops) 的仓库地图。
本仓库是对外官网、品牌故事页、系统文档页与技术服务目录，不含后端业务逻辑。
