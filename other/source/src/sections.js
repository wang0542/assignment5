// 每个板块对应房间里一个可点击的物体。
// `view` 是点开后镜头飞过去的位置。

export const OVERVIEW = {
  position: [4.4, 3.5, 4.8],
  target: [-0.5, 1.0, -1.0],
};

export const SECTIONS = [
  {
    id: 'projects',
    label: '作品集',
    object: '笔记本电脑',
    view: { position: [-0.15, 1.66, -1.9], target: [-0.25, 0.92, -2.62] },
  },
  {
    id: 'gallery',
    label: '影集',
    object: '书架',
    view: { position: [-0.4, 1.55, -0.5], target: [-2.7, 1.1, -1.25] },
  },
  {
    id: 'about',
    label: '关于我',
    object: '坐着的灰猫',
    view: { position: [2.55, 1.15, 0.05], target: [1.25, 0.22, -0.85] },
  },
  {
    id: 'resume',
    label: '简历',
    object: '相框',
    view: { position: [0.1, 1.85, -1.05], target: [0.1, 1.85, -2.98] },
  },
  {
    id: 'contact',
    label: '联系我',
    object: '手机',
    view: { position: [0.58, 1.16, -1.92], target: [0.5, 0.8, -2.32] },
  },
];

export const sectionById = (id) => SECTIONS.find((s) => s.id === id);
