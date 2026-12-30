import SStepsItem from './steps-item.vue';
import type { App } from 'vue';

SStepsItem.install = function (app: App) {
  app.component('SStepsItem', SStepsItem);
};

export { SStepsItem };
