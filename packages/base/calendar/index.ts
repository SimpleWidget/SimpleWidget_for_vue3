import SCalendar from './calendar.vue';
import type { App } from 'vue';

SCalendar.install = function (app: App) {
  app.component('SCalendar', SCalendar);
};

export { SCalendar };
