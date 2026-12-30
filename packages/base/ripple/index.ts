import SRipple from './ripple.vue';
import type { App } from 'vue';

SRipple.install = function (app: App) {
  app.component('SRipple', SRipple);
};

export { SRipple };
