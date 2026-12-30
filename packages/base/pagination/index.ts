import SPagination from './pagination.vue';
import type { App } from 'vue';

SPagination.install = function (app: App) {
  app.component('SPagination', SPagination);
};

export { SPagination };
