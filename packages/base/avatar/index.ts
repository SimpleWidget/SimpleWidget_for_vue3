import SAvatar from './avatar.vue';
import type { App } from 'vue';

SAvatar.install = function (app: App) {
  app.component('SAvatar', SAvatar);
};

export { SAvatar };
