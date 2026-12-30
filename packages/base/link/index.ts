import SLink from './link.vue';
import type { App } from 'vue';

SLink.install = function (app: App) {
  app.component('SLink', SLink);
};

export { SLink };
