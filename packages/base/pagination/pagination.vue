<script lang="ts" setup>
import { computed, ref, watch } from 'vue';

export interface PaginationProps {
  /** 数据总数 */
  total: number;
  /** 当前页码(受控) */
  current?: number;
  /** 每页条数 */
  pageSize?: number;
  /** 可选的每页条数, 为空数组时不渲染分页尺寸选择器 */
  pageSelect?: number[];
  /** 是否展示跳转到指定页 */
  showJumpSearch?: boolean;
}

const props = withDefaults(defineProps<PaginationProps>(), {
  current: 1,
  pageSize: 10,
  pageSelect: () => [],
  showJumpSearch: false,
});

const emit = defineEmits<{
  (e: 'update:current', value: number): void;
  (e: 'change', value: number): void;
  (e: 'update:pageSize', value: number): void;
  (e: 'sizeChange', value: number): void;
}>();

const currentPage = ref(props.current);

watch(
  () => props.current,
  (val) => {
    currentPage.value = val;
  },
);

const totalPages = computed(() => {
  if (!props.pageSize || props.pageSize <= 0) return 0;
  return Math.ceil(props.total / props.pageSize);
});

const pages = computed(() => {
  const result: number[] = [];
  for (let i = 1; i <= totalPages.value; i++) {
    result.push(i);
  }
  return result;
});

/** 只有合法的整数页码才会生效, 避免 parseInt('') 产生 NaN */
const isValidPage = (page: number): boolean => {
  return Number.isFinite(page) && Number.isInteger(page);
};

const handleClick = (page: number) => {
  if (!isValidPage(page)) return;
  if (page < 1 || page > totalPages.value) return;
  currentPage.value = page;
  emit('update:current', page);
  emit('change', page);
};

const handlePrev = () => {
  if (currentPage.value > 1) {
    handleClick(currentPage.value - 1);
  }
};

const handleNext = () => {
  if (currentPage.value < totalPages.value) {
    handleClick(currentPage.value + 1);
  }
};

const handleJumpEnter = (e: KeyboardEvent) => {
  const target = e.target as HTMLInputElement;
  const page = parseInt(target.value, 10);
  if (!isValidPage(page)) {
    // 输入非法时重置, 不改变当前页码
    target.value = '';
    return;
  }
  handleClick(page);
};

/** 切换每页条数 */
const handleSizeChange = (e: Event) => {
  const target = e.target as HTMLSelectElement;
  const size = parseInt(target.value, 10);
  if (!isValidPage(size) || size <= 0) return;
  emit('update:pageSize', size);
  emit('sizeChange', size);
  // 每页条数变化后当前页码可能越界, 回到最后一页
  const maxPage = Math.ceil(props.total / size);
  if (currentPage.value > maxPage && maxPage > 0) {
    handleClick(maxPage);
  }
};

/** 当前选中的每页条数 */
const currentPageSize = computed(() => {
  if (props.pageSelect.includes(props.pageSize)) return props.pageSize;
  return props.pageSelect[0];
});
</script>

<template>
  <div class="sw-pagination">
    <button class="sw-pagination__button" :disabled="currentPage <= 1" @click="handlePrev">‹</button>

    <div class="sw-pagination__pages">
      <div
        v-for="page in pages"
        :key="page"
        :class="['sw-pagination__item', { 'sw-pagination__item--active': currentPage === page }]"
        @click="handleClick(page)"
      >
        {{ page }}
      </div>
    </div>

    <button class="sw-pagination__button" :disabled="currentPage >= totalPages" @click="handleNext">›</button>

    <span v-if="pageSelect.length" class="sw-pagination__total">共 {{ total }} 条</span>

    <select v-if="pageSelect.length" class="sw-pagination__size" :value="currentPageSize" @change="handleSizeChange">
      <option v-for="size in pageSelect" :key="size" :value="size">{{ size }} 条/页</option>
    </select>

    <input v-if="showJumpSearch" type="number" class="sw-pagination__jump" placeholder="跳转" @keyup.enter="handleJumpEnter" />
  </div>
</template>

<style lang="scss" scoped>
@import '../../theme/pagination.scss';
</style>
