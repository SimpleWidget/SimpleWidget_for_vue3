import SBreadcrumbItem from './breadcrumb-item.vue';
import type { App } from 'vue';

SBreadcrumbItem.install = function (app: App) {
  app.component('SBreadcrumbItem', SBreadcrumbItem);
};

export { SBreadcrumbItem };
