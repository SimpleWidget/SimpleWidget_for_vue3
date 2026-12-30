import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import { SSlider } from '../packages/base/slider';

/** jsdom 里没有布局引擎, 需要手动伪造轨道的位置与宽度 */
const mockTrack = (wrapper: ReturnType<typeof mount>, rect: Partial<DOMRect> = {}) => {
  const track = wrapper.find('.sw-slider__track').element as HTMLElement;
  track.getBoundingClientRect = () =>
    ({
      left: 0,
      top: 0,
      width: 200,
      height: 6,
      right: 200,
      bottom: 6,
      x: 0,
      y: 0,
      toJSON: () => ({}),
      ...rect,
    }) as DOMRect;
};

describe('SSlider', () => {
  it('renders the track, the fill and the thumb', () => {
    const wrapper = mount(SSlider, { props: { modelValue: 50 } });
    expect(wrapper.find('.sw-slider__track').exists()).toBe(true);
    expect(wrapper.find('.sw-slider__fill').exists()).toBe(true);
    expect(wrapper.find('.sw-slider__thumb').exists()).toBe(true);
  });

  it('positions the thumb according to the value', () => {
    const wrapper = mount(SSlider, { props: { modelValue: 25, min: 0, max: 100 } });
    expect((wrapper.find('.sw-slider__fill').element as HTMLElement).style.width).toBe('25%');
    expect((wrapper.find('.sw-slider__thumb').element as HTMLElement).style.left).toBe('25%');
  });

  it('renders the optional number input', () => {
    const wrapper = mount(SSlider, { props: { modelValue: 10, showInput: true } });
    expect(wrapper.find('.sw-slider__input').exists()).toBe(true);
  });

  it('emits update:modelValue when the number input changes', async () => {
    const wrapper = mount(SSlider, { props: { modelValue: 10, showInput: true } });
    await wrapper.find('.sw-slider__input').setValue('42');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([42]);
    expect(wrapper.emitted('change')?.[0]).toEqual([42]);
  });

  it('clamps the number input to min / max', async () => {
    const wrapper = mount(SSlider, { props: { modelValue: 10, min: 0, max: 50, showInput: true } });
    await wrapper.find('.sw-slider__input').setValue('999');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([50]);
  });

  it('drags the thumb and updates the value', async () => {
    const wrapper = mount(SSlider, { props: { modelValue: 0, min: 0, max: 100 } });
    mockTrack(wrapper);
    const thumb = wrapper.find('.sw-slider__thumb');

    // 按下即跳到按下位置 -> 50
    await thumb.trigger('mousedown', { clientX: 100 });
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([50]);
    expect(wrapper.classes()).toContain('sw-slider--dragging');

    // 移动到轨道末尾 -> 100
    document.dispatchEvent(new MouseEvent('mousemove', { clientX: 200 }));
    expect(wrapper.emitted('update:modelValue')?.[1]).toEqual([100]);

    // 移动到轨道开头 -> 0
    document.dispatchEvent(new MouseEvent('mousemove', { clientX: 0 }));
    expect(wrapper.emitted('update:modelValue')?.[2]).toEqual([0]);

    document.dispatchEvent(new MouseEvent('mouseup'));
    await wrapper.vm.$nextTick();
    expect(wrapper.classes()).not.toContain('sw-slider--dragging');
  });

  it('aligns the dragged value to the step', async () => {
    const wrapper = mount(SSlider, { props: { modelValue: 0, min: 0, max: 100, step: 10 } });
    mockTrack(wrapper);
    // 47 / 200 = 23.5 -> 对齐到 step 10 -> 20
    await wrapper.find('.sw-slider__thumb').trigger('mousedown', { clientX: 47 });
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([20]);
    document.dispatchEvent(new MouseEvent('mouseup'));
  });

  it('does not drag when disabled', async () => {
    const wrapper = mount(SSlider, { props: { modelValue: 0, disabled: true } });
    mockTrack(wrapper);
    await wrapper.find('.sw-slider__thumb').trigger('mousedown', { clientX: 100 });
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
  });

  it('supports touch dragging', async () => {
    const wrapper = mount(SSlider, { props: { modelValue: 0, min: 0, max: 100 } });
    mockTrack(wrapper);
    const touch = { clientX: 100 };
    await wrapper.find('.sw-slider__thumb').trigger('touchstart', { touches: [touch] });
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([50]);
    document.dispatchEvent(new Event('touchend'));
  });

  it('stops tracking the pointer after mouseup', async () => {
    const wrapper = mount(SSlider, { props: { modelValue: 0, min: 0, max: 100 } });
    mockTrack(wrapper);
    await wrapper.find('.sw-slider__thumb').trigger('mousedown', { clientX: 100 });
    document.dispatchEvent(new MouseEvent('mouseup'));
    const before = wrapper.emitted('update:modelValue')?.length ?? 0;
    document.dispatchEvent(new MouseEvent('mousemove', { clientX: 200 }));
    expect(wrapper.emitted('update:modelValue')?.length ?? 0).toBe(before);
  });
});
