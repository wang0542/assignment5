// ─────────────────────────────────────────────────────────────
//  只改这一个文件，就能把房间换成你自己的。
// ─────────────────────────────────────────────────────────────

// 线上放在 /assignment5/ 子路径下，本地是 /；图片路径统一跟着它走。
const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

const config = {
  name: '王国娟 · 果果',
  role: '西北大学 · 网络与新媒体（智能传播）',
  tagline: '会写脚本、会做图、会剪视频，也能把想法亲手搭成能点开的网站。研究 AIGC 内容生产：以大模型为引擎、工作流为载体，把图文和短视频做成可批量交付的生产线。',

  // 房间里的提示点、按钮和屏幕光都用它
  accent: '#e98a72',

  // 坐着的灰猫 → 关于我
  about:
    '西北大学新闻传播学院网络与新媒体（智能传播）专业在读，具备网络新媒体内容生产、传播策划与舆情意识。' +
    '2024.09–2026.09 服役于中国人民解放军 31670 部队，任战士兼医疗救护员，接受过医疗救护训练，能在应急场景中完成宣传记录、科普宣传和基础救护保障。' +
    '个人网站 guoguo-site 已上线，并完成四个页面；GitHub 账号 wang0542，名下多个仓库用于个人项目版本管理。',
  skills: [
    '新媒体运营',
    '融合媒体宣传报道',
    'AIGC 内容生产',
    'GPT-4o / DeepSeek',
    '结构化提示词 / Few-shot',
    'RAG 知识库',
    'Midjourney / SDXL / Flux',
    'ComfyUI',
    '可灵 / Hailuo / Runway / 即梦',
    'ElevenLabs / Suno',
    'Python / FFmpeg / pandas',
    'Coze / n8n',
    'HTML / CSS / JavaScript',
  ],

  // 笔记本电脑 → 作品（前几个标题也会显示在笔记本屏幕上）
  projects: [
    {
      title: '算法如何决定你看到什么',
      description:
        '把推荐算法拆成 6 个可点选部件：36 条内容池、可调 α/β/γ/ε 权重，点卡片制造行为数据，连刷 10 条就能看信息气泡怎么收缩。用归一化香农熵实时算「气泡指数」，配 6 张理论卡与 9 篇中英文参考文献。原生 JS 单文件、零第三方库，结果可复现。',
      tech: ['交互实验台', '推荐算法', '信息茧房', '原生 JS'],
      image: asset('images/project-algorithm.jpg'),
      link: 'https://wang0542.github.io/assignment3/',
      repo: 'https://github.com/wang0542/assignment3',
    },
    {
      title: '「智慧校园」成了大学生的负担？',
      description:
        '喜鹊谋杀案风格的数据新闻专题，9 页幻灯片按「案件卷宗」体例展开：案情简报、三桩罪证、传播学诊断、结案陈词。用议程设置、框架理论、权责倒置分析校园 APP 堆砌，引用 4 家媒体信源并标注到作者与日期。产出线上专题页 + PPTX + PDF，支持键盘翻页与全屏。',
      tech: ['数据新闻', '悬疑叙事', 'FLIP 过渡', 'HTML / JS'],
      image: asset('images/project-smart-campus.jpg'),
      link: 'https://wang0542.github.io/assignment4/',
      repo: 'https://github.com/wang0542/assignment4',
    },
    {
      title: '刘姥姥进大观园 · 红楼故事讲解',
      description:
        '以《红楼梦》第三十九至四十二回为范围，分「故事梗概—人物—情节脉络—深意」四部分：4 个锚点分区、6 个情节节拍卡片、4 个人物角色卡、3 层主题解读。原生 HTML + 内联 CSS 单文件，零 JS 依赖，Grid 双栏 + 粘性导航 + 640px 断点响应式。',
      tech: ['交互图文', '古典文学', 'CSS Grid', '响应式'],
      image: asset('images/project-hongloumeng.jpg'),
      link: 'https://wang0542.github.io/assignment1/',
      repo: 'https://github.com/wang0542/assignment1',
    },
    {
      title: '王国娟 · 个人网站',
      description:
        '从零搭建的个人主页，含「关于我 / 照片墙 / 随笔 / 作品」四个板块，内置 2 张自制摄影图与 2 篇原创随笔。原生 HTML / CSS / JS 零框架，结构、样式、逻辑三层拆分，用 history.pushState 与 hashchange 同步地址栏，刷新停留在当前页。',
      tech: ['个人品牌', '零框架', '路由同步', '照片墙'],
      image: asset('images/project-personal-site.jpg'),
      link: 'https://wang0542.github.io/assignment2/',
      repo: 'https://github.com/wang0542/assignment2',
    },
  ],

  // 书架 → 影集作品（39 张照片，按顺序对应 public/images/gallery/01.jpg ~ 39.jpg）
  gallery: {
    intro: '镜头里的日常：西大的四季、路上的光、朋友和家人，还有那只总在脚边的灰猫。点开任意一张可以放大翻看。',
    photos: Array.from({ length: 39 }, (_, i) => asset(`images/gallery/${String(i + 1).padStart(2, '0')}.jpg`)),
  },

  // 相框 → 简历（把 PDF 放进 /public 并填写路径，就会显示下载按钮；留空则隐藏）
  resume: {
    url: '',
    highlights: [
      '西北大学新闻传播学院 · 网络与新媒体（智能传播）在读',
      '2024.09 – 2026.09 · 中国人民解放军 31670 部队｜战士兼医疗救护员',
      '2026.12 · 个人网站 guoguo-site 上线，完成四个页面',
      '2026 · GitHub 账号 wang0542，多个仓库用于项目版本管理',
      '2026 · 完成 4 个可在线打开的新媒体 / 交互设计课程作品',
    ],
  },

  // 手机 → 联系方式（留空的项会自动隐藏）
  contact: {
    email: '1780206775@qq.com',
    github: 'https://github.com/wang0542',
    linkedin: '',
    x: '',
  },
};

export default config;
