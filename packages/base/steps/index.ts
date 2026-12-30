import SSteps from './steps.vue';
import type { App } from 'vue';

SSteps.install = function (app: App) {
  app.component('SSteps', SSteps);
};

export { SSteps };
