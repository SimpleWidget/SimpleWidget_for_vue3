import SDialog from './dialog.vue';
import type { App } from 'vue';

SDialog.install = function (app: App) {
  app.component('SDialog', SDialog);
};

export { SDialog };
