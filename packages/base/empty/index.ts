import SEmpty from './empty.vue';
import type { App } from 'vue';

SEmpty.install = function (app: App) {
  app.component('SEmpty', SEmpty);
};

export { SEmpty };
