import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { mount } from '@vue/test-utils';
import { SCountDown } from '../packages/base/count-down';
import { SWatermark } from '../packages/base/watermark';
import { SInfiniteScrolling } from '../packages/base/infinite-scrolling';
import { SBackTop } from '../packages/base/back-top';

describe('SCountDown', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders the formatted time', () => {
    const wrapper = mount(SCountDown, { props: { time: 3661000, autoStart: false } });
    expect(wrapper.find('.sw-count-down').text()).toBe('01:01:01');
  });

  it('counts down and emits change', async () => {
    const wrapper = mount(SCountDown, { props: { time: 3000 } });
    await vi.advanceTimersByTimeAsync(1000);
    expect(wrapper.emitted('change')?.[0]?.[0]).toBe(2000);
  });

  it('emits finish when the time is over', async () => {
    const wrapper = mount(SCountDown, { props: { time: 1000 } });
    await vi.advanceTimersByTimeAsync(1000);
    expect(wrapper.emitted('finish')).toBeTruthy();
  });

  it('can be stopped and started again through the exposed api', async () => {
    const wrapper = mount(SCountDown, { props: { time: 5000 } });
    (wrapper.vm as any).stop();
    await vi.advanceTimersByTimeAsync(2000);
    expect(wrapper.emitted('change')).toBeUndefined();
    (wrapper.vm as any).start();
    await vi.advanceTimersByTimeAsync(1000);
    expect(wrapper.emitted('change')).toBeTruthy();
  });

  it('supports a custom format', () => {
    const wrapper = mount(SCountDown, { props: { time: 90000, format: 'mm:ss', autoStart: false } });
    expect(wrapper.text()).toBe('01:30');
  });
});

describe('SWatermark', () => {
  // jsdom 没有实现 canvas, 这里做一个最小可用的替身
  beforeEach(() => {
    (HTMLCanvasElement.prototype as any).getContext = () => ({
      font: '',
      fillStyle: '',
      rotate: vi.fn(),
      fillText: vi.fn(),
    });
    (HTMLCanvasElement.prototype as any).toDataURL = () => 'data:image/png;base64,';
  });

  afterEach(() => {
    delete (HTMLCanvasElement.prototype as any).getContext;
    delete (HTMLCanvasElement.prototype as any).toDataURL;
  });

  it('renders the watermark container', () => {
    const wrapper = mount(SWatermark, { props: { text: 'hello' } });
    expect(wrapper.find('.sw-watermark').exists()).toBe(true);
  });

  it('draws the watermark into the background', () => {
    const wrapper = mount(SWatermark, { props: { text: 'hello' } });
    expect((wrapper.element as HTMLElement).style.backgroundImage).toContain('data:image/png');
  });
});

describe('SInfiniteScrolling', () => {
  it('emits loadMore when the bottom is reached', async () => {
    const wrapper = mount(SInfiniteScrolling, {
      props: { distance: 100 },
      slots: { default: '<div style="height: 1000px">content</div>' },
      attachTo: document.body,
    });
    const el = wrapper.element as HTMLElement;
    Object.defineProperty(el, 'scrollHeight', { value: 1000, configurable: true });
    Object.defineProperty(el, 'clientHeight', { value: 300, configurable: true });
    Object.defineProperty(el, 'scrollTop', { value: 700, configurable: true });
    el.dispatchEvent(new Event('scroll'));
    expect(wrapper.emitted('loadMore')).toBeTruthy();
    wrapper.unmount();
  });
});

describe('SBackTop', () => {
  it('is hidden until the page is scrolled', async () => {
    const wrapper = mount(SBackTop, { props: { visibleHeight: 200 } });
    const el = wrapper.find('.sw-back-top').element as HTMLElement;
    expect(el.style.display).toBe('none');

    Object.defineProperty(document.documentElement, 'scrollTop', { value: 500, configurable: true });
    document.dispatchEvent(new Event('scroll'));
    await wrapper.vm.$nextTick();
    expect((wrapper.find('.sw-back-top').element as HTMLElement).style.display).not.toBe('none');
  });
});
