import { describe, it, expect, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import { SButton } from '../packages/base/button';

describe('SButton', () => {
  it('renders the default slot', () => {
    const wrapper = mount(SButton, { slots: { default: 'hello' } });
    expect(wrapper.text()).toBe('hello');
    expect(wrapper.classes()).toContain('sw-button');
  });

  it('applies the type class', () => {
    const wrapper = mount(SButton, { props: { type: 'primary' } });
    expect(wrapper.classes()).toContain('sw-button-primary');
  });

  it('applies the size class and uses the "middle" token name', () => {
    const wrapper = mount(SButton, { props: { size: 'middle' } });
    expect(wrapper.classes()).toContain('sw-button-middle');
  });

  it('renders the native type attribute', () => {
    const wrapper = mount(SButton, { props: { nativeType: 'submit' } });
    expect(wrapper.attributes('type')).toBe('submit');
  });

  it('is disabled when the disabled prop is set', async () => {
    const wrapper = mount(SButton, { props: { disabled: true } });
    expect(wrapper.classes()).toContain('sw-button-disabled');
    expect(wrapper.attributes('disabled')).toBeDefined();
  });

  it('is disabled and shows the spinner while loading', () => {
    const wrapper = mount(SButton, { props: { loading: true } });
    expect(wrapper.classes()).toContain('sw-button-loading');
    expect(wrapper.find('.sw-button__loading').exists()).toBe(true);
    expect(wrapper.attributes('disabled')).toBeDefined();
  });

  it('emits click with the native mouse event', async () => {
    const wrapper = mount(SButton);
    await wrapper.trigger('click');
    expect(wrapper.emitted('click')).toHaveLength(1);
    expect(wrapper.emitted('click')![0][0]).toBeInstanceOf(Event);
  });

  it('emits click exactly once', async () => {
    const onClick = vi.fn();
    const wrapper = mount(SButton, { props: { onClick } });
    await wrapper.trigger('click');
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('does not emit click while disabled', async () => {
    const wrapper = mount(SButton, { props: { disabled: true } });
    await wrapper.trigger('click');
    expect(wrapper.emitted('click')).toBeUndefined();
  });
});
