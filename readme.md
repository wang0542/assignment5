# 王国娟 · 果果｜交互式 3D 作品集（assignment5）

> 《新媒体交互设计》期末个人网站：**个人简历 + 作品集**。
> 一间可以用鼠标「逛」的 3D 小房间当首页，点房间里的东西看内容；另有 5 个普通网页版二级页面和 1 个可打印的「简洁版」，给赶时间的 HR 和没有 3D 的设备用。

- **在线地址**：https://wang0542.github.io/assignment5/
- **代码仓库**：https://github.com/wang0542/assignment5
- **汇报展示**：2026 年秋季学期第 17～18 周课堂汇报

---

## 一、网站里有什么

| 页面 | 文件 | 内容 | 交互 / 动效 |
| --- | --- | --- | --- |
| 首页（3D 房间） | `index.html` | 一间小房间：笔记本电脑=作品集，书架=影集，相框=简历，手机=联系我，坐着的灰猫=关于我 | 鼠标拖动转视角、滚轮推近；点物品镜头飞过去并滑出面板；悬停物体微微放大；地上三只猫（坐着 / 睡觉 / 伸懒腰）和可点击的「猜猜我是哪一只」气泡（点一下换一句话，循环三次）；底部一排按钮不找物品也能直达；右上角「简洁版 · HR 专用」 |
| 二级页：作品集 | `index01.html` | 4 个课程作品：封面、说明、技术标签、打开作品 / 查看代码 | 卡片悬停上浮，作品链接新窗口打开 |
| 二级页：影集 | `index02.html` | 39 张照片瀑布流 | 点开大图预览，左右键 / 按钮翻页，Esc 关闭 |
| 二级页：关于我 | `index03.html` | 头像、简介、13 个能力标签 | 2 列到 1 列自适应，标签马卡龙配色 |
| 二级页：简历 | `index04.html` | 头像、时间线、作品链接 | 「打印 / 存成 PDF」按钮，打印样式单独适配 |
| 二级页：联系我 | `index05.html` | 邮箱、GitHub、作品、简历四个入口 | 卡片悬停右滑箭头 |

补充说明：

- **简洁版**：同一套内容的长页面，地址是 `index.html?view=plain`（首页右上角按钮进入）。适合 HR 快速扫读，也可以直接「打印 / 存成 PDF」。里面还有一行「分页版」链接，指向 `index01.html` ~ `index05.html`。
- **降级**：电脑或手机浏览器不支持 WebGL 时，首页会自动显示简洁版，不会白屏。
- **手机适配**：3D 房间、简洁版、5 个二级页面都做了窄屏适配。

## 二、目录结构

```
assignment5/
├── index.html                 # 首页：3D 互动房间（Vite 构建产物，引 assets/ 里的脚本和样式）
├── index01.html               # 二级页面：作品集
├── index02.html               # 二级页面：影集（39 张照片）
├── index03.html               # 二级页面：关于我
├── index04.html               # 二级页面：简历
├── index05.html               # 二级页面：联系我
├── assets/                    # 首页构建产物：JS（React + Three.js）、CSS
├── images/                    # 头像、4 张作品封面、影集 39 张（gallery/01~39.jpg）
├── other/
│   ├── pages.css              # 5 个二级页面共用样式
│   └── source/                # 首页源码（Vite + React + Three.js + Blender 脚本）
├── room.glb                   # 3D 房间模型（Blender 烘焙导出，2.6 MB）
├── favicon.svg                # 网站小图标（猫爪）
├── info.md                    # 简历信息（info.md + photo 里的 photo 是 images/avatar.jpg）
├── readme.md                  # 说明书（本文件）
├── brief.md                   # 任务书
├── prd.md                     # 产品需求文档
├── plan.md                    # 项目计划
├── design.md                  # 设计规范
├── skills.md                  # 技能说明
├── agent.md                   # Agent 行为准则
├── handoff.md                 # 交接说明
├── LICENSE                    # 原模板的 MIT 许可
└── .github/workflows/deploy.yml  # 推送到 main 后自动发布 GitHub Pages
```

> 说明：作业结构里的 `images/`、`other/` 对应图片和「其他文件」；首页的脚本和样式按网页惯例放在 `assets/`，3D 模型 `room.glb` 放在根目录由首页预加载，这两处是结构图的合理补充。

## 三、工具与数据（对应作业要求）

| 项 | 用了什么 |
| --- | --- |
| 模型 | DeepSeek-V4.1-Flash |
| Agent | WorkBuddy |
| 其他工具 | Node.js 22 + Three.js 0.187 + React 19 + Vite 8（@react-three/fiber、@react-three/drei）；Blender 做房间模型；sharp 压缩图片；Git + GitHub / GitHub Actions |
| 数据 | `info.md` + `images/avatar.jpg`；4 个 assignment 作品（assignment1～4，均已上线） |
| 部署 | GitHub Pages（GitHub Actions 自动发布） |

## 四、本地运行与重新构建

首页源码在 `other/source/`，需要本机装 Node.js 20+。

```bash
cd other/source
npm install
npm run dev      # 本地预览 3D 房间（http://localhost:5173）
npm run build    # 重新生成仓库根目录的 index.html、assets/，并复制 images/、room.glb
```

> 构建会覆盖根目录的 `index.html` 和 `assets/`，不会动 `index01~05.html`、文档和 `other/`。
> 二级页面是手写静态页，直接用浏览器打开改就行。

## 五、怎么改内容

| 想改什么 | 改哪里 |
| --- | --- |
| 姓名、专业、一句话简介、能力标签、作品、影集说明、简历时间线、邮箱 | `other/source/src/portfolio.config.js` 改完执行 `npm run build` |
| 3D 房间里的板块名称、对应物品 | `other/source/src/sections.js` |
| 首页文案（标题、描述、小图标） | `other/source/index.html` |
| 五个二级页面的文字 | 直接改 `index01.html` ~ `index05.html`，共用样式在 `other/pages.css` |
| 头像 / 作品封面 / 影集照片 | 替换 `other/source/public/images/` 里的同名文件，再 `npm run build`；或者直接替换根目录 `images/` 里的同名文件 |
| 3D 房间的灯光、摆放、猫 | `other/source/src/scene/`、`other/source/blender/build_room.py` |

## 六、部署

推送到 `main` 分支后，GitHub Actions（`.github/workflows/deploy.yml`）会把整个仓库根目录作为静态站点发布到 GitHub Pages。

- 线上地址：https://wang0542.github.io/assignment5/
- 首页用相对路径（`./assets/...`、`./images/...`、`./room.glb`），所以放到 GitHub Pages 子路径或任何静态托管（例如 Cloudflare Pages）都能直接用，不需要改配置。

## 七、文档索引

| 文档 | 一句话说明 |
| --- | --- |
| [readme.md](readme.md) | 说明书：这个网站是什么、怎么跑、怎么改 |
| [brief.md](brief.md) | 任务书：课程要求 + 我的完成情况对照 |
| [prd.md](prd.md) | 产品需求文档：给谁用、解决什么问题、有哪些功能 |
| [plan.md](plan.md) | 项目计划：时间线、任务拆分、风险 |
| [design.md](design.md) | 设计规范：配色、字体、布局、动效、信息架构 |
| [skills.md](skills.md) | 技能：项目里用到的技能与 AI 协作方式 |
| [agent.md](agent.md) | Agent 行为准则：用 AI 做这个站时守的规矩 |
| [handoff.md](handoff.md) | 交接说明：现在什么状态、怎么接手、还有什么没做 |
| [info.md](info.md) | 简历信息底稿（info.md + 头像） |

## 八、素材来源、合规与声明

- **代码模板**：首页的 3D 房间框架基于开源项目 [ranugafernando/3d-portfolio-room](https://github.com/ranugafernando/3d-portfolio-room)（MIT），已保留 `LICENSE`；房间模型、猫、气泡、影集、简历、联系、简洁版、二级页面与全部中文内容为本人项目内改造或原创。
- **图片**：头像 1 张、作品封面 4 张、影集照片 39 张均为本人提供或自制；不含他人身份证件、住址、联系方式等敏感信息。
- **文字与数据**：简历、作品说明来自 `info.md` 与课程作品清单；四个作品的参考文献与媒体信源均在各作品页内标注出处。
- **字体**：网页不加载第三方字体，使用系统字体（Noto Sans SC / 微软雅黑 / 苹方）。
- **AI 使用**：全站由 DeepSeek-V4.1-Flash + WorkBuddy 协助编写与检查，所有内容经本人核对；未使用 AI 生成人物照片。
- **导出物**：`index04.html` 支持浏览器打印另存为 PDF，不依赖第三方服务。

## 九、致谢

- 感谢课程提供的作业结构与评价标准。
- 感谢开源项目 3d-portfolio-room 的作者。
