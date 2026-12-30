<script lang="ts" setup>
import { computed, ref, watch, onBeforeUnmount } from 'vue';

export interface SliderProps {
  modelValue?: number;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  showInput?: boolean;
}

const props = withDefaults(defineProps<SliderProps>(), {
  modelValue: 0,
  min: 0,
  max: 100,
  step: 1,
  disabled: false,
  showInput: false,
});

const emit = defineEmits<{
  (e: 'update:modelValue', value: number): void;
  (e: 'change', value: number): void;
}>();

const trackRef = ref<HTMLElement | null>(null);
const dragging = ref(false);

/**
 * 内部值: 拖拽过程中即使父组件没有同步 modelValue, 滑块也能跟手,
 * 父组件更新 modelValue 时再同步回来。
 */
const currentValue = ref(props.modelValue);

watch(
  () => props.modelValue,
  (val) => {
    currentValue.value = val;
  },
);

const percentage = computed(() => {
  const range = props.max - props.min;
  if (range <= 0) return 0;
  const value = Math.min(Math.max(currentValue.value, props.min), props.max);
  return ((value - props.min) / range) * 100;
});

const classes = computed(() => ({
  'sw-slider--disabled': props.disabled,
  'sw-slider--dragging': dragging.value,
}));

/** 浏览器是否支持 PointerEvent, 不支持时退化为 mouse / touch 事件 */
const supportsPointerEvent = typeof window !== 'undefined' && typeof (window as any).PointerEvent !== 'undefined';

/** 将数值限制在 [min, max] 并对齐到 step */
const alignToStep = (value: number): number => {
  const { min, max, step } = props;
  if (!Number.isFinite(value)) return currentValue.value;
  let result = Math.min(Math.max(value, min), max);
  if (step > 0) {
    const steps = Math.round((result - min) / step);
    result = min + steps * step;
    result = Math.min(Math.max(result, min), max);
  }
  // 消除浮点误差
  return Math.round(result * 1000) / 1000;
};

/** 触发值更新 */
const updateValue = (value: number) => {
  const next = alignToStep(value);
  if (next === currentValue.value) return;
  currentValue.value = next;
  emit('update:modelValue', next);
  emit('change', next);
};

/** 根据轨道上的横坐标换算数值 */
const valueFromPosition = (clientX: number): number => {
  const track = trackRef.value;
  if (!track) return currentValue.value;
  const rect = track.getBoundingClientRect();
  if (!rect.width) return currentValue.value;
  const ratio = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
  return props.min + ratio * (props.max - props.min);
};

let removeListeners: (() => void) | null = null;

const stopDrag = () => {
  dragging.value = false;
  if (removeListeners) {
    removeListeners();
    removeListeners = null;
  }
};

/** 统一的拖拽启动逻辑 */
const startDrag = (clientX: number) => {
  if (props.disabled) return;
  dragging.value = true;
  updateValue(valueFromPosition(clientX));
};

const handlePointerDown = (e: PointerEvent) => {
  if (props.disabled) return;
  e.preventDefault();
  startDrag(e.clientX);

  const onMove = (ev: PointerEvent) => updateValue(valueFromPosition(ev.clientX));
  const onUp = () => stopDrag();
  document.addEventListener('pointermove', onMove);
  document.addEventListener('pointerup', onUp);
  document.addEventListener('pointercancel', onUp);
  removeListeners = () => {
    document.removeEventListener('pointermove', onMove);
    document.removeEventListener('pointerup', onUp);
    document.removeEventListener('pointercancel', onUp);
  };
};

const handleMouseDown = (e: MouseEvent) => {
  if (props.disabled) return;
  e.preventDefault();
  startDrag(e.clientX);

  const onMove = (ev: MouseEvent) => updateValue(valueFromPosition(ev.clientX));
  const onUp = () => stopDrag();
  document.addEventListener('mousemove', onMove);
  document.addEventListener('mouseup', onUp);
  removeListeners = () => {
    document.removeEventListener('mousemove', onMove);
    document.removeEventListener('mouseup', onUp);
  };
};

const handleTouchStart = (e: TouchEvent) => {
  if (props.disabled) return;
  const touch = e.touches?.[0];
  if (!touch) return;
  e.preventDefault();
  startDrag(touch.clientX);

  const onMove = (ev: TouchEvent) => {
    const current = ev.touches?.[0];
    if (current) updateValue(valueFromPosition(current.clientX));
  };
  const onUp = () => stopDrag();
  document.addEventListener('touchmove', onMove);
  document.addEventListener('touchend', onUp);
  document.addEventListener('touchcancel', onUp);
  removeListeners = () => {
    document.removeEventListener('touchmove', onMove);
    document.removeEventListener('touchend', onUp);
    document.removeEventListener('touchcancel', onUp);
  };
};

function handleInput(e: Event) {
  const target = e.target as HTMLInputElement;
  const val = Number(target.value);
  updateValue(val);
}

/**
 * 滑块按下事件分发:
 * - 支持 PointerEvent 的浏览器统一走 pointerdown;
 * - 其余浏览器退化为 mousedown / touchstart。
 */
const handleThumbDown = (e: Event) => {
  if (props.disabled) return;
  if (supportsPointerEvent) {
    if (e.type === 'pointerdown') {
      handlePointerDown(e as PointerEvent);
    }
    return;
  }
  if (e.type === 'mousedown') {
    handleMouseDown(e as MouseEvent);
  } else if (e.type === 'touchstart') {
    handleTouchStart(e as TouchEvent);
  }
};

onBeforeUnmount(() => {
  stopDrag();
});
</script>

<template>
  <div class="sw-slider" :class="classes">
    <div ref="trackRef" class="sw-slider__track">
      <div class="sw-slider__fill" :style="{ width: percentage + '%' }" />
      <div
        class="sw-slider__thumb"
        role="slider"
        :aria-valuemin="min"
        :aria-valuemax="max"
        :aria-valuenow="currentValue"
        :aria-disabled="disabled"
        :style="{ left: percentage + '%' }"
        @pointerdown="handleThumbDown"
        @mousedown="handleThumbDown"
        @touchstart="handleThumbDown"
      />
    </div>
    <input
      v-if="showInput"
      type="number"
      class="sw-slider__input"
      :value="currentValue"
      :min="min"
      :max="max"
      :step="step"
      :disabled="disabled"
      @input="handleInput"
    />
  </div>
</template>

<style lang="scss" scoped>
@import '../../theme/slider.scss';
</style>
