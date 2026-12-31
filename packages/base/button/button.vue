<!--
 * @Author: Coan
 * @Date: 2022-10-05 16:27:23
 * @LastEditors: Coan
 * @LastEditTime: 2022-10-07 17:03:50
 * @FilePath: /SimpleWidget_for_vue3/packages/base/button/button.vue
 * @Description:
-->

<template>
  <button class="sw-button" :class="classes" :type="nativeType" :disabled="disabled || loading" @click="handleClick">
    <span v-if="loading" class="sw-button__loading" />
    <slot />
  </button>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
// 按钮类型
export type ButtonType = 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'text';
// 尺寸统一使用 theme 中的命名: large / middle / small / mini
export type ButtonSize = 'middle' | 'large' | 'small' | 'mini';
export type ButtonNativeType = 'button' | 'submit' | 'reset';
export interface ButtonProps {
  type?: ButtonType;
  size?: ButtonSize;
  nativeType?: ButtonNativeType;
  loading?: boolean;
  disabled?: boolean;
}
// withDefaults 使用类型声明时的默认 props 值
const props = withDefaults(defineProps<ButtonProps>(), {
  nativeType: 'button',
});

// 显式声明 click 事件，与 Vue 2 和 React 的 API 面保持一致。
// 载荷是原始的鼠标事件对象。
const emit = defineEmits<{
  (e: 'click', event: MouseEvent): void;
}>();

const handleClick = (event: MouseEvent) => {
  emit('click', event);
};

const classes = computed(() => {
  return [
    props.type ? `sw-button-${props.type}` : '',
    props.size ? `sw-button-${props.size}` : '',
    {
      'sw-button-disabled': props.disabled,
      'sw-button-loading': props.loading,
    },
  ];
});
</script>

<style lang="scss" scoped>
@import '../../theme/button.scss';
</style>
