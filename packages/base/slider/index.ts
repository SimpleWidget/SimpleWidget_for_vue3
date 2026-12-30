import SSlider from './slider.vue';
import type { App } from 'vue';

SSlider.install = function (app: App) {
  app.component('SSlider', SSlider);
};

export { SSlider };
