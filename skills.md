# skills.md · 技能说明

> 分两部分：**一、做这个网站用到的 AI 协作技能**（什么时候用、怎么用、做到什么算成功）；**二、我自己的专业技能**（来自 `info.md`）。最后附几条可复用的提示词和命令。

## 一、做这个网站用到的 AI 协作技能

| 技能 | 什么时候用 | 怎么用 | 做到什么算成功 |
| --- | --- | --- | --- |
| 1. 需求拆解 | 拿到老师的要求截图后 | 把要求逐条抄成表（题目 / 内容 / 工具 / 数据 / 文档 / 部署 / 结构 / 注意事项），每条对应一个交付物和验收点 | `brief.md` 的对照表每一行都能在仓库里找到实物 |
| 2. 内容配置化 | 要改个人信息、作品、影集时 | 所有个人数据集中到 `other/source/src/portfolio.config.js`，页面只读配置；改内容只动一个文件 | 换名字、换邮箱、加作品不用改组件代码 |
| 3. 3D 场景改造 | 把通用房间模板变成自己的 | 读模板结构 → 保留房间和运镜 → 替换板块名称与内容 → 调物体位置 / 光 / 屏幕贴图 | 五个物体点下去都打开对应内容；镜头能飞近、能返回 |
| 4. 程序化建模 | 没有现成的猫模型 | 用 Three.js 基础几何体拼猫（身体、头、耳、眼、鼻、尾、爪），用参数调姿势；做坐、睡、伸懒腰三只 | 不看说明能认出是猫、认出三种姿势、看得出哪只在看你 |
| 5. 贴图与纹理 | 需要把中文写在 3D 物体表面 | 用 canvas 画文字生成贴图，贴到笔记本屏幕、手机屏幕、相框和气泡上；内容从配置读取 | 中文清晰不糊；改配置后屏幕文字跟着变 |
| 6. 降级与无障碍 | 有人没有 3D、用手机、用键盘、要打印 | 先检测 WebGL，没有就显示简洁版；按钮都能 Tab 到；图片写 alt；弹层 Esc 能关；尊重减少动效设置 | 关掉 WebGL 不白屏；键盘能走完全站；Ctrl+P 打印干净 |
| 7. 图片处理 | 头像 11MB、照片格式乱 | 用 sharp 压缩头像到 700×1050（69KB）；发现 6 张「假 jpg」是真 BMP，写脚本按 BMP 读像素再转 JPEG | 全部图片能显示，总大小可控 |
| 8. 构建与子路径 | 部署到 `用户名.github.io/assignment5/` | 构建用相对路径 `./`；脚本里用 `BASE_URL` 拼路径；`outDir` 指到仓库根；写复制脚本搬 `public/` | 线上首页、模型、图片、二级页全部 200 |
| 9. 自动部署 | 每次改完想自动上线 | 写 `.github/workflows/deploy.yml`：推 main → 上传整站 → deploy-pages | 每次 push 后 1～2 分钟内线上更新 |
| 10. 自查与一致性 | 做完首版后 | 让 AI 通读全站文案，列出前后对不上的地方（如手机屏幕写着「作品集」点开却是联系页）再逐条改 | 同一信息在首页 / 简洁版 / 二级页 / 文档里说法一致 |
| 11. 文档写作 | 交作业前 | 所有文档只写仓库里真实存在的东西：路径、数字、链接现查现写，不编 | 文档里的每个路径和链接都能点开 |
| 12. 合规自查 | 公开仓库前 | 按 `agent.md` 的发布前清单过一遍：隐私、版权、AI 声明、字体、第三方脚本 | 仓库无敏感信息、无追踪脚本、许可文件齐全 |
| 13. 静态二级页 | 需要 `index01~05.html` 时 | 用一份共用 `other/pages.css`，五个页面同一套顶栏 / 页脚 / 配色；影集灯箱用十几行原生 JS | 和首页风格一致；不依赖构建也能直接改 |

## 二、我自己的专业技能

- **内容生产**：新媒体运营、融合媒体宣传报道、AIGC 内容生产（文本 / 图像 / 视频音频 / 自动化）。
- **常用工具**：GPT-4o、DeepSeek、WorkBuddy、豆包工作；Midjourney、SDXL / Flux、ComfyUI；可灵、Hailuo、Runway、即梦；ElevenLabs、Suno；Python、FFmpeg、pandas；Coze、n8n。
- **前端**：HTML / CSS / JavaScript；用 Node.js + Three.js + React 做 3D 交互页面。

## 三、可复用的小配方

**改首页内容（三步）**

```bash
cd other/source
# 1. 改 src/portfolio.config.js
npm run build        # 2. 重新生成根目录 index.html、assets/，并复制 images/、room.glb
cd ../.. && git add -A && git commit -m "更新内容" && git push   # 3. 自动上线
```

**压缩一张头像（sharp）**

```js
// 在 other/source 目录下用 node 运行
import sharp from 'sharp';
await sharp('public/images/avatar-src.jpg').resize({ width: 700 }).jpeg({ quality: 82 }).toFile('public/images/avatar.jpg');
```

**排查线上白屏的顺序**

1. 打开浏览器开发者工具 → Network，看 `index.html` 返回 200 吗；
2. 看 `assets/index-*.js` 是不是 404（相对路径 `./` 是否生效）；
3. 看 `room.glb`、`images/avatar.jpg` 是否是 404；
4. 看 Console 有没有 WebGL 报错——有的话确认是否自动降级到简洁版（`?view=plain`）。
