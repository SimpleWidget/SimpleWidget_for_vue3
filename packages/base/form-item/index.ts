import SFormItem from './form-item.vue';
import type { App } from 'vue';

SFormItem.install = function (app: App) {
  app.component('SFormItem', SFormItem);
};

export { SFormItem };
