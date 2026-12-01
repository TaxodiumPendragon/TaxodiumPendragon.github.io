# TaxodiumPendragon 的学习笔记

基于 **Astro + Starlight** 的个人知识与研究空间。首页呈现个人介绍、精选与更新；知识、研究、项目、杂谈各有入口，生活页保持独立设计。

线上地址：https://taxodiumpendragon.github.io/

## 最常用的更新流程

所有可编辑的 Markdown/MDX 都放在仓库根目录的 **`notes/`**，它和本 README 同级。日常不需要修改 `src/content/docs/`；那个目录由同步脚本临时生成，并已加入 `.gitignore`。

第一次使用先安装依赖（Node.js 22.12+，推荐 Node.js 24）：

```powershell
npm ci
```

之后每次更新：

1. 在 `notes/` 中新增或修改 `.md` / `.mdx`。
2. 运行 `npm run sync`，把内容同步到网站构建目录。
3. 运行 `npm run dev`，打开终端显示的本地地址预览。
4. 确认后提交并推送 `main`，GitHub Actions 会自动发布。

也可以直接运行：

```powershell
npm run build
```

`build`、`dev` 和 `check` 都会先自动执行同步，因此通常不必单独运行 `npm run sync`。生产检查命令为：

```powershell
npm run check
npm run build
npm test
```

## 内容目录

```text
notes/
├─ index.mdx                         # 首页与作者简介
├─ about.mdx                         # 旧 /about/ 地址兼容页（不显示在导航）
├─ courses/
│  ├─ index.mdx                     # 课程总览
│  ├─ compilers/                    # 编译原理
│  ├─ software-engineering/         # 软件工程
│  ├─ data-structures-and-algorithms/ # 数据结构与算法
│  ├─ computer-networks/            # 计算机网络
│  ├─ discrete-mathematics/         # 离散数学
│  ├─ computer-organization/        # 计算机组成原理
│  ├─ introduction-to-computer-systems/ # 计算机系统导论
│  ├─ information-security/          # 信息安全
│  ├─ music-and-mathematics/         # 音乐与数学
│  ├─ british-american-drama/        # 英美戏剧
│  ├─ natural-language-processing/   # 自然语言处理
│  └─ parallel-distributed-computing/ # 并行与分布式计算
├─ papers/                           # 论文阅读
├─ essays/                           # 杂谈
└─ projects/                         # 项目
```

课程内部继续按用途分目录。例如数据结构与算法分为 `review`、`homework`、`written-answers` 和 `oj`；计算机系统导论分为 `chapters`、`tutorials` 和 `homework`。网站侧边栏使用相同分类，并默认折叠。

图片等静态资源放在 `public/assets/courses/课程名/`。Markdown 中使用从网站根目录开始的路径，例如：

```markdown
![TCP 可靠性](/assets/courses/computer-networks/img03/TCP可靠性.png)
```

## 新建笔记

课程笔记可以复制同一课程中的现有文件，至少保留以下 frontmatter：

```yaml
---
title: 页面标题
description: 列表中显示的简短摘要
course: computer-networks
category: chapters
order: 6
sidebar:
  order: 6
---
```

`course` 与 `category` 决定课程和分组，`order` 决定课程总览中的顺序，`sidebar.order` 决定左侧目录顺序。`draft: true` 的文件不会发布或进入搜索。

原有脚手架仍可创建基础文件：

```powershell
python scripts/new_note.py course --course computer-networks --category chapters --slug routing --title "路由算法" --order 6
python scripts/new_note.py paper --slug paper-name --title "Paper Title" --venue ISCA --year 2026 --tag architecture
```

脚手架会把新文件直接写入 `notes/` 的对应课程目录。公式使用 `$...$` 或 `$$...$$`，构建时通过 KaTeX 渲染。

## 新课程如何加入网站

1. 在 `notes/courses/<course-slug>/` 建立课程首页 `index.mdx` 和分类子目录。
2. 给笔记设置一致的 `course` 与 `category`。
3. 在 `astro.config.mjs` 的 `sidebar` 中登记课程及分类。
4. 在 `src/data/garden.ts` 的 `courses` 中登记简介、主题分组和知识结构，知识总览会自动显示课程及笔记数；无需重复维护首页卡片。
5. 运行 `npm run build` 和 `npm test`。

课程内容曾从 `D:\Code\blog\draft` 导入：计算机网络、离散数学、计算机组成原理、信息安全、音乐与数学、英美戏剧、计算机系统导论、数据结构与算法、自然语言处理，以及并行与分布式计算。空白提纲以 `draft: true` 保存，不参与构建。`信概统` 目录只有 PDF，目前仍保留为本地资料，没有生成博客文章。

## 站点结构与部署

2026 秋课程位于 `notes/courses/operating-systems-honors/`、`set-and-graph-theory/` 和 `computer-architecture-lab/`。每门课程以 `00-review-outline` 作为第一篇内容：基本信息与成绩构成在前，按课件顺序的简短提纲在后。成绩比例应标明课件文件名和页码；总评与分项内部权重分开写，换算结果标明为计算所得。缺少资料时标为待确认。日后新增章节可放在同一课程目录，并在 `astro.config.mjs` 的课程分组中接到提纲之后。

`src/components/GradeBreakdown.astro` 用可读的比例条和文字列表显示成绩构成，数据在课程 MDX 中编辑；课件和个人实验提交文件不随笔记上传。阅读页默认收起笔记总目录，点击顶栏“笔记目录”即可打开；长文章右侧保留章节追踪。

- `notes/`：唯一需要日常编辑的 Markdown/MDX 内容源。
- `scripts/sync-content.mjs`：校验 frontmatter 并同步到 Astro 内容目录。
- `src/components/`：课程列表、笔记标题元信息等界面组件。
- `src/styles/tokens.css`：全站颜色、字体与尺度；`garden.css`：门户、导航与阅读排版；`custom.css`：课程成绩组件。
- `astro.config.mjs`：站点信息、右侧文章目录与折叠侧边栏。
- `public/`：头像、图标和笔记图片。
- `public/interests/index.html`：与主站视觉不同的独立兴趣页面，主站只保留入口。
- `.github/workflows/pages.yml`：安装、检查、构建、验证并部署 GitHub Pages。

仓库已经完全使用 Astro 部署，不再依赖 Ruby 或 Jekyll。旧 Jekyll 源文件、构建缓存和兼容跳转已从仓库中移除；历史版本仍可从 Git 记录恢复。

## 内容索引、主题与相关阅读

旧笔记不需要批量改写。构建时会从现有 `course` / `venue` / 文件位置推断类型；新增内容建议明确写 `type`。日期优先取 `date`（首次发布）和 `updated`（内容修订），未写时从 Git 历史推断。GitHub Actions 拉取完整历史；复制文件的时间不会被当成更新日期。论文 `year` 只表示发表年份。

论文示例：

```yaml
---
title: 一篇论文的阅读笔记
description: 核心问题与方法的简短描述
type: paper
date: 2026-12-01
venue: arXiv
year: 2026
authors: 原论文作者
tags: [agent, memory]
status: noted
related: [papers/htam]
question: 论文试图解决什么问题？
method: 采用什么主要方法？
takeaway: 我从这篇论文中获得的理解。
---
```

- `type` 可用 `course-note` / `paper` / `project` / `essay` / `page`。新论文需填写 `venue`、`year`、`authors`；课程笔记需填写 `course`；项目需填写 `description`。
- `tags` 自动生成 `/topics/` 和各主题页；课程知识结构会补充课程标签。新增笔记不需要手写主题目录。
- `related` 使用内容 ID，例如 `papers/htam`，不带文件扩展名；显式关系优先，再按共享标签补充最多三篇。失效、自身或未发布目标会让内容校验失败。
- `status` 是可选的：论文可用 `reading` / `noted` / `revisiting`；项目可用 `active` / `maintained` / `completed` / `archived`。未填时不猜测状态。
- `featured: true` 可加入首页精选，首页最多三篇；建议只选择少量真正希望访客先读的内容。
- 项目放在 `notes/projects/`，可补充 `stack`、`contribution`、`project_url`；会自动进入项目索引。杂谈放在 `notes/essays/`，自动进入时间列表。
- `question`、`method`、`takeaway` 是研究卡片的可选摘要，不替代正文。未写时保留现有标题、摘要与作者信息。
- 四类课程及研究方向的规则在 `src/data/garden.ts`；公共索引在 `src/lib/content.ts`，元数据校验在 `src/lib/metadata.mjs`。

SEO 的规范 URL 与页面描述沿用 Starlight，新增 Open Graph 分享封面与 RSS 自动发现链接。RSS 保持原 `/feed.xml` 地址，包含课程、论文、项目、杂谈，并按修订日期排序。自动部署会检查内容关系、所有本地链接和资源；不会通过强制检查外站实时响应来让偶发网络故障阻断发布。

设计与产品约束见 `DESIGN.md` 和 `PRODUCT.md`。每次发布运行 `npm run check`、`npm run build`、`npm test`；新增主题页、未发布内容排除、数学与导航链接同样接受检查。
