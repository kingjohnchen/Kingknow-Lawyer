# Kingknow 品牌资产规范

> 当前版本：v1.1
> 最后更新：2026-12-02
> 状态：以用户提供的 Kingknow 企业 logo 作为正式品牌标志，旧探索稿已清理。

---

## 一、品牌结论

Kingknow 当前正式标志采用深色圆角底、浅色 `king know` 字标与电路线条组合图形。

旧的双立柱/teal 连接件方案、方向盘、流程节点等探索稿不再使用；正式资产已按新 logo 重画为矢量 SVG 与 PNG。

## 二、设计解释

### 1. 核心图形

- 深色圆角底：表达专业、稳重、可信赖，同时保持现代应用图标感。
- 浅色 `king know` 字标：品牌识别主体，保留用户提供的字形与间距。
- 电路线条：表达法律科技属性，以及案件、客户、材料、程序、期限与财务之间的连接。
- 袋形轮廓：表达案件载体的承载能力。

### 2. 设计原则

- 优先保持几何稳定，不追求复杂隐喻。
- 不为了“法律感”牺牲产品感。
- 小尺寸优先：在浏览器 favicon、侧栏、README 徽标中都应保持清楚。

## 三、色彩

| 名称 | 色值 | 用途 |
|---|---:|---|
| Kingknow Black | `#101010` | 标志深色底、深色文字与图标主体 |
| Kingknow Silver | `#d2d2d2` | 标志浅色字标与电路线条 |
| White | `#ffffff` | 浅色背景与反白场景 |
| Canvas | `#edf0f4` | 浅色展示背景 |
| Border | `#d8e1ea` | 浅色描边与分隔 |

> 界面交互色仍由墨案 token 控制，与品牌标志用色分开维护。

## 四、资产目录约定

正式品牌资产统一放在 `public/brand/`。

命名规则：

> 品牌名已更新为 Kingknow；正式资产文件名统一为 `kingknow-*` 前缀。PNG 与 SVG 字标、方形标志、单色标志、去背符号及 favicon 均已按用户提供的 Kingknow 企业 logo 重做。

- `kingknow-mark.*`：方形应用标志，优先用于 favicon、App 图标、社交头像。
- `kingknow-wordmark.*`：横向组合标志，适合 README、官网、登录页。
- `kingknow-wordmark-inverse.*`：深色背景上的横向反白组合标志。
- `kingknow-mark-mono.*`：单色方形标志，仅用于无法使用彩色的场景。
- `kingknow-symbol.*`：去背景的内部抽象符号，用于极少数需要轻量装饰的场景。
- `kingknow-brand-sheet.*`：品牌预览图，用于对外展示和快速确认。

清理规则：

- `public/brand/` 只放正式资产和导出的常用尺寸。
- 草案、探索稿、一次性预览图不要放入 `public/brand/`。
- 替换正式标志时，应先更新本文件，再替换 `public/brand/` 内资产。
- `public/favicon.svg` 继续作为运行时图标入口；若未来要替换，也应与 `public/brand/kingknow-mark.svg` 保持一致。

## 五、使用规则

### 推荐使用

- 应用图标、favicon：使用 `kingknow-mark.svg` 或对应 PNG。
- README / 官网头部：使用 `kingknow-wordmark.svg`。
- 深色背景：使用 `kingknow-wordmark-inverse.svg`。
- 打印或单色环境：使用 `kingknow-mark-mono.svg`。

### 避免使用

- 不要拉伸、压扁标志。
- 不要改变 Kingknow 标志的轮廓、电路线条与字标比例。
- 不要在复杂图片背景上直接使用彩色标志。
- 不要给标志额外加阴影、描边、渐变或装饰光效。
- 不要把探索稿与正式标志混用。

## 六、最小留白

方形标志四周至少保留一个内部白色立柱宽度的留白。横向字标四周至少保留字高的四分之一作为安全区。

## 七、当前正式资产

| 文件 | 说明 |
|---|---|
| `public/brand/kingknow-mark.svg` | 正式方形标志，SVG 源文件 |
| `public/brand/kingknow-mark-1024.png` | 1024px 方形 PNG |
| `public/brand/kingknow-mark-2048.png` | 2048px 方形 PNG |
| `public/brand/kingknow-wordmark.svg` | 浅色背景横向组合标志 |
| `public/brand/kingknow-wordmark.png` | 横向组合标志 PNG |
| `public/brand/kingknow-wordmark-inverse.svg` | 深色背景横向反白组合标志 |
| `public/brand/kingknow-wordmark-inverse.png` | 深色背景横向反白 PNG |
| `public/brand/kingknow-mark-mono.svg` | 单色方形标志 |
| `public/brand/kingknow-symbol.svg` | 去背景内部符号 |
| `public/brand/kingknow-brand-sheet.svg` | 品牌预览图 |
| `public/brand/kingknow-brand-sheet.png` | 品牌预览图 PNG |

