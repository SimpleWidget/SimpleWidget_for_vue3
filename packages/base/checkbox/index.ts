import SCheckbox from './checkbox.vue';
import type { App } from 'vue';

SCheckbox.install = function (app: App) {
  app.component('SCheckbox', SCheckbox);
};

export { SCheckbox };
