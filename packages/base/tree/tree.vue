<script lang="ts" setup>
import { ref, computed, watch, onMounted, provide } from 'vue';
import TreeNode from '../tree-node/tree-node.vue';
import { getNodeKey, collectNodeKeys, collectExpandableKeys } from './types';
import type { TreeNodeData } from './types';

export interface TreeProps {
  /** 树数据 */
  data?: TreeNodeData[];
  /** 是否展示复选框 */
  showCheckbox?: boolean;
  /** 是否默认展开全部节点 */
  defaultExpandAll?: boolean;
  /** 勾选的节点标识(受控) */
  checkedKeys?: string[];
  /** 默认勾选的节点标识(非受控) */
  defaultCheckedKeys?: string[];
  /** 展开的节点标识(受控) */
  expandedKeys?: string[];
  /** 默认展开的节点标识(非受控) */
  defaultExpandedKeys?: string[];
}

const props = withDefaults(defineProps<TreeProps>(), {
  data: () => [],
  showCheckbox: false,
  defaultExpandAll: false,
});

const emit = defineEmits<{
  (e: 'select', node: TreeNodeData): void;
  (e: 'toggle', key: string, expanded: boolean): void;
  (e: 'check', node: TreeNodeData, checked: boolean): void;
  (e: 'update:checkedKeys', value: string[]): void;
  (e: 'update:expandedKeys', value: string[]): void;
}>();

const expandedKeys = ref<string[]>([...(props.expandedKeys ?? props.defaultExpandedKeys ?? [])]);
const checkedKeys = ref<string[]>([...(props.checkedKeys ?? props.defaultCheckedKeys ?? [])]);

// 受控属性变化时同步内部状态
watch(
  () => props.expandedKeys,
  (val) => {
    if (val) {
      expandedKeys.value = [...val];
    }
  },
);

watch(
  () => props.checkedKeys,
  (val) => {
    if (val) {
      checkedKeys.value = [...val];
    }
  },
);

/** 展开 / 收起 */
const toggleExpand = (key: string) => {
  const index = expandedKeys.value.indexOf(key);
  const expanded = index === -1;
  if (expanded) {
    expandedKeys.value = [...expandedKeys.value, key];
  } else {
    expandedKeys.value = expandedKeys.value.filter((item) => item !== key);
  }
  emit('update:expandedKeys', expandedKeys.value);
  emit('toggle', key, expanded);
};

/** 点击节点文案 */
const handleSelect = (node: TreeNodeData) => {
  emit('select', node);
};

/** 勾选 / 取消勾选, 父子联动 */
const handleCheck = (node: TreeNodeData, checked: boolean) => {
  if (node.disabled) return;
  const next = new Set(checkedKeys.value);
  const keys = collectNodeKeys(node);
  keys.forEach((key) => {
    if (checked) {
      next.add(key);
    } else {
      next.delete(key);
    }
  });
  checkedKeys.value = Array.from(next);
  emit('update:checkedKeys', checkedKeys.value);
  emit('check', node, checked);
};

/** 节点是否完全勾选 */
const isChecked = (node: TreeNodeData): boolean => {
  const descendants = collectNodeKeys(node).slice(1);
  if (descendants.length === 0) {
    return checkedKeys.value.includes(getNodeKey(node));
  }
  return descendants.every((key) => checkedKeys.value.includes(key));
};

/** 节点是否处于半选状态 */
const isIndeterminate = (node: TreeNodeData): boolean => {
  if (isChecked(node)) return false;
  return collectNodeKeys(node).some((key) => checkedKeys.value.includes(key));
};

const showCheckbox = computed(() => props.showCheckbox);

// defaultExpandAll: 展开所有拥有子节点的节点
const applyExpandAll = () => {
  expandedKeys.value = collectExpandableKeys(props.data);
};

onMounted(() => {
  if (props.defaultExpandAll) {
    applyExpandAll();
  }
});

watch(
  () => props.defaultExpandAll,
  (val) => {
    if (val) {
      applyExpandAll();
    }
  },
);

provide('tree', {
  showCheckbox,
  expandedKeys,
  checkedKeys,
  toggleExpand,
  handleSelect,
  handleCheck,
  isChecked,
  isIndeterminate,
});
</script>

<template>
  <div class="sw-tree">
    <TreeNode
      v-for="node in data"
      :key="getNodeKey(node)"
      :label="node.label"
      :node-key="node.nodeKey"
      :children="node.children"
      :disabled="node.disabled"
    />
    <slot />
  </div>
</template>

<style lang="scss" scoped>
@import '../../theme/tree.scss';
</style>
