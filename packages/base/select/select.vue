<script lang="ts" setup>
import { ref, provide, watch, computed, onMounted, onBeforeUnmount } from 'vue';

export interface OptionItem {
  value: string | number;
  label: string;
  disabled: boolean;
}

export interface SelectProps {
  modelValue?: string | number;
  placeholder?: string;
  disabled?: boolean;
  clearable?: boolean;
  filterable?: boolean;
  size?: 'large' | 'middle' | 'small' | 'mini';
}

const props = withDefaults(defineProps<SelectProps>(), {
  modelValue: '',
  placeholder: '请选择',
  disabled: false,
  clearable: false,
  filterable: false,
  size: 'middle',
});

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number): void;
  (e: 'change', value: string | number): void;
  (e: 'focus'): void;
  (e: 'blur'): void;
  (e: 'clear'): void;
  (e: 'visibleChange', visible: boolean): void;
}>();

const visible = ref(false);
const filterText = ref('');
const selectRef = ref<HTMLElement | null>(null);
const filterInputRef = ref<HTMLInputElement | null>(null);
const selectedLabel = ref('');

/** 已挂载的候选项, 用于回车选中第一个可用项 */
const optionList = ref<OptionItem[]>([]);

const registerOption = (option: OptionItem) => {
  optionList.value.push(option);
  return () => {
    const index = optionList.value.indexOf(option);
    if (index > -1) {
      optionList.value.splice(index, 1);
    }
  };
};

const handleOptionClick = (value: string | number, label: string) => {
  emit('update:modelValue', value);
  emit('change', value);
  selectedLabel.value = label;
  visible.value = false;
  filterText.value = '';
  emit('visibleChange', false);
};

provide('select', {
  props,
  visible,
  filterText,
  selectedLabel,
  handleOptionClick,
  registerOption,
});

const showClear = computed(() => props.clearable && props.modelValue !== '' && props.modelValue !== undefined && !props.disabled);

function toggle() {
  if (props.disabled) return;
  visible.value = !visible.value;
  emit('visibleChange', visible.value);
  if (visible.value) {
    // 打开后聚焦到筛选输入框
    if (props.filterable) {
      filterText.value = '';
      setTimeout(() => filterInputRef.value?.focus(), 0);
    }
  } else {
    filterText.value = '';
  }
}

function handleClear(e: Event) {
  e.stopPropagation();
  emit('update:modelValue', '');
  emit('clear');
  selectedLabel.value = '';
  filterText.value = '';
}

function handleClickOutside(e: MouseEvent) {
  if (selectRef.value && !selectRef.value.contains(e.target as Node)) {
    if (visible.value) {
      visible.value = false;
      emit('visibleChange', false);
    }
  }
}

/** 聚焦: 组件本身或内部筛选输入框获得焦点 */
function handleFocus() {
  emit('focus');
}

/** 失焦 */
function handleBlur() {
  emit('blur');
}

/** 筛选框内按下回车: 选中第一个匹配的可用项 */
function handleFilterEnter() {
  const keyword = filterText.value.trim().toLowerCase();
  const target = optionList.value.find((item) => !item.disabled && (!keyword || item.label.toLowerCase().includes(keyword)));
  if (target) {
    handleOptionClick(target.value, target.label);
  }
}

/** 筛选框内按下 esc: 关闭下拉并清空筛选 */
function handleFilterEscape() {
  visible.value = false;
  filterText.value = '';
  emit('visibleChange', false);
}

// modelValue 被外部置空时, 同步清空已选文案
watch(
  () => props.modelValue,
  (val) => {
    if (val === '' || val === undefined || val === null) {
      selectedLabel.value = '';
    }
  },
);

onMounted(() => {
  document.addEventListener('click', handleClickOutside);
});

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside);
});

/** 展示文案: 打开且可筛选时展示筛选词, 否则展示已选文案 / 原始值 */
const displayValue = computed(() => {
  if (visible.value && props.filterable) {
    return filterText.value;
  }
  if (selectedLabel.value) {
    return selectedLabel.value;
  }
  if (props.modelValue !== '' && props.modelValue !== undefined && props.modelValue !== null) {
    return String(props.modelValue);
  }
  return '';
});
</script>

<template>
  <div
    ref="selectRef"
    class="sw-select"
    :class="[`sw-select--${size}`, { 'sw-select--disabled': disabled, 'sw-select--open': visible }]"
  >
    <div class="sw-select__wrapper" :tabindex="disabled ? -1 : 0" @click="toggle" @focus="handleFocus" @blur="handleBlur">
      <span class="sw-select__value">
        <slot v-if="$slots.prefix" name="prefix" />
        <span v-if="!displayValue" class="sw-select__placeholder">
          {{ placeholder }}
        </span>
        <span v-else class="sw-select__label">{{ displayValue }}</span>
      </span>
      <span class="sw-select__suffix">
        <span v-if="showClear" class="sw-select__clear" @click="handleClear">
          <i class="sw-icon sw-icon-circle-close" />
        </span>
        <span v-else class="sw-select__arrow" :class="{ 'sw-select__arrow--open': visible }">
          <i class="sw-icon sw-icon-arrow-down" />
        </span>
      </span>
    </div>
    <transition name="sw-select">
      <div v-if="visible" class="sw-select__dropdown">
        <div v-if="filterable" class="sw-select__filter-wrapper" @click.stop>
          <input
            ref="filterInputRef"
            class="sw-select__filter"
            type="text"
            :value="filterText"
            :placeholder="placeholder"
            @input="filterText = ($event.target as HTMLInputElement).value"
            @focus="handleFocus"
            @blur="handleBlur"
            @keyup.enter="handleFilterEnter"
            @keyup.esc="handleFilterEscape"
          />
        </div>
        <slot />
      </div>
    </transition>
  </div>
</template>

<style lang="scss" scoped>
@import '../../theme/select.scss';
</style>
