import SCountDown from './count-down.vue';
import type { App } from 'vue';

SCountDown.install = function (app: App) {
  app.component('SCountDown', SCountDown);
};

export { SCountDown };
