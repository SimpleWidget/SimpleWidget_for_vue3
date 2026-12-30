<script lang="ts" setup>
import { computed } from 'vue';
import { safeUrl } from '../../utils/url';

export type LinkType = 'primary' | 'success' | 'warning' | 'danger' | 'info';
export type LinkUnderline = 'always' | 'hover' | 'never';

export interface LinkProps {
  type?: LinkType;
  underline?: LinkUnderline;
  disabled?: boolean;
  href?: string;
}

const props = withDefaults(defineProps<LinkProps>(), {
  type: 'primary',
  underline: 'hover',
  disabled: false,
});

/** 过滤掉 javascript: 之类的链接 */
const linkHref = computed(() => (props.disabled ? undefined : safeUrl(props.href)));

const classes = computed(() => [
  `sw-link--${props.type}`,
  `sw-link--underline-${props.underline}`,
  { 'sw-link--disabled': props.disabled },
]);
</script>

<template>
  <a class="sw-link" :class="classes" :href="linkHref">
    <slot />
  </a>
</template>

<style lang="scss" scoped>
@import '../../theme/link.scss';
</style>
