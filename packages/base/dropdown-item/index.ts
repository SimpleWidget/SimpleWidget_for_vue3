import SDropdownItem from './dropdown-item.vue';
import type { App } from 'vue';

SDropdownItem.install = function (app: App) {
  app.component('SDropdownItem', SDropdownItem);
};

export { SDropdownItem };
