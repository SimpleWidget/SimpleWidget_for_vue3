<script lang="ts" setup>
import { inject, computed, ref, watchEffect, useSlots } from 'vue';
import { getNodeKey } from '../tree/types';
import type { TreeNodeData } from '../tree/types';

export interface TreeNodeProps {
  /** 节点文案 */
  label: string;
  /** 节点唯一标识, 缺省时使用 label */
  nodeKey?: string | number;
  /** 子节点数据 */
  children?: TreeNodeData[];
  /** 是否禁用 */
  disabled?: boolean;
}

const props = withDefaults(defineProps<TreeNodeProps>(), {
  nodeKey: undefined,
  children: () => [],
  disabled: false,
});

const tree = inject<
  | {
      showCheckbox: { value: boolean };
      expandedKeys: { value: string[] };
      checkedKeys: { value: string[] };
      toggleExpand: (key: string) => void;
      handleSelect: (node: TreeNodeData) => void;
      handleCheck: (node: TreeNodeData, checked: boolean) => void;
      isChecked: (node: TreeNodeData) => boolean;
      isIndeterminate: (node: TreeNodeData) => boolean;
    }
  | undefined
>('tree', undefined);

/** 当前节点的数据结构, 用于与 Tree 交互 */
const node = computed<TreeNodeData>(() => ({
  label: props.label,
  nodeKey: props.nodeKey,
  children: props.children,
  disabled: props.disabled,
}));

/** 当前节点的唯一标识, 与 Tree 保持同一套规则 */
const key = computed(() => getNodeKey(node.value));

const slots = useSlots();

/** 子节点既可以来自 children 数据, 也可以来自默认插槽 */
const hasChildren = computed(() => props.children.length > 0 || !!slots.default);

const isExpanded = computed(() => {
  return tree?.expandedKeys.value.includes(key.value) ?? false;
});

const showCheckbox = computed(() => tree?.showCheckbox.value ?? false);

const isChecked = computed(() => {
  return tree?.isChecked(node.value) ?? false;
});

const isIndeterminate = computed(() => {
  return tree?.isIndeterminate(node.value) ?? false;
});

const isDisabled = computed(() => props.disabled);

const handleClick = () => {
  if (!props.disabled) {
    tree?.handleSelect(node.value);
  }
};

const handleToggle = (e: MouseEvent) => {
  e.stopPropagation();
  tree?.toggleExpand(key.value);
};

const handleCheck = (e: Event) => {
  e.stopPropagation();
  const target = e.target as HTMLInputElement;
  tree?.handleCheck(node.value, target.checked);
};

// 半选状态需要通过 DOM 属性设置
const checkboxRef = ref<HTMLInputElement | null>(null);
watchEffect(() => {
  if (checkboxRef.value) {
    checkboxRef.value.indeterminate = isIndeterminate.value;
  }
});
</script>

<template>
  <div class="sw-tree__node">
    <div class="sw-tree__node-content" @click="handleClick">
      <span v-if="hasChildren" class="sw-tree__arrow" :class="{ 'sw-tree__arrow--expanded': isExpanded }" @click="handleToggle">
        ▶
      </span>
      <span v-else class="sw-tree__arrow sw-tree__arrow--placeholder" />
      <input
        v-if="showCheckbox"
        ref="checkboxRef"
        type="checkbox"
        class="sw-tree__checkbox"
        :checked="isChecked"
        :disabled="isDisabled"
        @click.stop
        @change="handleCheck"
      />
      <span class="sw-tree__label">{{ label }}</span>
    </div>
    <div v-if="hasChildren && isExpanded" class="sw-tree__children">
      <TreeNode
        v-for="child in children"
        :key="getNodeKey(child)"
        :label="child.label"
        :node-key="child.nodeKey"
        :children="child.children"
        :disabled="child.disabled"
      />
      <slot />
    </div>
  </div>
</template>

<style lang="scss" scoped>
@import '../../theme/tree.scss';
</style>
