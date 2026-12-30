<script lang="ts" setup>
import { inject, computed, ref } from 'vue';

export type StepsStatus = 'wait' | 'active' | 'finish' | 'error';

export interface StepsItemProps {
  title: string;
  description?: string;
  /** 显式指定状态; 不传时根据 Steps 的 current 自动推导 */
  status?: StepsStatus;
}

const props = withDefaults(defineProps<StepsItemProps>(), {
  description: '',
  status: undefined,
});

const steps = inject<{
  current: { value: number };
  registerItem: (id: number) => number;
  getItemIndex: (id: number) => number;
}>('steps', { current: { value: 1 }, registerItem: () => 0, getItemIndex: () => 0 });

const instanceId = ref(Math.random());
const index = computed(() => steps.getItemIndex(instanceId.value));

// 在 setup 阶段登记序号, 保证首次渲染就能拿到正确的 index
steps.registerItem(instanceId.value);

/**
 * 状态推导规则:
 * - 显式传入 status 时以 status 为准;
 * - 否则按照 Steps 的 current 推导:
 *   current 为从 1 开始的序号, 序号小于 current 的步骤为已完成(finish),
 *   等于 current 的步骤为进行中(active), 大于 current 的步骤为等待中(wait)。
 */
const status = computed<StepsStatus>(() => {
  if (props.status) {
    return props.status;
  }
  const current = steps.current.value;
  const position = index.value + 1;
  if (position < current) return 'finish';
  if (position === current) return 'active';
  return 'wait';
});
</script>

<template>
  <div class="sw-steps__item">
    <div class="sw-steps__dot" :class="[`sw-steps__dot--${status}`]">
      <span v-if="status === 'wait'">{{ index + 1 }}</span>
      <span v-else-if="status === 'finish'">✓</span>
      <span v-else-if="status === 'error'">✕</span>
      <span v-else>{{ index + 1 }}</span>
    </div>
    <div class="sw-steps__content">
      <div class="sw-steps__title">{{ title }}</div>
      <div v-if="description" class="sw-steps__description">{{ description }}</div>
    </div>
    <div v-if="!$slots.default" class="sw-steps__line" :class="[`sw-steps__line--${status}`]" />
    <slot />
  </div>
</template>

<style lang="scss" scoped>
@import '../../theme/steps.scss';
</style>
