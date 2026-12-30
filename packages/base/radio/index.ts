import SRadio from './radio.vue';
import type { App } from 'vue';

SRadio.install = function (app: App) {
  app.component('SRadio', SRadio);
};

export { SRadio };
