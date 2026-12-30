import SMenuItem from './menu-item.vue';
import type { App } from 'vue';

SMenuItem.install = function (app: App) {
  app.component('SMenuItem', SMenuItem);
};

export { SMenuItem };
