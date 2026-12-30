import SBox from './box.vue';
import type { App } from 'vue';

SBox.install = function (app: App) {
  app.component('SBox', SBox);
};

export { SBox };
