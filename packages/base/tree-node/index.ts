import STreeNode from './tree-node.vue';
import type { App } from 'vue';

STreeNode.install = function (app: App) {
  app.component('STreeNode', STreeNode);
};

export { STreeNode };
