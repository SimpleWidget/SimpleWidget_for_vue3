import STable from './table.vue';
import type { App } from 'vue';

STable.install = function (app: App) {
  app.component('STable', STable);
};

export { STable };
