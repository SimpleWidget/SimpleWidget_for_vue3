import SRadioGroup from './radio-group.vue';
import type { App } from 'vue';

SRadioGroup.install = function (app: App) {
  app.component('SRadioGroup', SRadioGroup);
};

export { SRadioGroup };
