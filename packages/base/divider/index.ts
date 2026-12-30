import SDivider from './divider.vue';
import type { App } from 'vue';

SDivider.install = function (app: App) {
  app.component('SDivider', SDivider);
};

export { SDivider };
