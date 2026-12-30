import SProgress from './progress.vue';
import type { App } from 'vue';

SProgress.install = function (app: App) {
  app.component('SProgress', SProgress);
};

export { SProgress };
