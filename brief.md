# brief.md · 任务书

## 一、课程布置的任务（原文整理）

> 出自老师给的期末个人网站要求截图（`D:/AAAAAAAA王国娟/火花老师❇️新媒体交互设计/` 内）。

| 项目 | 要求 |
| --- | --- |
| 题目 | 设计并制作自己的个人网站 |
| 内容 | 「个人简历 + 作品集」 |
| 工具 | model：deepseek v4.1 flash；agent：workbuddy / 豆包工作 / codex / ds harness；others：node.js + three.js + React / Vue |
| 数据 | 简历信息（info.md + photo）；4 次 assignment 或 4 个代表作（链接） |
| 项目文档 | 说明书（Readme.md）、任务书（Brief.md）、产品需求文档（PRD.md）、项目计划（Plan.md）、设计规范（Design.md）、技能（Skills.md）、Agent 行为准则（Agent.md）、交接说明（Handoff.md） |
| 部署 | github page / cloudflare |
| 网站结构 | `assignment5/` 下：`index.html`（首页）、`index01.html`～`index0N.html`（二级页面）、`images/`、`other/`、`readme.md`、`plan.md`、`design.md`、`agent.md`、`handoff.md` 等 |
| 注意事项 | 一人一题（站）；交互 / 动效；内容审核 / 合规；17～18 周课堂汇报作品展示 |
| 地址 | https://nwu-newmedia-2026.pages.dev/（课程作业展示站） |

## 二、我做成了什么（任务解读）

我的理解：老师要的不是一份静态简历网页，而是一个**能体现「新媒体交互设计」能力的个人站**——所以我把首页做成一间 3D 小房间，把简历和作品集变成房间里可以点开的东西，同时保留普通网页版（二级页面 + 简洁版）兜底，保证信息一定拿得到。

- **一站两版**：3D 房间版（探索、第一印象）+ 普通网页版（效率、可打印）。
- **四个代表作全放进来**：assignment1～4 都有卡片、封面和能直接点开的线上链接。
- **所有交互都能说明白**：点物品、悬停、镜头推近、气泡换话、灯箱翻页、打印存 PDF。

## 三、范围（做什么 / 不做什么）

**做：**
1. 3D 房间首页：笔记本电脑、书架、相框、手机、坐着的灰猫五个可点击入口；三只猫 + 猜猫气泡；底部按钮栏；右上角简洁版切换。
2. 简洁版（`index.html?view=plain`）：同一份内容的长页面，可打印。
3. 五个二级页面：`index01.html` 作品集、`index02.html` 影集、`index03.html` 关于我、`index04.html` 简历、`index05.html` 联系我。
4. 8 份项目文档 + `info.md`。
5. 用 GitHub Actions 自动部署到 GitHub Pages。

**不做（以及为什么）：**
- 不做账号登录、评论、表单提交——个人简历站不需要，也避免收集访客信息。
- 不做在线简历下载 PDF——目前用浏览器打印替代（见 `handoff.md` 待办）。
- 不接后端数据库——内容量小，静态化加载最快、维护最简单。
- 不额外部署到 Cloudflare——课程允许 GitHub Pages / Cloudflare 二选一，已选 GitHub Pages。

## 四、交付清单与完成情况

| 要求 | 交付物 | 状态 |
| --- | --- | --- |
| 题目：个人网站 | https://wang0542.github.io/assignment5/ | ✅ 已上线 |
| 内容：个人简历 + 作品集 | 首页五板块 + `index01`～`index05` + 简洁版 | ✅ |
| 工具：model / agent / node.js + three.js + React | DeepSeek-V4.1-Flash + WorkBuddy；Node.js + Three.js + React + Vite | ✅ |
| 数据：info.md + photo | `info.md` + `images/avatar.jpg` | ✅ |
| 数据：4 个代表作链接 | assignment1～4（见 `info.md`、`index01.html`） | ✅ |
| 文档 8 份 | `readme.md` / `brief.md` / `prd.md` / `plan.md` / `design.md` / `skills.md` / `agent.md` / `handoff.md` | ✅ |
| 部署 GitHub Pages | `.github/workflows/deploy.yml`，推 main 自动发布 | ✅ |
| 网站结构 | `index.html` + `index01~05.html` + `images/` + `other/` + 文档 | ✅ |
| 一人一题（站） | 只做自己：王国娟 / 果果 | ✅ |
| 交互 / 动效 | 见 `design.md` 第 4 节交互与动效清单 | ✅ |
| 内容审核 / 合规 | 见 `readme.md` 第八节 + `agent.md` 发布前检查 | ✅ |
| 17～18 周课堂汇报 | 9 页汇报 PPT + 讲稿（另交） | ✅ |

## 五、验收标准（我自己定的，也是检查时的依据）

1. 首页、5 个二级页、简洁版、39 张影集大图、4 个作品封面、3D 模型 URL 全部返回 200。
2. 任一板块从首页到内容不超过 2 次点击（点物品 或 点底部按钮）。
3. 不支持 WebGL 的设备打开首页自动进入简洁版，不白屏。
4. 手机宽度 390px 下 3D 房间和二级页面都能正常看、正常点。
5. 4 个作品链接与 GitHub 仓库地址逐个点开指向正确。
6. 全站不含第三方字体、统计脚本、广告；仓库里没有账号密码等敏感信息。
7. 文档里写到的路径、数字、链接与仓库实际一致。
