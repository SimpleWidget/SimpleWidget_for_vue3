import SSpace from './space.vue';
import type { App } from 'vue';

SSpace.install = function (app: App) {
  app.component('SSpace', SSpace);
};

export { SSpace };
