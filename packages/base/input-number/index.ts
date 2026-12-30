import SInputNumber from './input-number.vue';
import type { App } from 'vue';

SInputNumber.install = function (app: App) {
  app.component('SInputNumber', SInputNumber);
};

export { SInputNumber };
