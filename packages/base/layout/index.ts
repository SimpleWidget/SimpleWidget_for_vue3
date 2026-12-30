import SLayout from './layout.vue';
import type { App } from 'vue';

SLayout.install = function (app: App) {
  app.component('SLayout', SLayout);
};

export { SLayout };
