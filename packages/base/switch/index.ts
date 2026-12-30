import SSwitch from './switch.vue';
import type { App } from 'vue';

SSwitch.install = function (app: App) {
  app.component('SSwitch', SSwitch);
};

export { SSwitch };
