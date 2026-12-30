import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import { SSelect } from '../packages/base/select';
import { SOption } from '../packages/base/option';

const options = [
  { value: 'a', label: 'Apple' },
  { value: 'b', label: 'Banana' },
  { value: 'c', label: 'Cherry' },
];

const mountSelect = (props: Record<string, unknown> = {}) =>
  mount(SSelect, {
    props,
    slots: {
      default: options.map((o) => `<SOption value="${o.value}" label="${o.label}" />`).join(''),
    },
    global: { components: { SOption } },
    attachTo: document.body,
  });

describe('SSelect', () => {
  it('shows the placeholder when nothing is selected', () => {
    const wrapper = mountSelect();
    expect(wrapper.find('.sw-select__placeholder').text()).toBe('请选择');
    wrapper.unmount();
  });

  it('opens the dropdown on click and closes it again', async () => {
    const wrapper = mountSelect();
    await wrapper.find('.sw-select__wrapper').trigger('click');
    expect(wrapper.find('.sw-select__dropdown').exists()).toBe(true);
    expect(wrapper.emitted('visibleChange')?.[0]).toEqual([true]);
    await wrapper.find('.sw-select__wrapper').trigger('click');
    expect(wrapper.find('.sw-select__dropdown').exists()).toBe(false);
    expect(wrapper.emitted('visibleChange')?.[1]).toEqual([false]);
    wrapper.unmount();
  });

  it('selects an option and emits update:modelValue / change', async () => {
    const wrapper = mountSelect();
    await wrapper.find('.sw-select__wrapper').trigger('click');
    await wrapper.findAll('.sw-option')[1].trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['b']);
    expect(wrapper.emitted('change')?.[0]).toEqual(['b']);
    // 选中后展示已选文案
    expect(wrapper.find('.sw-select__label').text()).toBe('Banana');
    wrapper.unmount();
  });

  it('marks the active option', async () => {
    const wrapper = mountSelect({ modelValue: 'c' });
    await wrapper.find('.sw-select__wrapper').trigger('click');
    const opts = wrapper.findAll('.sw-option');
    expect(opts[2].classes()).toContain('sw-option--active');
    wrapper.unmount();
  });

  it('clears the value', async () => {
    const wrapper = mountSelect({ modelValue: 'a', clearable: true });
    await wrapper.find('.sw-select__clear').trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['']);
    expect(wrapper.emitted('clear')).toBeTruthy();
    wrapper.unmount();
  });

  it('does not open when disabled', async () => {
    const wrapper = mountSelect({ disabled: true });
    await wrapper.find('.sw-select__wrapper').trigger('click');
    expect(wrapper.find('.sw-select__dropdown').exists()).toBe(false);
    wrapper.unmount();
  });

  it('emits focus and blur', async () => {
    const wrapper = mountSelect();
    await wrapper.find('.sw-select__wrapper').trigger('focus');
    await wrapper.find('.sw-select__wrapper').trigger('blur');
    expect(wrapper.emitted('focus')).toBeTruthy();
    expect(wrapper.emitted('blur')).toBeTruthy();
    wrapper.unmount();
  });
});

describe('SSelect filterable', () => {
  it('does not render a filter input when filterable is false', async () => {
    const wrapper = mountSelect();
    await wrapper.find('.sw-select__wrapper').trigger('click');
    expect(wrapper.find('.sw-select__filter').exists()).toBe(false);
    wrapper.unmount();
  });

  it('renders a real filter input inside the dropdown', async () => {
    const wrapper = mountSelect({ filterable: true });
    await wrapper.find('.sw-select__wrapper').trigger('click');
    const filter = wrapper.find('input.sw-select__filter');
    expect(filter.exists()).toBe(true);
    expect(filter.element.tagName).toBe('INPUT');
    wrapper.unmount();
  });

  it('filters the options as the user types', async () => {
    const wrapper = mountSelect({ filterable: true });
    await wrapper.find('.sw-select__wrapper').trigger('click');
    await wrapper.find('input.sw-select__filter').setValue('an');
    // Banana 匹配, Apple / Cherry 被过滤掉
    const labels = wrapper.findAll('.sw-option').map((o) => o.text());
    expect(labels).toEqual(['Banana']);
    wrapper.unmount();
  });

  it('filters case-insensitively', async () => {
    const wrapper = mountSelect({ filterable: true });
    await wrapper.find('.sw-select__wrapper').trigger('click');
    await wrapper.find('input.sw-select__filter').setValue('APP');
    expect(wrapper.findAll('.sw-option').map((o) => o.text())).toEqual(['Apple']);
    wrapper.unmount();
  });

  it('shows the filter text while the dropdown is open', async () => {
    const wrapper = mountSelect({ filterable: true });
    await wrapper.find('.sw-select__wrapper').trigger('click');
    await wrapper.find('input.sw-select__filter').setValue('ban');
    expect(wrapper.find('.sw-select__label').text()).toBe('ban');
    wrapper.unmount();
  });

  it('selects the first matching option on enter', async () => {
    const wrapper = mountSelect({ filterable: true });
    await wrapper.find('.sw-select__wrapper').trigger('click');
    await wrapper.find('input.sw-select__filter').setValue('c');
    await wrapper.find('input.sw-select__filter').trigger('keyup.enter');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['c']);
    wrapper.unmount();
  });

  it('closes the dropdown on escape', async () => {
    const wrapper = mountSelect({ filterable: true });
    await wrapper.find('.sw-select__wrapper').trigger('click');
    await wrapper.find('input.sw-select__filter').trigger('keyup.esc');
    expect(wrapper.find('.sw-select__dropdown').exists()).toBe(false);
    wrapper.unmount();
  });

  it('emits focus and blur from the filter input', async () => {
    const wrapper = mountSelect({ filterable: true });
    await wrapper.find('.sw-select__wrapper').trigger('click');
    await wrapper.find('input.sw-select__filter').trigger('focus');
    await wrapper.find('input.sw-select__filter').trigger('blur');
    expect(wrapper.emitted('focus')).toBeTruthy();
    expect(wrapper.emitted('blur')).toBeTruthy();
    wrapper.unmount();
  });
});
