import STabsItem from './tabs-item.vue';
import type { App } from 'vue';

STabsItem.install = function (app: App) {
  app.component('STabsItem', STabsItem);
};

export { STabsItem };
