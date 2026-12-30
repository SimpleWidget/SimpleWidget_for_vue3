import SDatePicker from './date-picker.vue';
import type { App } from 'vue';

SDatePicker.install = function (app: App) {
  app.component('SDatePicker', SDatePicker);
};

export { SDatePicker };
