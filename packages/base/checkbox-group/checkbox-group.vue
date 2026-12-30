<script lang="ts" setup>
import { provide, reactive, watch } from 'vue';

/** CheckboxGroup 中选中项的取值类型 */
export type CheckboxGroupValue = string | number;

export interface CheckboxGroupProps {
  modelValue?: CheckboxGroupValue[];
  disabled?: boolean;
}

const props = withDefaults(defineProps<CheckboxGroupProps>(), {
  modelValue: () => [],
  disabled: false,
});

const emit = defineEmits<{
  (e: 'update:modelValue', value: CheckboxGroupValue[]): void;
  (e: 'change', value: CheckboxGroupValue[]): void;
}>();

const state = reactive({
  modelValue: props.modelValue,
  disabled: props.disabled,
  setChange: (val: CheckboxGroupValue[]) => {
    state.modelValue = val;
    emit('update:modelValue', val);
    emit('change', val);
  },
});

watch(
  () => props.modelValue,
  (val) => {
    state.modelValue = val;
  },
);

watch(
  () => props.disabled,
  (val) => {
    state.disabled = val;
  },
);

provide('checkboxGroup', state);
</script>

<template>
  <div class="sw-checkbox-group">
    <slot />
  </div>
</template>

<style lang="scss" scoped>
@import '../../theme/checkbox.scss';
</style>
