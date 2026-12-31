# handoff.md · 交接说明

> 最后更新：2026-12-31　｜　交接人：王国娟（果果）　｜　接手对象：下一个维护这个站的自己 / 同学 / AI Agent

## 1. 现在是什么状态

| 项 | 内容 |
| --- | --- |
| 线上地址 | https://wang0542.github.io/assignment5/ |
| 仓库 | https://github.com/wang0542/assignment5 （public，`main` 分支） |
| 部署方式 | GitHub Pages + GitHub Actions（`.github/workflows/deploy.yml`），推 `main` 自动发布 |
| 首页 | `index.html`（3D 房间）＋ `index.html?view=plain`（简洁版） |
| 二级页 | `index01.html` 作品集、`index02.html` 影集、`index03.html` 关于我、`index04.html` 简历、`index05.html` 联系我 |
| 当前版本 | v1.1（2026-12-31 按期末要求重排目录并补齐 8 份文档） |
| 技术栈 | Node.js 22、Three.js 0.187、React 19、Vite 8、Blender（只用于生成 `room.glb`） |
| 数据规模 | 作品 4 个、影集 39 张、头像 1 张、能力标签 13 个、简历时间线 5 条 |

## 2. 三分钟看懂仓库

```
index.html / index01~05.html   ← 网站页面（根目录就是网站根）
assets/                        ← 首页的 JS、CSS（npm run build 生成，别手改）
images/                        ← 头像、作品封面、gallery/01~39.jpg
room.glb / favicon.svg         ← 3D 房间模型、猫爪图标
other/pages.css                ← 五个二级页的共用样式
other/source/                  ← 首页源码（React + Three.js）
  ├── src/portfolio.config.js  ← ★ 所有个人信息都在这里
  ├── src/sections.js          ← 板块名称、镜头位置
  ├── src/scene/               ← 房间、猫、气泡、笔记本 / 手机 / 相框
  ├── src/ui/                  ← 侧边面板、底部按钮、简洁版
  ├── public/                  ← 源图片（构建时复制到根目录的 images/）
  └── scripts/copy-public.mjs  ← 构建后把 public/ 复制到仓库根
九份 .md 文档                   ← 项目说明与记录
```

## 3. 常见任务速查

| 想做什么 | 步骤 |
| --- | --- |
| 改姓名 / 简介 / 能力标签 / 简历时间线 / 邮箱 | 改 `other/source/src/portfolio.config.js` → `cd other/source && npm run build` → 提交推送 |
| 改作品说明、加作品 | 改 `portfolio.config.js` 的 `projects` → 构建；同时把 `index01.html` 对应卡片改掉 |
| 换头像 | 覆盖 `other/source/public/images/avatar.jpg`（建议 700×1050 以内）→ 构建 |
| 加 / 换影集照片 | 新图命名放进 `other/source/public/images/gallery/`（两位数编号，JPEG）→ 改 `portfolio.config.js` 里 `gallery.photos` 的数量 → 构建 → 同步 `index02.html` 的按钮和 `index02.html` 里的 39 数量文案 |
| 改二级页文字 | 直接编辑根目录 `index01~05.html`；样式在 `other/pages.css` |
| 改首页标题 / SEO 描述 | 改 `other/source/index.html` → 构建 |
| 改 3D 房间布局 / 灯光 | 改 `other/source/blender/build_room.py` 后用 Blender 重新导出 `public/room.glb`（需要本机装 Blender，不装也能改猫和界面） |
| 改猫、气泡、屏幕上的字 | `other/source/src/scene/Cat.jsx`、`CatBubble.jsx`、`textures.js`、`Objects.jsx` |
| 改主题强调色 | 首页改 `portfolio.config.js` 的 `accent`；二级页改 `other/pages.css` 的 `--accent` / `--accent-deep` / `--accent-soft` |
| 回滚到某个版本 | `git log --oneline` 找到提交 → `git revert <提交号>` → 推送 |

> 改完任何页面后，按 `git status` 看一遍：根目录的 `index.html`、`assets/`、`images/`、`room.glb` 是不是都更新了，再一起提交。

## 4. 发布怎么回事

- 仓库的 `main` 分支 = 网站本身（静态文件 + 文档 + `other/` 源码）。
- 每次 `git push origin main` 触发 `.github/workflows/deploy.yml`：检出仓库 → 把整个仓库目录作为 Pages 静态产物上传 → 发布。不需要在 CI 里跑 `npm install` / `npm run build`。
- 也就是说：**本地构建完再提交**。忘了构建就推送，线上还是旧页面。
- GitHub 仓库设置：Settings → Pages → Source 选 **GitHub Actions**。
- 也可以不用 GitHub Pages 的 Actions，直接把这个仓库连到 Cloudflare Pages（构建命令留空，输出目录 `/`）就能跑，因为首页已经是相对路径 `./`。

## 5. 之前踩过的坑（别再踩）

1. **子路径 404**：以前构建 `base` 写死 `/assignment5/`，换路径就挂。现在构建统一用 `./`；脚本里一律 `import.meta.env.BASE_URL`。
2. **构建产物别输出到别的目录**：现在 `outDir: '../../'` + `emptyOutDir: false` + `copyPublicDir: false`，`public/` 由 `scripts/copy-public.mjs` 复制，避免 Vite 清空仓库根。
3. **假 jpg**：影集里有 6 张原来是 BMP（文件头 `BM`）只是改了后缀，sharp / 常见工具直接报错，需按 BMP 解像素后另存 JPEG。换新照片前先用看图软件确认格式。
4. **模板仓库历史损坏**：最早克隆的模板仓库缺对象导致 push 一直被拒，已备份到本地 `.git-broken-backup/` 并重新初始化仓库；**该备份目录不要提交、也别再往里推**。
5. **Windows 文件名不区分大小写**：`README.md` 和 `readme.md` 是同一个文件；重命名只改大小写要分两步。
6. **本机 curl 证书报错**：在这台电脑上访问 GitHub API 需要 `curl --ssl-no-revoke`。`git push` 不受影响。
7. **dev 服务器热更新偶尔假报错**：提示找不到 `SECTION_CONTENT` 时重启 `npm run dev` 即可，生产构建正常。
8. **简洁版里的「分页版」链接**：只在真正的根目录站点下有效（`/assignment5/index.html`），在 `other/source` 的 dev 服务器里点击会 404，属正常。

## 6. 待办（按优先级）

- [ ] **简历 PDF**：`index04.html` 已能「打印 / 存成 PDF」，但没有一份固定版式的 PDF 文件可下载；可在 `images/` 旁放 `resume.pdf` 并在 `portfolio.config.js` 的 `resume.url` 填上，首页相框面板会自动出现下载按钮。
- [ ] **影集公开版 / 完整版**：39 张里有家人、聚会、部队相关照片，仓库是公开的。可以拆成「公开版（约 15～20 张）」放仓库、完整版只在本机保留。需要本人拍板。
- [ ] **小范围用户测试**：找 3～5 位同学 / 学长按「第一次打开，2 分钟内找到作品和邮箱」试一试，记录卡在哪一步。
- [ ] **手机端实测**：3D 房间在真实手机（尤其低端安卓）上的帧率与发热，必要时在窄屏默认进简洁版。
- [ ] **成绩单 / 证书等补充材料**：如果老师要求，再加到 `index04.html` 简历页；没有就先不加。

## 7. 交接确认清单

- [ ] 线上 https://wang0542.github.io/assignment5/ 能打开，3D 房间、简洁版、五个二级页都正常。
- [ ] `git push origin main` 有权限（本机已配置 GitHub 凭据）。
- [ ] 本地装了 Node.js 20+，`cd other/source && npm install` 能跑。
- [ ] 已读 `agent.md`（隐私与合规红线在里面的第 3 节）。
