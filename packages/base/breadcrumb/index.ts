import SBreadcrumb from './breadcrumb.vue';
import type { App } from 'vue';

SBreadcrumb.install = function (app: App) {
  app.component('SBreadcrumb', SBreadcrumb);
};

export { SBreadcrumb };
