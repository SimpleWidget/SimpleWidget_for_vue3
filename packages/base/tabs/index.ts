import STabs from './tabs.vue';
import type { App } from 'vue';

STabs.install = function (app: App) {
  app.component('STabs', STabs);
};

export { STabs };
