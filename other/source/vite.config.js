import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig(({ command }) => ({
  plugins: [react()],
  // 构建用相对路径（./），站点放在 GitHub Pages 的 /assignment5/ 或任何子路径下都能用；
  // 本地开发（npm run dev）仍从根路径 / 启动。
  base: command === 'build' ? './' : '/',
  build: {
    // 构建产物直接输出到仓库根目录：index.html、assets/、images/、room.glb
    // （作业要求的网站结构：仓库根就是网站根）
    outDir: '../../',
    emptyOutDir: false,
    // public/ 由 scripts/copy-public.mjs 负责复制到仓库根
    copyPublicDir: false,
    assetsDir: 'assets',
    chunkSizeWarningLimit: 1100,
  },
}));
