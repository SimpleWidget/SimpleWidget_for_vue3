import SBadge from './badge.vue';
import type { App } from 'vue';

SBadge.install = function (app: App) {
  app.component('SBadge', SBadge);
};

export { SBadge };
