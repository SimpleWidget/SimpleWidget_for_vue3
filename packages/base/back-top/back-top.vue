<script lang="ts" setup>
import { ref, onMounted, onUnmounted } from 'vue';

export interface BackTopProps {
  target?: string;
  visibleHeight?: number;
  top?: number;
}

const props = withDefaults(defineProps<BackTopProps>(), {
  visibleHeight: 200,
  top: 0,
});

const visible = ref(false);

const handleScroll = () => {
  const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
  visible.value = scrollTop > props.visibleHeight;
};

const handleClick = () => {
  window.scrollTo({ top: props.top, behavior: 'smooth' });
};

onMounted(() => {
  document.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
  document.removeEventListener('scroll', handleScroll);
});
</script>

<template>
  <transition name="sw-back-top">
    <div v-show="visible" class="sw-back-top" @click="handleClick">
      <slot>↑</slot>
    </div>
  </transition>
</template>

<style lang="scss" scoped>
@import '../../theme/back-top.scss';
</style>
