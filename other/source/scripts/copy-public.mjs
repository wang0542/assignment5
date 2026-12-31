// 把 public/ 里的静态文件（favicon.svg、room.glb、images/）复制到仓库根目录。
// 构建产物输出在仓库根（作业要求的网站结构），所以这一步要手动做，Vite 自带的 publicDir 拷贝不适用于 outDir 在根目录外的情况。
import { cpSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const publicDir = resolve(here, '../public');
const repoRoot = resolve(here, '../../..');

mkdirSync(repoRoot, { recursive: true });
cpSync(publicDir, repoRoot, { recursive: true });
console.log('public/ → 仓库根目录 复制完成');
