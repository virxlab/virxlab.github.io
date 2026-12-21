# VirX Lab 网站使用与更新手册

病毒组和分子诊断实验室官网（中英双语），Hugo 构建、GitHub Pages 托管，域名为 `virxlab.org`（也可先用 `virxlab.github.io`）。
**日常更新不需要装任何软件**：在 GitHub 网页上改文件、提交，1–2 分钟后网站自动更新。

---

## 一、在 GitHub 网页上更新

1. 打开仓库（上线后是 `github.com/virxlab/…`）。
2. 找到要改的文件（见下面各节），点右上角铅笔图标 **Edit**。
3. 改完点 **Commit changes**。稍等 1–2 分钟，GitHub Actions 自动重新生成网站。
4. 改错了不要紧：在仓库的 **Commits** 记录里可以回退；想稳一点就选「Create a new branch and start a pull request」，让另一位管理员看一眼再合并。

> 本机预览：`hugo server -D`（Hugo 路径示例：`C:/Users/alpha/.workbuddy/binaries/hugo/hugo.exe`），浏览器打开 http://localhost:1313/ ，中文在 `/zh/`。只做内容更新的话可以跳过。

---

## 二、五种常见更新

### 1. 加一位成员 → `data/people.yaml`

在对应分组下复制一段改。分组 `group` 只能是：`pi`（负责人）、`faculty`（课题组教师）、`research-assistant`（研究助理）、`postdoc`（博士后）、`phd`（博士生）、`master`（硕士生）、`alumni`（校友）。
同一位成员可以同时出现在两个分组（如赵勇娟、曹乐既是研究助理也是博士生），各写一段即可；两段的姓名、头像保持一致。

```yaml
- group: phd
  name:
    en: "Ming Li"
    zh: "李明"
  role:
    en: "PhD student · since 2026"
    zh: "博士研究生 · 2026 级"
  interests:
    en: "Gut virome · Phage genomics"
    zh: "肠道病毒组 · 噬菌体基因组"
  initials: "李"          # 没有照片时显示的头像文字
  email: "ming@example.com"   # 可选
  photo: "images/people/liming.jpg"   # 可选：照片放 static/images/people/，建议正方形 JPG
  links:                  # 可选
    scholar: "https://scholar.google.com/…"
    orcid: "https://orcid.org/…"
    github: "https://github.com/…"
```

- 不想填的可选字段（`email`、`photo`、`links`、`interests`）整行删掉即可。
- 没有 `photo` 时显示 `initials` 的圆形头像。
- 注意：每段缩进 2 个空格，`group` 和 `name` 顶格写 `- `；引号用英文引号。文件里已无占位示例，全部是真实成员。

### 2. 加论文 → `data/publications.yaml`

在文件里加一段（模板会自动按年份分组、按年份从新到旧排）：

```yaml
- title: "论文标题（保留英文原题）"
  authors: "Author A, Author B, Chiyu Zhang"   # 作者按原序、用逗号分隔；不加粗
  venue: "Journal Name"
  year: 2026
  tags: [viral-transmission-evolution, molecular-diagnostics]   # 可选，对应研究方向（见下）
  selected: true      # true 会进首页「精选论文」
  doi: "10.xxxx/xxxxx"     # 有 doi 时标题自动变链接
  pmid: "12345678"         # PubMed 编号，页面自动生成 PubMed 链接
  pdf: "https://…"         # 可选
  code: "https://github.com/…"   # 可选
  bibtex: |
    @article{...}
```

- `tags` 可填的方向 id：`viral-transmission-evolution`（重要人类病毒的传播与进化）、`disease-virome-microbiome`（疾病病毒组及人体微生态）、`molecular-diagnostics`（分子诊断技术研发），可以填多个。
- 没有的字段整行删掉，不要留空引号。
- 首页只显示 `selected: true` 里最新的 3 篇。

### 3. 发一条研究进展 → `content/zh/progress/` 和 `content/en/progress/`

两个文件夹各新建一个 **同名** `.md` 文件，例如 `2026-12-20-new-paper.md`，中英文的 `translationKey` 要一样：

```markdown
---
title: "课题组论文被 Nature Communications 接收"
translationKey: "progress-2026-12-20"
date: 2026-12-20
area: "disease-virome-microbiome"     # 对应研究方向，会在卡片上显示方向标签
brief: "一句话摘要，显示在列表页。"
---

正文（Markdown，可以写小标题、列表、图片）。
```

英文页把 `title`、`brief`、正文换成英文，`translationKey`、`date`、`area` 保持一致。写完删掉文件里的 `sample: true`（如果有）。

### 4. 加一篇公众号科普 → `data/science.yaml`

复制一条，删掉 `sample: true`，改这几项：

```yaml
- date: "2026-12-20"
  title:
    zh: "中文标题"
    en: "English title"
  summary:
    zh: "一两句中文摘要。"
    en: "One or two sentences in English."
  tag:
    zh: "病毒组"
    en: "Virome"
  url: "https://mp.weixin.qq.com/s/…"     # 公众号文章链接
```

网站不放微信页面本身，卡片点击「阅读公众号原文」跳到微信文章。

### 5. 改研究方向 / 栏目文案

- 研究方向：`content/zh/research/*.md` 和 `content/en/research/*.md`，**两边文件名相同**；可以改 `title`、`brief`（卡片摘要）、`weight`（排序）、正文。每个方向页会自动带出 `tags` 含该方向 id 的论文。
- 各栏目的标题和导语：`content/zh|en/<栏目>/_index.md` 的 `title`、`lead`。
- 按钮、栏目标题等界面文字：`i18n/zh.toml`、`i18n/en.toml`（一般不用动）。
- 新增页面或改方向时，中英文两边 front matter 的 `translationKey` 必须相同，右上角的语言切换才能跳到对应页。

---

## 三、站点设置 → `hugo.toml`

| 想改什么 | 改哪里 |
|---|---|
| 实验室中英文名、标语 `tagline`、简介 `description`、邮箱 `email`、地址 `address`、GitHub `github`、公众号名 `wechatName` | `hugo.toml` 的 `[params]` 与 `[languages.en.params]` / `[languages.zh.params]` |
| 预览条 + 示例内容开关 | `preview = true`；**正式上线前改成 `false`** |
| 顶部导航、按钮文字 | `i18n/en.toml`、`i18n/zh.toml` |
| 配色、字号、间距 | `static/css/style.css` 顶部 `:root` 的变量（当前为浅蓝色系） |

说明：`preview = true` 时，顶部会显示一条预览提示，并显示标了 `sample: true` 的占位成员 / 示例进展 / 示例科普；改成 `false` 后这些内容自动隐藏，空栏目会显示「即将上线」之类的空状态，不会露出占位内容。

---

## 四、上线前检查

- [x] `hugo.toml` 里 `preview = false`（2026-12-21 已关闭预览模式，示例科普/示例进展自动隐藏）
- [x] 邮箱、地址已换成真实信息（2026-12-21：`chiyu_zhang1999@163.com`、金山区漕廊公路 2901 号）；微信公众号：VironInsight（二维码暂未上传）
- [ ] 成员照片已获本人同意；不公开学生手机号等私人信息
- [ ] 中英文切换逐页点一遍
- [ ] 公众号链接点开是真实文章
- [ ] 首页「精选论文」是想要的 3 篇
- [ ] 论文只用 arXiv / 出版社 DOI 链接，不上传版权 PDF

---

## 五、目录速查

| 想改什么 | 文件 |
|---|---|
| 成员 | `data/people.yaml` |
| 论文 | `data/publications.yaml` |
| 公众号科普 | `data/science.yaml` |
| 研究方向 | `content/en/research/`、`content/zh/research/` |
| 研究进展 | `content/en/progress/`、`content/zh/progress/` |
| 栏目导语 / 联系页正文 | `content/en|zh/*/_index.md` |
| 名称、邮箱、地址、preview | `hugo.toml` |
| 界面文字 | `i18n/en.toml`、`i18n/zh.toml` |
| 样式 | `static/css/style.css` |
| 头像 / 照片 | `static/images/people/` |
| 部署流程 | `.github/workflows/deploy.yml`（改 `main` 分支自动发布） |
