# ZebraOps 官网（ZebraWeb）

[English](./README.en.md) | 中文

ZebraOps（斑马智能运维平台）的对外官网：React 18 + Vite 6，单页、双语、黑白灰四色。
独立仓库：`gitlab.com/zebra-ops/zebraweb`，不属于 `ZebraAgent` / `ZebraDemo`。

> 黑白分明，运维有道。<br>Distinctive Clarity, Masterful Operations.

## 📊 现状

| 页面 | 内容 |
|---|---|
| 首页 `main.jsx` | 定位（AI-Native Intelligent Operations Platform）、能力卡、品牌区、真实界面截图 |
| 系统文档 `docs.html` + `src/docs.jsx` | 架构、服务清单、口径数字（129 写操作 / 122 验证规则 / 7 不可验证）、接入方式 |
| 品牌规范 | `docs/BRAND-STRATEGY.md`、`docs/BRAND.md`、`docs/DESIGN-v3.md` |

公网：`web.zops.org.cn`（Cloudflare Tunnel → 5173，前置 Cloudflare Access）。
全站黑白灰：黑 `#0A0A0A` / 白 `#FFFFFF` / 灰 `#777777` / 深灰 `#202020`。



## 🚀 快速开始

需要 Node.js 18+。

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # 产出 dist/
npm run preview    # 预览构建产物 http://localhost:4173
```

## 🎨 品牌与视觉

| 颜色 | 色值 | 用途 |
| --- | --- | --- |
| 黑 | `#0A0A0A` | 主视觉、品牌力量、科技感 |
| 白 | `#FFFFFF` | 内容空间、清晰、极简 |
| 灰 | `#777777` | 层次、辅助信息、界面细节 |
| 深灰 | `#202020` | 产品展示、数据面板、卡片 |

品牌资产原始文件在 `logo/`（含 `logo/README-品牌规范.md`），页面实际使用 `public/brand/` 下的裁切版：
深色底用 `logo-on-dark.png`（反白），浅色底用 `logo-on-light.png`（金属黑），小尺寸用 `symbol-on-dark.png`。
金属版**不能**放在近黑底上（对比度不够），必须换反白版。

## 🧩 页面结构

| 区块 | 内容 | 锚点 |
| --- | --- | --- |
| Hero | 品牌主张 + 同心圆能力图 + 4 个定位指标 | `#hero` |
| 产品能力 | 6 项能力卡片（可观测 / 告警 / 根因 / 助手 / 自动化 / 拓扑） | `#capabilities` |
| 真实界面 | 3 张**真实后台截图**（发布任务、项目、用户权限） | `#screens` |
| AI 能力 | 深色区 + AI 控制台示意 | `#about` |
| 技术架构 | COLLECT → UNDERSTAND → DECIDE → ACT | `#architecture` |
| 解决方案 | 4 类环境 | `#solutions` |
| 联系 | 邮件入口 | `#contact` |

另有一页独立文档：`/docs.html`（源码 `src/docs.jsx` + `src/docs.css`），13 章讲清架构、权限模型、
写操作闭环、AI 工具面、知识库、发布流水线、演示栈、部署与已知边界。它走 Vite 多入口构建，
不是 SPA 路由 —— 直接 `npm run build` 会同时产出 `dist/index.html` 与 `dist/docs.html`。

## 📸 截图说明（重要）

`public/shots/*.jpg` 是**真实运行中的 ZebraOps 后台截图**，不是设计稿：

| 文件 | 来源页面 | 用途 |
| --- | --- | --- |
| `tasks.jpg` | 发布中心 · 构建任务 | 发布留痕、审批与重试 |
| `projects.jpg` | 发布中心 · 项目管理 | 项目/仓库/语言登记 |
| `users.jpg` | 企业组织 · 用户管理 | 用户、部门、角色与权限 |

数据取自演示环境（`go-demo` / `java-demo` 等示例项目、`example.com` 邮箱），不含内网地址、Token 或真实业务信息。
替换截图保持 2400px 宽、约 16:10 比例，直接覆盖同名文件即可。

> 有意**没有**使用「网关日志」页截图：那张图错误率 31.53% 且含内部接口路径，对外容易被误读。

## ✍️ 文案与联系方式

- 所有文案在 `src/main.jsx` 顶部的 `copy.zh` / `copy.en`，两种语言必须同步改。
  `features` / `stages` / `useCases` / `metrics` 是**按位置解构的数组元组**，改顺序会错位，见 `CLAUDE.md`。
- 联系方式：`iamnumachen@gmail.com`（底部 CTA 与页脚「联系方式」）。换邮箱时全局搜索该地址。

## 📁 目录

```text
ZebraWeb/
├── index.html
├── vite.config.js          # 接上 @vitejs/plugin-react（Fast Refresh）
├── public/
│   ├── brand/              # 网页用 logo / symbol
│   ├── shots/              # 真实后台截图
│   └── favicon*
├── logo/                   # 品牌资产包（原始文件 + 规范）
└── src/
    ├── main.jsx            # 全部 UI + 双语文案
    └── style.css           # 全局样式（按区块一行一条规则）
```

## 🌐 部署

`npm run build` 后的 `dist/` 是纯静态文件，任意静态服务器 / Nginx / CDN 均可。
只有一个入口，页面内用锚点跳转，没有前端路由，因此不需要 history fallback 规则。

## 📄 License

[Apache-2.0](./LICENSE)，署名见 [NOTICE](./NOTICE)。

## 🔗 相关仓库

平台按仓库拆分，托管在私有 GitLab（`zebra-ops` 组），完整清单见 [`../zebra-ops`](../zebra-ops) 的仓库地图。本仓库是官网，不含业务逻辑。
