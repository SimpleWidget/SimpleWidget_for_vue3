import SCheckboxGroup from './checkbox-group.vue';
import type { App } from 'vue';

SCheckboxGroup.install = function (app: App) {
  app.component('SCheckboxGroup', SCheckboxGroup);
};

export { SCheckboxGroup };
