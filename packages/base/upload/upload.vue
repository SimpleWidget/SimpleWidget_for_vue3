<script lang="ts" setup>
import { ref, computed, onBeforeUnmount } from 'vue';

export interface UploadFile {
  /** 预览地址, 由 URL.createObjectURL 生成 */
  url: string;
  /** 原始文件 */
  raw: File;
  /** 文件名 */
  name: string;
}

export interface UploadProps {
  /** 接受的文件类型, 遵循 input accept 属性语法 */
  accept?: string;
  /** 是否允许多选 */
  multiple?: boolean;
  /** 最多可上传的文件数量, 0 表示不限制 */
  limit?: number;
}

const props = withDefaults(defineProps<UploadProps>(), {
  accept: '*',
  multiple: false,
  limit: 3,
});

const emit = defineEmits<{
  (e: 'change', files: File[]): void;
  (e: 'remove', file: UploadFile, index: number): void;
  (e: 'exceed', files: File[], limit: number): void;
}>();

const fileList = ref<UploadFile[]>([]);
const inputRef = ref<HTMLInputElement | null>(null);
const message = ref('');

const handleClick = () => {
  inputRef.value?.click();
};

/** 释放预览地址, 避免内存泄漏 */
const revoke = (file: UploadFile) => {
  if (file.url && file.url.startsWith('blob:')) {
    URL.revokeObjectURL(file.url);
  }
};

const handleChange = (evt: Event) => {
  const target = evt.target as HTMLInputElement;
  const files = target.files ? Array.from(target.files) : [];
  if (!files.length) return;

  // limit 为 0 表示不限制
  const limit = props.limit > 0 ? props.limit : Number.POSITIVE_INFINITY;
  const remain = limit - fileList.value.length;

  if (files.length > remain) {
    const rejected = files.slice(Math.max(remain, 0));
    message.value = `最多上传 ${props.limit} 个文件`;
    emit('exceed', rejected, props.limit);
  } else {
    message.value = '';
  }

  const accepted = files.slice(0, Math.max(remain, 0));
  if (accepted.length) {
    const entries: UploadFile[] = accepted.map((file) => ({
      url: URL.createObjectURL(file),
      raw: file,
      name: file.name,
    }));
    fileList.value = [...fileList.value, ...entries];
    emit('change', accepted);
  }

  // 重置 input, 否则连续选择同一个文件不会触发 change
  target.value = '';
};

const handleRemove = (index: number) => {
  const target = fileList.value[index];
  if (!target) return;
  revoke(target);
  fileList.value = fileList.value.filter((_, i) => i !== index);
  emit('remove', target, index);
  if (props.limit > 0 && fileList.value.length < props.limit) {
    message.value = '';
  }
};

/** 是否已达成上传上限 */
const reachedLimit = computed(() => {
  if (props.limit <= 0) return false;
  return fileList.value.length >= props.limit;
});

onBeforeUnmount(() => {
  fileList.value.forEach(revoke);
  fileList.value = [];
});
</script>

<template>
  <div class="sw-upload">
    <input ref="inputRef" type="file" class="sw-upload__input" :accept="accept" :multiple="multiple" @change="handleChange" />
    <div class="sw-upload__trigger" :class="{ 'sw-upload__trigger--disabled': reachedLimit }" @click="handleClick">
      <span class="sw-upload__icon">+</span>
    </div>
    <span class="sw-upload__tip">点击上传</span>
    <span v-if="message" class="sw-upload__message">{{ message }}</span>
    <div v-if="fileList.length" class="sw-upload__list">
      <div v-for="(file, index) in fileList" :key="file.url" class="sw-upload__item">
        <img :src="file.url" :alt="file.name" />
        <span class="sw-upload__remove" @click="handleRemove(index)">✕</span>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@import '../../theme/upload.scss';
</style>
