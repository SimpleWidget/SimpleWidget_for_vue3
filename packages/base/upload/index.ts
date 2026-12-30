import SUpload from './upload.vue';
import type { App } from 'vue';

SUpload.install = function (app: App) {
  app.component('SUpload', SUpload);
};

export { SUpload };
