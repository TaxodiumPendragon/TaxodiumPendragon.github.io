---
title: 个人数字笔记站
description: 用 Markdown 维护课程、论文与项目，让零散的知识成为可以检索、关联和重访的个人空间。
type: project
featured: true
date: 2026-12-01
status: maintained
tags: [astro, starlight, knowledge-management]
stack: [Astro, Starlight, Markdown, GitHub Pages]
contribution: 内容同步、主题索引、相关文章、阅读导航与静态部署。
project_url: https://github.com/TaxodiumPendragon/TaxodiumPendragon.github.io
links:
  - label: GitHub
    url: https://github.com/TaxodiumPendragon/TaxodiumPendragon.github.io
prev: false
next: false
---

## 问题

课程笔记与论文阅读分散在文件夹里，既需要容易修改，也需要一个便于查找和阅读的入口。原有文档式首页展示了太多目录，研究主题之间的联系不够清楚。

## 方案

保留 Astro + Starlight 与静态部署，把主要内容放在仓库根目录的 `notes/`。首页呈现个人介绍、精选内容与最近更新；知识与研究入口按主题组织，文章仍使用 Starlight 的阅读能力。

## 实现

- 同步脚本校验 Markdown 元数据并生成构建目录。
- 统一内容索引连接课程、论文、项目与主题标签。
- `related` 显式关联优先，标签交集用于补充相关文章。
- 更新日期优先使用文章元数据，否则使用 Git 历史；不把论文年份当作更新时间。
- 保留 Pagefind 搜索、KaTeX 公式、右侧文章目录与独立生活页。
- GitHub Actions 完成检查、构建与链接验证，再发布到 GitHub Pages。

## 结果与边界

这个项目的价值在于降低维护成本与提升阅读体验，不涉及访问量或性能提升的量化结论。公开文章与个人研究工作记录分别维护，发布时只提交准备公开的内容。

## 继续维护

新增内容与元数据约定见仓库 README。日常编辑 `notes/` 后运行 `npm run build`，确认无误后提交推送即可自动部署。
