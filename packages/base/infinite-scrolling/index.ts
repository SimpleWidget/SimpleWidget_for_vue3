import SInfiniteScrolling from './infinite-scrolling.vue';
import type { App } from 'vue';

SInfiniteScrolling.install = function (app: App) {
  app.component('SInfiniteScrolling', SInfiniteScrolling);
};

export { SInfiniteScrolling };
