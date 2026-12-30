import SCard from './card.vue';
import type { App } from 'vue';

SCard.install = function (app: App) {
  app.component('SCard', SCard);
};

export { SCard };
