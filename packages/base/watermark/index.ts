import SWatermark from './watermark.vue';
import type { App } from 'vue';

SWatermark.install = function (app: App) {
  app.component('SWatermark', SWatermark);
};

export { SWatermark };
