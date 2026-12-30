import SImage from './image.vue';
import type { App } from 'vue';

SImage.install = function (app: App) {
  app.component('SImage', SImage);
};

export { SImage };
