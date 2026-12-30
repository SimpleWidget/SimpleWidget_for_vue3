import SMenu from './menu.vue';
import type { App } from 'vue';

SMenu.install = function (app: App) {
  app.component('SMenu', SMenu);
};

export { SMenu };
