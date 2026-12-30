import SOption from './option.vue';
import type { App } from 'vue';

SOption.install = function (app: App) {
  app.component('SOption', SOption);
};

export { SOption };
