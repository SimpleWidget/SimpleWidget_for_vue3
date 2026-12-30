import SLoading from './loading.vue';
import type { App } from 'vue';

SLoading.install = function (app: App) {
  app.component('SLoading', SLoading);
};

export { SLoading };
