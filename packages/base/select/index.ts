import SSelect from './select.vue';
import type { App } from 'vue';

SSelect.install = function (app: App) {
  app.component('SSelect', SSelect);
};

export { SSelect };
