<script lang="ts" setup>
import { computed } from 'vue';
import { safeUrl } from '../../utils/url';

export interface BreadcrumbItemProps {
  to?: string;
}

const props = defineProps<BreadcrumbItemProps>();

/** 过滤掉 javascript: 之类的链接 */
const linkTo = computed(() => safeUrl(props.to));
</script>

<template>
  <div class="sw-breadcrumb__item">
    <a v-if="linkTo" class="sw-breadcrumb__link" :href="linkTo">
      <slot />
    </a>
    <slot v-else />
    <span v-if="!$slots.separator" class="sw-breadcrumb__separator">/</span>
    <slot v-else name="separator" />
  </div>
</template>

<style lang="scss" scoped>
@import '../../theme/breadcrumb.scss';
</style>
