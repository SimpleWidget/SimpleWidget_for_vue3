<script lang="ts" setup>
import { ref } from 'vue';

export interface RippleItem {
  id: number;
  left: number;
  top: number;
  color: string;
}

export type FightingType = 'default' | 'primary' | 'success' | 'danger' | 'warning' | 'info';

export interface RippleProps {
  ripplesColor?: string;
  duration?: number;
  type?: FightingType;
  disabled?: boolean;
  startOpacity?: number;
  endOpacity?: number;
}

const props = withDefaults(defineProps<RippleProps>(), {
  ripplesColor: '',
  duration: 400,
  type: 'default',
  disabled: false,
  startOpacity: 0.6,
  endOpacity: 0,
});

const rippleRef = ref<HTMLElement>();
const ripples = ref<RippleItem[]>([]);
let seed = 0;

const COLOR_LIST: Record<string, string> = {
  default: '#f0f0f0',
  primary: '#2d5af1',
  success: '#52b35e',
  danger: '#ff0200',
  warning: '#fcc202',
  info: '#1d1d1f',
};

const handleClick = (evt: MouseEvent): void => {
  if (props.disabled) return;

  const ripplesColor = props.ripplesColor || COLOR_LIST[props.type || 'default'];

  const rect = (evt.currentTarget as HTMLElement).getBoundingClientRect();
  const x = evt.clientX - rect.left;
  const y = evt.clientY - rect.top;

  const id = ++seed;
  ripples.value.push({ id, left: x, top: y, color: ripplesColor });

  setTimeout(() => {
    ripples.value = ripples.value.filter((item) => item.id !== id);
  }, props.duration);
};
</script>

<template>
  <div ref="rippleRef" class="sw-ripple" @click="handleClick">
    <slot />
    <span
      v-for="ripple in ripples"
      :key="ripple.id"
      class="sw-ripple__animation"
      :style="{
        left: `${ripple.left}px`,
        top: `${ripple.top}px`,
        background: ripple.color,
        animationDuration: `${duration}ms`,
        '--sw-ripple-start-opacity': String(startOpacity),
        '--sw-ripple-end-opacity': String(endOpacity),
      }"
    />
  </div>
</template>

<style lang="scss" scoped>
@import '../../theme/ripple.scss';
</style>
