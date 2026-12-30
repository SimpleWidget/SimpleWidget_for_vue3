import STree from './tree.vue';
import type { App } from 'vue';

STree.install = function (app: App) {
  app.component('STree', STree);
};

export { STree };
