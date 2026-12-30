<script lang="ts" setup>
import { ref, onMounted, watch } from 'vue';

export interface WatermarkProps {
  /** 水印文案 */
  text?: string;
  /** 水印间距(px), 同时决定水印平铺的尺寸 */
  gap?: number;
  /** 水印颜色, 不传时读取主题中的 --sw-watermark-color */
  color?: string;
  /** 水印字号 */
  fontSize?: number;
}

const props = withDefaults(defineProps<WatermarkProps>(), {
  text: 'watermark',
  gap: 20,
  color: '',
  fontSize: 14,
});

const containerRef = ref<HTMLDivElement | null>(null);

const renderWatermark = () => {
  const container = containerRef.value;
  if (!container) return;

  const width = props.gap * 10;
  const height = props.gap * 5;

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  canvas.width = width;
  canvas.height = height;

  // 颜色优先取 props, 其次取主题变量, 最后兜底
  let color = props.color;
  if (!color) {
    const styles = window.getComputedStyle(container);
    color = styles.getPropertyValue('--sw-watermark-color').trim();
  }
  if (!color) {
    color = 'rgba(51, 51, 51, 0.1)';
  }

  ctx.font = `${props.fontSize}px Arial`;
  ctx.fillStyle = color;
  ctx.rotate((-15 * Math.PI) / 180);
  ctx.fillText(props.text, 20, height / 2);

  container.style.backgroundImage = `url(${canvas.toDataURL()})`;
  container.style.backgroundRepeat = 'repeat';
  container.style.backgroundPosition = '0 0';
  container.style.backgroundSize = `${width}px ${height}px`;
};

onMounted(() => {
  renderWatermark();
});

watch(
  () => [props.text, props.gap, props.color, props.fontSize],
  () => {
    renderWatermark();
  },
);
</script>

<template>
  <div ref="containerRef" class="sw-watermark">
    <slot />
  </div>
</template>

<style lang="scss" scoped>
@import '../../theme/watermark.scss';
</style>
