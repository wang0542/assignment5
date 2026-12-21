# 王国娟 · 果果｜交互式 3D 作品集

一间可以探索的 3D 小房间，给 HR 看的作品集。点房间里的物品打开对应内容：

- **笔记本电脑** → 4 个课程作品
- **书架** → 影集（39 张照片）
- **坐着的灰猫** → 关于我（地上还有睡觉和伸懒腰两只猫，以及一个可以点的猜猫气泡）
- **相框** → 简历时间线
- **手机** → 联系方式

页面底部有一排按钮，不找物品也能直接打开；右上角的「简洁版 · HR 专用」是普通网页版，可以一键打印成 PDF。

在线地址：https://wang0542.github.io/assignment5/

## 改内容

所有个人信息集中在 `src/portfolio.config.js`，改名字、作品、照片、邮箱只改这一个文件。

## 本地运行

```bash
npm install
npm run dev
```

## 部署

推送到 `main` 分支后，GitHub Actions 会自动构建并发布到 GitHub Pages。也可以本地 `npm run build` 生成 `dist/`。

## 来源

基于 [ranugafernando/3d-portfolio-room](https://github.com/ranugafernando/3d-portfolio-room)（MIT）改造。
