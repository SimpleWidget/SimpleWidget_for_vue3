/*
 * @Author: Klein
 * @Date: 2024-04-08 23:47:53
 * @LastEditors: Klein
 * @LastEditTime: 2024-04-09 00:18:27
 * @FilePath: /SimpleWidget_for_vue3/eslint.config.js
 * @Description: ESLint 9 flat config
 */
import js from '@eslint/js';
import tsParser from '@typescript-eslint/parser';
import vuePlugin from 'eslint-plugin-vue';
import prettierPlugin from 'eslint-plugin-prettier';
import prettierConfig from 'eslint-config-prettier';
import globals from 'globals';

export default [
  {
    ignores: [
      '**/node_modules/**',
      '**/dist/**',
      '**/public/**',
      '**/.husky/**',
      '**/coverage/**',
      '**/*.min.js',
      'pnpm-lock.yaml',
    ],
  },

  js.configs.recommended,

  ...vuePlugin.configs['flat/recommended'],

  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts}'],
    languageOptions: {
      parser: tsParser,
    },
  },

  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts,vue}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.node,
      },
      parserOptions: {
        parser: tsParser,
        extraFileExtensions: ['.vue'],
      },
    },
    plugins: {
      prettier: prettierPlugin,
    },
    rules: {
      // 解决 ESLint 和 Prettier 的 switch/case 缩进冲突
      indent: ['error', 2, { SwitchCase: 1 }],
      // 类型相关的检查交给 vue-tsc
      'no-unused-vars': 'off',
      'no-undef': 'off',
      // vite 打包时自动去除 console 和 debugger, 所以这里直接关掉检查
      'no-console': 'off',
      'no-debugger': 'off',
      // 允许 catch 空着
      'no-empty': ['error', { allowEmptyCatch: true }],
      // 组件名需要多个单词组成的规则
      'vue/multi-word-component-names': 'off',
      // 可选属性不强制设置默认值
      'vue/require-default-prop': 'off',
      'vue/no-v-html': 'error',
      'prettier/prettier': 'error',
    },
  },

  {
    files: ['**/*.vue'],
    languageOptions: {
      parserOptions: {
        parser: tsParser,
        extraFileExtensions: ['.vue'],
      },
    },
  },

  {
    files: ['scripts/**/*.js', '*.config.js', '*.config.ts'],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
  },

  prettierConfig,
];
