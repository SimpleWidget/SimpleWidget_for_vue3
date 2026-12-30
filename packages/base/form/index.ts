import SForm from './form.vue';
import type { App } from 'vue';

SForm.install = function (app: App) {
  app.component('SForm', SForm);
};

export { SForm };
