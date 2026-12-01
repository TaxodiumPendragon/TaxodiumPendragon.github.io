---
name: Quiet Academic Digital Garden
description: 暖纸色、蓝灰色与铜色构成的中文个人知识与研究空间。
colors:
  light-paper: "#f7f5ef"
  light-surface: "#fffdf8"
  light-ink: "#2c3b45"
  light-text: "#485760"
  light-muted: "#68716f"
  light-line: "#ddd9ce"
  light-blue: "#385b70"
  light-copper: "#925b3d"
  light-wash: "#eeeee6"
  dark-paper: "#18222b"
  dark-surface: "#1f2c35"
  dark-ink: "#eae5db"
  dark-text: "#c5cbd0"
  dark-muted: "#a6b0b8"
  dark-line: "#3b4850"
  dark-blue: "#b0c6d3"
  dark-copper: "#dcac8b"
  dark-wash: "#263640"
typography:
  display:
    fontFamily: "'Iowan Old Style', 'Palatino Linotype', 'Noto Serif SC', 'Songti SC', 'STSong', SimSun, Georgia, serif"
    fontSize: "clamp(2.7rem, 5.5vw, 4.8rem)"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "'Iowan Old Style', 'Palatino Linotype', 'Noto Serif SC', 'Songti SC', 'STSong', SimSun, Georgia, serif"
    fontSize: "1.7rem"
    letterSpacing: "-0.025em"
  body:
    fontFamily: "'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif"
    lineHeight: 1.9
  label:
    fontFamily: "'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif"
    fontSize: "0.82rem"
rounded:
  card: "12px"
  control: "0.3rem"
  inset: "0.4rem"
spacing:
  section: "clamp(3.5rem, 7vw, 6rem)"
  course-card: "1.4rem"
  project-card: "2rem"
components:
  button-outline:
    rounded: "{rounded.control}"
    padding: "0.65rem 1.25rem"
  course-card:
    rounded: "{rounded.card}"
    padding: "{spacing.course-card}"
  project-card:
    rounded: "{rounded.card}"
    padding: "{spacing.project-card}"
---

# Design System: Quiet Academic Digital Garden

## Overview

**Creative North Star: "Quiet Academic Digital Garden"**

采用用户建议书选定的暖纸色、蓝灰色与铜色，以纸张般的留白、衬线标题和克制的辅助信息形成层次。首页与主题入口是个人知识空间，文章页围绕长文阅读组织。

沿用透明作者头像与现有身份表达。系统依托 Astro / Starlight 的主题、搜索、公式与目录能力，视觉层不替代这些阅读工具。

**Key Characteristics:**
- 暖纸底色与蓝灰正文。
- 衬线标题、无衬线正文与轻量元信息。
- 细边框和色面组织内容，铜色提示重点。
- 门户宽松、文章聚焦，浅色与深色共享语义。

## Colors

前置元数据记录当前实际值；运行时以 `src/styles/tokens.css` 为源，修改实现后同步此文档。基础 `:root` 定义深色，`data-theme='light'` 覆盖浅色；不要把基础选择器误读为浅色默认值。

### Primary
- **静蓝灰**（blue）：链接、按钮轮廓、研究方向与正文交互。

### Secondary
- **温铜**（copper）：标题重点、导航下划线、出处辅助信息和键盘焦点。

### Neutral
- **纸面 / 表面**（paper / surface）：页面背景与课程、项目等容器。
- **墨色 / 正文 / 弱化文字**（ink / text / muted）：标题、阅读正文与次要信息。
- **纸纹分隔 / 浅洗色**（line / wash）：细边框、引用、表格标题及提示色面。

**The Semantic Theme Rule.** 组件使用 `--garden-*` 语义变量，并通过现有 `--sl-*` 映射融入 Starlight；不要在组件中固定浅色值。

## Typography

**Display Font:** 前置元数据中的 Iowan / Palatino / 中文衬线回退栈。
**Body Font:** 前置元数据中的 Segoe UI / 苹方 / 微软雅黑栈；字体可用性由本机环境决定。

- **Display:** 首页标语采用 display 角色；小屏（不宽于 38rem）固定为 2.65rem。
- **Headline:** 正文二级标题采用 headline 角色；门户标题使用 `clamp(2rem, 4vw, 3.15rem)`、字重 500、行高 1.5；分区标题使用 `clamp(1.6rem, 2.4vw, 2rem)`。
- **Title:** 正文三级标题和笔记卡标题为 1.25rem；笔记卡标题行高 1.65，并允许长标题换行。
- **Body:** 正文使用 body 行高，基础字号继续由 Starlight 管理；说明文字依场景使用 0.85–1.05rem。
- **Label:** 笔记元信息使用 label 角色；日期、标签与列表辅助文字为 0.7–0.82rem。日期采用等宽数字。

## Layout

正文最大宽度（48rem），门户最大宽度（70rem），页头最大宽度（90rem）。文章侧栏宽度变量为 14.5rem，有右侧章节目录且视口至少 72rem 时为 14rem。章节间距采用 section token。

宽屏门户：四列内容路径、三列精选与课程、两列研究列表及项目。当前探索采用 1:1.2 双列色面。文章笔记目录默认收起，独立于右侧章节目录；在至少 50rem 时，展开后侧栏覆盖内容，不预留常驻栏位。

- 不宽于 68rem：页头导航间距与品牌字号收紧。
- 不宽于 55rem：全站导航改为菜单；课程、精选和内容路径变两列，最后一张精选横跨两列。
- 不宽于 49.99rem：页头高度由 5rem 减为 4.25rem；品牌文字精简，桌面笔记目录按钮隐藏，使用 Starlight 手机目录入口。
- 不宽于 38rem：课程、精选、研究列表、项目与当前探索为单列；近期更新日期移至标题上方。内容路径及研究方向地图仍为两列；作者详情改为纵向排列。

公式显示区允许横向滚动，标签与元信息允许换行。课程评分组件另有 40rem 小屏规则，归 `custom.css` 管理。

## Elevation & Depth

卡片以表面色和细边框形成层次，静止及悬停均不增加投影。手机全站菜单是当前唯一自定义浮层投影（`0 12px 24px #00000014`）。搜索弹窗等内置组件继续由 Starlight 管理。

## Shapes

课程、项目和链接卡使用 card 圆角；按钮和正文图片使用 control 圆角；目录按钮、摘要提示使用 inset 圆角。卡片与分隔线通常为 1px。透明头像保持无边框、无圆角，首页显示为 100px 方形容器，作者详情为 140px。

## Components

- **Buttons:** 门户按钮使用蓝灰描边与透明底，悬停填充蓝灰、文字切换为纸面色；不加入抬升效果。
- **Navigation:** 全站导航默认弱化，当前与悬停状态使用墨色和铜色底线。手机菜单使用表面色、细边框和 card 圆角。
- **Cards / Containers:** 课程与项目为表面色容器；笔记卡和研究方向使用线性分隔。课程采用 course-card 间距，项目采用 project-card 间距，小屏项目内边距为 1.5rem。
- **Tags:** 文本链接配浅分隔底线，允许自然换行；不做实心胶囊。
- **Reading:** 正文链接悬停转铜色；引用以 wash 色面与铜色左边框提示，相关笔记区以细顶线区分。保留 Pagefind 搜索及 Starlight 主题切换和章节追踪。
- **Focus & motion:** 自定义全局键盘焦点为 2px 铜色轮廓、外偏移 5px；只有导航和门户按钮在允许动态效果时使用 0.18s ease 颜色过渡。

样式所有权：`tokens.css` 管理语义变量及 Starlight 映射；`garden.css` 管理共享导航、门户与阅读外观；`custom.css` 仅管理课程评分组件。内置搜索、基础排版与其余阅读控件由 Starlight 管理。

## Do's and Don'ts

### Do:
- **Do** 复用语义变量与现有主题映射，让新增组件同时适配浅色和深色。
- **Do** 以阅读宽度、留白和细分隔线组织长文与门户层级。
- **Do** 保留透明头像、可见键盘焦点及减少动态效果偏好。

### Don't:
- **Don't** 为新增组件叠加一套近似颜色、字体或间距系统。
- **Don't** 把手机菜单的浮层投影扩散到所有卡片。
- **Don't** 将此文档当作生产部署或全站视觉验收证明；它记录当前实现的设计规则。
