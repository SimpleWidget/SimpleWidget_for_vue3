import STag from './tag.vue';
import type { App } from 'vue';

STag.install = function (app: App) {
  app.component('STag', STag);
};

export { STag };
