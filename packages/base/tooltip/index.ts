import STooltip from './tooltip.vue';
import type { App } from 'vue';

STooltip.install = function (app: App) {
  app.component('STooltip', STooltip);
};

export { STooltip };
