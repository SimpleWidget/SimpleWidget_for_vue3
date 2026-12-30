<script lang="ts" setup>
import { ref, watch, provide } from 'vue';

export interface MenuProps {
  mode?: 'horizontal' | 'vertical';
  defaultActive?: string;
}

const props = withDefaults(defineProps<MenuProps>(), {
  mode: 'vertical',
  defaultActive: '',
});

const emit = defineEmits<{
  (e: 'select', index: string): void;
}>();

/** 当前高亮的菜单项 index, 由 handleSelect 更新 */
const activeIndex = ref<string>(props.defaultActive);

// defaultActive 变化时重新同步高亮项
watch(
  () => props.defaultActive,
  (val) => {
    activeIndex.value = val;
  },
);

const handleSelect = (index: string) => {
  activeIndex.value = index;
  emit('select', index);
};

provide('menu', {
  mode: props.mode,
  activeIndex,
  handleSelect,
});
</script>

<template>
  <div class="sw-menu" :class="[`sw-menu--${mode}`]">
    <slot />
  </div>
</template>

<style lang="scss" scoped>
@import '../../theme/menu.scss';
</style>
