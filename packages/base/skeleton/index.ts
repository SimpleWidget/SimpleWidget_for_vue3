import SSkeleton from './skeleton.vue';
import type { App } from 'vue';

SSkeleton.install = function (app: App) {
  app.component('SSkeleton', SSkeleton);
};

export { SSkeleton };
