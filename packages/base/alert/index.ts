import SAlert from './alert.vue';
import type { App } from 'vue';

SAlert.install = function (app: App) {
  app.component('SAlert', SAlert);
};

export { SAlert };
