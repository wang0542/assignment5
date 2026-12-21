import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig(({ command }) => ({
  plugins: [react()],
  // 只有打包上线时才用 /assignment5/ 子路径；本地开发保持根路径，预览地址不变。
  base: command === 'build' ? '/assignment5/' : '/',
  // three.js is ~940 kB on its own; it is lazy-loaded, so the warning is noise.
  build: { chunkSizeWarningLimit: 1100 },
}));
