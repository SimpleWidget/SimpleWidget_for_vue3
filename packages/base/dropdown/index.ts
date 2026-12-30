import SDropdown from './dropdown.vue';
import type { App } from 'vue';

SDropdown.install = function (app: App) {
  app.component('SDropdown', SDropdown);
};

export { SDropdown };
