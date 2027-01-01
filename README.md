# 前沿手记 · Owen 的 Hexo 博客

AI 前沿与世界观察。仓库里是**编译前源码**（Hexo 站点 + 自研主题 quiet-ink + 文章与图片），
编译产物 `public/` 与 `node_modules/` 不进仓库，见 `.gitignore`。

预览内容为 2027 年 1 月 1 日的四篇：按发布时间拆开的三项专题与一份速报——

| 时间 | 篇目 | 分类 |
| --- | --- | --- |
| 07:00 | 50 美元的账单，和一块真的能跑的芯片 | 芯片与算力 |
| 08:00 | 88,000 颗卫星的许可证，和 2033 年才到期的第一颗 | 太空与算力 |
| 09:00 | 精炼铜的阶梯：今天 15%，明年 30% | 产业与政策 |
| 10:00 | 1 月 1 日速报（八则） | 速报 |

每篇都有封面（1600×900 WebP + 800 小图）与正文配图（信息图 SVG），同系列文末有按时间读的导航。

## 快速开始

需要 Node.js ≥ 20.19。

```bash
npm install        # 安装依赖（Hexo 8 + 生成器）
npm run server     # 本地预览 http://localhost:4000
npm run build      # 编译到 public/
npm run clean      # 清理缓存与产物
npm run new -- "文章英文-slug"   # 新建文章（套用 scaffolds/post.md）
```

## 上线前必改

1. `_config.yml` 的 `url`：换成正式域名。canonical、Open Graph、sitemap、RSS 的绝对链接都由它生成。
2. `source/robots.txt` 里的 Sitemap 域名同步改掉。
3. 部署任选其一：把 `public/` 交给任意静态托管（Nginx / Caddy / 对象存储 / Cloudflare Pages / Vercel 等），
   或在 `_config.yml` 的 `deploy` 里配置 `hexo-deployer-git` 后 `npx hexo deploy`。
   记得给 404 页与 HTTPS 做托管侧配置，并把 sitemap 提交到搜索引擎站长平台。

## 写文章

文章在 `source/_posts/`，文件名 `YYYY-MM-DD-英文-slug.md`，永久链接为 `/posts/英文-slug/`。
front-matter 约定（脚手架里有注释版）：

```yaml
---
title: "标题"
date: 2027-01-01 07:00:00
kicker: "专题一 · 兴趣领域"      # 栏目标签，可选
series: "2027 年 1 月 1 日热点分析"  # 同系列填同名，文末自动生成系列导航
description: "摘要，同时用作 SEO description 与列表导语，认真写"
cover: /images/covers/xxx.webp   # 1600×900；同目录再放 xxx-800.webp 供列表 srcset
cover_alt: "封面的文字说明（无障碍 + 图片 SEO）"
cover_caption: "封面图注"
featured: true                   # 首页大图推荐，同时只给一两篇
categories: [芯片与算力]
tags: [Agent, 芯片设计]
---
```

正文配图用信息图或插图，带图注：

```html
<figure class="article-figure"><img src="/images/figures/xxx.svg" alt="说明" loading="lazy" decoding="async"><figcaption>图注：这张图证明什么，数据来自哪里。</figcaption></figure>
```

## 主题 quiet-ink

`themes/quiet-ink/`，为本站从零写的阅读主题。取向：纸面底色、墨色文字、一点朱红；
页面不花哨，细节都花在阅读上。无外部字体、无第三方脚本，CSS/JS 各一个文件。

阅读体验：

- 页面跳转带顶部加载条与淡入上移动画（PJAX + 悬停预取；无 JS 或失败时自动退回普通跳转）
- 文章目录：宽屏右侧粘性 + 滚动高亮，窄屏折叠；标题锚点、回到文首
- 阅读进度条、字数与预计时长、长文续读提示（读到一半离开，回来一键回到原处）
- 深色模式（跟随系统、可手动切换并记住，首帧无闪烁）、阅读字号三档
- 本地搜索：`⌘K` / `Ctrl+K` / `/` 唤起，标题/标签/正文全文匹配，键盘上下选择
- 图片点击放大、表格横向滚动、代码块复制按钮、复制文章链接、回到顶部
- 首字下沉、导语左边线、引用块、系列导航、上一篇/下一篇、相关阅读
- 响应式：手机单列、汉堡菜单；`prefers-reduced-motion` 与打印样式都有照顾

SEO 与性能：

- 每页独立 title / description / keywords、canonical、Open Graph、Twitter Card
- 文章页 BlogPosting 结构化数据（JSON-LD），首页 WebSite
- `sitemap.xml`（含 lastmod 与优先级）、`robots.txt`、Atom 全文 RSS
- 语义化标签、面包屑、`<time datetime>`、图片 alt 与宽高（防布局抖动）
- 封面 WebP 双尺寸 srcset、首图 `fetchpriority=high`、其余懒加载
- 英文 slug 永久链接、分类/标签/归档页齐全、404 页带最近文章

开关在 `themes/quiet-ink/_config.yml` 的 `features` 下；菜单、作者、首页题字也在那里改。
评论默认关闭，需要时在同一文件打开并接入 giscus / Waline。

## 目录结构

```
_config.yml            站点配置（域名、永久链接、RSS、sitemap）
sitemap_template.xml   sitemap 模板
scaffolds/             新文章/页面脚手架
source/
  _posts/              文章（Markdown）
  about/ tags/ categories/ 404.md
  images/covers/       封面（1600 + 800 两档 WebP）
  images/figures/      正文配图（SVG 信息图）
  robots.txt favicon.svg manifest.webmanifest
themes/quiet-ink/
  _config.yml          主题配置（菜单、功能开关）
  layout/              EJS 模板（首页/文章/归档/分类/标签/404）
  source/css|js/       样式与前端脚本（单文件，无依赖）
  scripts/helpers.js   字数/时长/相关文章/系列/搜索索引生成
```
