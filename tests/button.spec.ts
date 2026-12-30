import { describe, it, expect } from 'vitest';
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
});
