import SInput from './input.vue';
import type { App } from 'vue';

SInput.install = function (app: App) {
  app.component('SInput', SInput);
};

export { SInput };
