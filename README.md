# ZebraOps 官网（ZebraWeb）

[English](./README.en.md) | 中文

ZebraOps（斑马智能运维平台）的对外官网：React 18.3 + Vite 6，单页、双语，
着色黑白灰为基底、**安全橙**作强调色。独立仓库：`gitlab.com/zebra-ops/zebra-web`
（私有 GitLab `zebra-ops` 组），只有静态前端，不含业务逻辑。

> 黑白分明，运维有道。<br>Distinctive Clarity, Masterful Operations.

## 📊 现状

| 页面 | 内容 |
|---|---|
| 首页 `index.html` → `src/main.jsx` | 品牌主张、能力卡、AI 运维控制台示意、技术架构、适用场景、品牌故事、开源、专业服务、联系 |
| 系统文档 `docs.html` → `src/docs.jsx` | 15 章：架构与服务、身份与权限、写操作闭环、AI 工具面、知识库、告警、发布、审计回放、演示栈、部署、设计系统、仓库地图与已知边界 |
| 品牌规范 | `docs/BRAND-STRATEGY.md`、`docs/BRAND.md`、`docs/DESIGN-legacy.md` |

公网：`web.zops.org.cn`（Cloudflare Tunnel → 5173，前置 Cloudflare Access）。

`vite.config.js` 配了两个 Rollup 入口，一次构建同时产出 `dist/index.html` 与 `dist/docs.html`；
文档页是独立 HTML 入口，不是 SPA 路由。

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
| Hero | 品牌主张 + 同心圆能力图 + 4 个定位指标 | `#hero` |
| 产品能力 | 6 项能力卡片（统一入口与审计 / 发布治理 / AI 根因 / 智能助手 / 自动化 / 资产拓扑） | `#capabilities` |
| AI 能力 | 深色区 + AI 运维控制台示意（标注「示意界面 · 非实时数据」） | `#about` |
| 技术架构 | COLLECT → UNDERSTAND → DECIDE → ACT | `#architecture` |
| 适用场景 | 4 类环境 | `#solutions` |
| 品牌故事 | 十二年一线、命名由来、使命 / 愿景 / 价值观 | `#brand` |
| 开源 | 开放核心能力与 Apache-2.0 许可 | `#opensource` |
| 专业服务 | 咨询 / 定制 / 私有化部署 / 持续支持 | `#services` |
| 联系 | 邮件与预约交流入口 | `#contact` |

文档页 `/docs.html` 共 15 章，从架构、权限、写操作闭环，到 AI 工具面、知识库、告警、发布、
审计回放、演示栈、部署、设计系统、仓库地图与已知边界。

## ✍️ 文案与联系方式

- 所有文案在 `src/main.jsx` 顶部的 `copy.zh` / `copy.en`，两种语言必须同步改。
  `features` / `stages` / `useCases` / `metrics` 是**按位置解构的数组元组**，改顺序会错位，见 `CLAUDE.md`。
- 联系方式：`iamnumachen@gmail.com`（底部 CTA 与页脚「联系方式」）。换邮箱时全局搜索该地址。

## 📁 目录

```text
zebra-web/
├── index.html              # 首页入口
├── docs.html               # 文档页入口（多入口构建）
├── vite.config.js          # 双入口 + 0.0.0.0 + 隧道 allowedHosts
├── serve-local.cmd         # Windows 下用 Python 托管 dist/
├── public/
│   ├── brand/              # 网页用 logo / symbol
│   ├── shots/              # 备用后台截图（当前页面未引用）
│   └── favicon*            # 安全橙底 + 白 Z
├── logo/                   # 品牌资产包（原始文件 + 规范）
└── src/
    ├── main.jsx            # 首页全部 UI + 双语文案
    ├── style.css           # 首页全局样式（按区块一行一条规则）
    ├── docs.jsx            # 文档页 15 章内容
    └── docs.css            # 文档页样式
```

## 🌐 部署

`npm run build` 后的 `dist/` 是纯静态文件，任意静态服务器 / Nginx / CDN 均可。
页面内用锚点跳转、没有前端路由，因此不需要 history fallback；两个 HTML 入口都要能直接访问。
公网实例 `web.zops.org.cn` 走 Cloudflare Tunnel 到 5173，前置 Cloudflare Access。

## 📄 License

[Apache-2.0](./LICENSE)，署名见 [NOTICE](./NOTICE)。

## 🔗 相关仓库

平台按仓库拆分，托管在私有 GitLab（`zebra-ops` 组），完整清单见 [`../zebra-ops`](../zebra-ops) 的仓库地图。
本仓库是官网与系统文档页，不含业务逻辑。
