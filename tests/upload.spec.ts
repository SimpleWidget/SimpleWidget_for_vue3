import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { mount } from '@vue/test-utils';
import { SUpload } from '../packages/base/upload';

const createFile = (name: string) => new File(['content'], name, { type: 'text/plain' });

/** jsdom 没有实现 URL.createObjectURL / revokeObjectURL */
const mockObjectUrl = () => {
  const created: string[] = [];
  const revoked: string[] = [];
  let counter = 0;
  const create = vi.fn(() => {
    counter += 1;
    const url = `blob:mock/${counter}`;
    created.push(url);
    return url;
  });
  const revoke = vi.fn((url: string) => {
    revoked.push(url);
  });
  Object.defineProperty(URL, 'createObjectURL', { value: create, writable: true, configurable: true });
  Object.defineProperty(URL, 'revokeObjectURL', { value: revoke, writable: true, configurable: true });
  return { create, revoke, created, revoked };
};

describe('SUpload', () => {
  let urls: ReturnType<typeof mockObjectUrl>;

  beforeEach(() => {
    urls = mockObjectUrl();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  const selectFiles = async (wrapper: ReturnType<typeof mount>, files: File[]) => {
    const input = wrapper.find('input[type="file"]').element as HTMLInputElement;
    Object.defineProperty(input, 'files', { value: files, writable: true, configurable: true });
    await wrapper.find('input[type="file"]').trigger('change');
  };

  it('renders the trigger and the tip', () => {
    const wrapper = mount(SUpload);
    expect(wrapper.find('.sw-upload__trigger').exists()).toBe(true);
    expect(wrapper.find('.sw-upload__tip').text()).toBe('点击上传');
  });

  it('creates a preview for every selected file', async () => {
    const wrapper = mount(SUpload);
    await selectFiles(wrapper, [createFile('a.txt'), createFile('b.txt')]);
    expect(wrapper.findAll('.sw-upload__item')).toHaveLength(2);
    expect(urls.create).toHaveBeenCalledTimes(2);
    expect(wrapper.emitted('change')?.[0]?.[0]).toHaveLength(2);
  });

  it('enforces the limit', async () => {
    const wrapper = mount(SUpload, { props: { limit: 2 } });
    await selectFiles(wrapper, [createFile('a.txt'), createFile('b.txt'), createFile('c.txt')]);
    // 超出上限的文件被拒绝
    expect(wrapper.findAll('.sw-upload__item')).toHaveLength(2);
    expect(wrapper.emitted('exceed')?.[0]?.[0]).toHaveLength(1);
    expect(wrapper.emitted('exceed')?.[0]?.[1]).toBe(2);
    // 提示信息
    expect(wrapper.find('.sw-upload__message').text()).toBe('最多上传 2 个文件');
  });

  it('does not accept anything once the limit is reached', async () => {
    const wrapper = mount(SUpload, { props: { limit: 1 } });
    await selectFiles(wrapper, [createFile('a.txt')]);
    expect(wrapper.findAll('.sw-upload__item')).toHaveLength(1);
    await selectFiles(wrapper, [createFile('b.txt')]);
    expect(wrapper.findAll('.sw-upload__item')).toHaveLength(1);
    expect(wrapper.emitted('exceed')).toBeTruthy();
  });

  it('does not limit when limit is 0', async () => {
    const wrapper = mount(SUpload, { props: { limit: 0 } });
    await selectFiles(wrapper, [createFile('a.txt'), createFile('b.txt'), createFile('c.txt')]);
    expect(wrapper.findAll('.sw-upload__item')).toHaveLength(3);
    expect(wrapper.emitted('exceed')).toBeUndefined();
  });

  it('revokes the object url when a file is removed', async () => {
    const wrapper = mount(SUpload);
    await selectFiles(wrapper, [createFile('a.txt')]);
    const url = wrapper.find('.sw-upload__item img').attributes('src');
    await wrapper.find('.sw-upload__remove').trigger('click');
    expect(urls.revoke).toHaveBeenCalledWith(url);
    expect(wrapper.findAll('.sw-upload__item')).toHaveLength(0);
    expect(wrapper.emitted('remove')).toBeTruthy();
  });

  it('revokes the object urls on unmount', async () => {
    const wrapper = mount(SUpload);
    await selectFiles(wrapper, [createFile('a.txt'), createFile('b.txt')]);
    expect(urls.revoke).not.toHaveBeenCalled();
    wrapper.unmount();
    expect(urls.revoke).toHaveBeenCalledTimes(2);
  });
});
