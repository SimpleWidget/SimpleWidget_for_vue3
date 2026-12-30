import STextarea from './textarea.vue';
import type { App } from 'vue';

STextarea.install = function (app: App) {
  app.component('STextarea', STextarea);
};

export { STextarea };
