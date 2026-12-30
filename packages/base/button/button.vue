<!--
 * @Author: Coan
 * @Date: 2022-10-05 16:27:23
 * @LastEditors: Coan
 * @LastEditTime: 2022-10-07 17:03:50
 * @FilePath: /SimpleWidget_for_vue3/packages/base/button/button.vue
 * @Description:
-->

<template>
  <button class="sw-button" :class="classes" :type="nativeType" :disabled="disabled || loading">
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
