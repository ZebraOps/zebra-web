# ZebraOps 品牌资产包 v1.1

本版本以用户选定的第一版 Logo 原始透明 PNG 为唯一母版制作，保留原始 Z 缎带结构、金属明暗质感和 ZebraOps 字标，不再用第二版扁平 Z 替代。

## 文件
- `source/logo-original-transparent.png`：原始母版备份（透明背景）。
- `png/logo-primary-transparent.png`：标准透明 PNG。
- `png/logo-preview-dark.png` / `logo-preview-light.png`：深浅背景预览。
- `png/logo-reversed-white.png`：反白单色版本（保留原图透明轮廓）。
- `png/symbol-original-metallic.png`：从原图裁切的 Z 标志。
- `png/app-icon-*.png`：应用图标。
- `png/favicon-*`、`png/favicon.ico`：浏览器图标。
- `svg/`：对应 SVG 文件。
- `guidelines/`：品牌规范视觉速览图（PNG / SVG）。

## 关于 SVG 的重要说明
这些 SVG 是将原始 PNG 无损嵌入 SVG 容器，能作为 SVG 文件在网页和设计软件中使用，但内部仍是栅格图像，不是路径级真正矢量。原图为金属渐变效果，自动描摹会破坏质感；若要获得可无限放大的真正矢量文件，需要在 Illustrator / Inkscape 中人工描摹并重建渐变。此处不把栅格包装冒称为路径矢量。

## 品牌色
- Obsidian 主黑：`#08090B`
- Ink 深墨：`#111214`
- Steel 金属灰：`#9B9EA3`
- Silver 银白：`#D9DADD`
- Mist 浅背景：`#F5F5F5`
- White 反白：`#FFFFFF`

> **官网 UI 与网页衍生资产说明**：本目录保存原始金属母版资产包；官网界面强调色、顶栏遮罩标与网页端 favicon 衍生资产统一采用**安全橙（Safety Orange）`#F97316`（CSS 变量 `--accent`）**，具体网页裁切衍生文件与线上用色规范见 [`../docs/BRAND.md`](../docs/BRAND.md) 与 [`../public/brand/`](../public/brand/)。

## 安全留白
以完整横版 Logo 的总高度 H 为基准，四周至少保留 `0.25H` 的空白。不要拉伸、旋转、改变 Z 与字标比例，不要添加描边或投影。

## 背景使用
原始金属黑灰字标仅用于浅色背景；深色/近黑背景请使用反白单色版本（`logo-reversed-white`）或先确认对比度。不要直接将深色金属字标放在深色或纯黑背景上，否则字标对比度不足。
