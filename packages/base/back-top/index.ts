import SBackTop from './back-top.vue';
import type { App } from 'vue';

SBackTop.install = function (app: App) {
  app.component('SBackTop', SBackTop);
};

export { SBackTop };
