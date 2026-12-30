/*
 * @Author: Klein
 * @Date: 2024-04-08 22:49:37
 * @LastEditors: Klein
 * @LastEditTime: 2024-04-09 00:22:22
 * @FilePath: /SimpleWidget_for_vue3/vite.config.ts
 * @Description: 组件库构建配置(库产物)
 */
import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

const entry = fileURLToPath(new URL('./packages/index.ts', import.meta.url));

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  // 产物使用相对路径, 方便直接放在任意子目录下使用
  base: './',
  esbuild: {
    // VITE_DROP_CONSOLE=true 时移除 console / debugger
    drop: process.env.VITE_DROP_CONSOLE === 'true' ? ['console', 'debugger'] : [],
  },
  build: {
    rollupOptions: {
      input: { index: entry },
      // 非 lib 模式下 vite 默认会丢弃入口的导出, 这里必须显式保留
      preserveEntrySignatures: 'exports-only',
      // vue 作为 peerDependency, 不打进产物
      external: ['vue', '@vue/shared', '@vue/runtime-core', '@vue/runtime-dom'],
      output: [
        {
          format: 'es',
          dir: 'dist',
          entryFileNames: 'simplewidget.es.js',
          assetFileNames: '[name][extname]',
        },
        {
          format: 'umd',
          name: 'SimpleWidget',
          dir: 'dist',
          entryFileNames: 'simplewidget.umd.js',
          assetFileNames: '[name][extname]',
          exports: 'named',
          globals: {
            vue: 'Vue',
          },
        },
      ],
    },
    // 所有样式合并成一个 css, 保证 @font-face 只出现一次
    cssCodeSplit: false,
    // 图标字体必须以文件形式产出, 不能内联成 data uri
    assetsInlineLimit: 0,
    sourcemap: true,
    emptyOutDir: true,
  },
  // 组件库不需要 public 目录
  publicDir: false,
});
