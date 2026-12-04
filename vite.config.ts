import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  root: 'src/web',
  plugins: [react()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: { outDir: '../../build/dist', emptyOutDir: true },
  // 本地开发直接连线上 API。前端自己的源码也放在 src/web/api/ 下，地址同样是 /api/ 开头：
  // 以 .ts、.tsx 结尾的是源码，不转发，留给 Vite 自己给
  server: {
    proxy: {
      '/api': {
        target: 'https://clip.liuhetian.life',
        changeOrigin: true,
        bypass: (req) => (/\.tsx?$/.test(req.url!.split('?')[0]) ? req.url : undefined),
      },
    },
  },
});
