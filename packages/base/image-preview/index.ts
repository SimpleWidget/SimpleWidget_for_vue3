import SImagePreview from './image-preview.vue';
import type { App } from 'vue';

SImagePreview.install = function (app: App) {
  app.component('SImagePreview', SImagePreview);
};

export { SImagePreview };
