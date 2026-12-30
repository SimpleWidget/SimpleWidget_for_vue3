<script lang="ts" setup>
import { inject, computed, onMounted, onBeforeUnmount } from 'vue';

export interface OptionProps {
  value?: string | number;
  label?: string;
  disabled?: boolean;
}

const props = withDefaults(defineProps<OptionProps>(), {
  disabled: false,
});

const parentInject = inject<
  | {
      props: { modelValue?: string | number; disabled?: boolean; filterable?: boolean };
      visible: { value: boolean };
      filterText: { value: string };
      selectedLabel: { value: string };
      handleOptionClick: (value: string | number, label: string) => void;
      registerOption?: (option: { value: string | number; label: string; disabled: boolean }) => () => void;
    }
  | undefined
>('select', undefined);

const isActive = computed(() => parentInject?.props.modelValue === props.value);
const isDisabled = computed(() => props.disabled || !!parentInject?.props.disabled);

const displayLabel = computed(() => {
  return props.label || props.value?.toString() || '';
});

const isFiltered = computed(() => {
  if (!parentInject?.filterText.value) return true;
  return displayLabel.value.toLowerCase().includes(parentInject.filterText.value.toLowerCase());
});

// 注册到父级 Select, 用于回车选中第一个可用项
let unregister: (() => void) | undefined;
onMounted(() => {
  if (parentInject?.registerOption) {
    unregister = parentInject.registerOption({
      value: props.value ?? '',
      label: displayLabel.value,
      disabled: isDisabled.value,
    });
  }
});

onBeforeUnmount(() => {
  unregister?.();
});

function handleClick() {
  if (isDisabled.value) return;
  parentInject?.handleOptionClick(props.value ?? '', displayLabel.value);
}
</script>

<template>
  <div
    v-if="isFiltered"
    class="sw-option"
    :class="{
      'sw-option--active': isActive,
      'sw-option--disabled': isDisabled,
    }"
    @click="handleClick"
  >
    <slot>{{ displayLabel }}</slot>
  </div>
</template>

<style lang="scss" scoped>
@import '../../theme/option.scss';
</style>
