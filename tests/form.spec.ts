import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import { SInput } from '../packages/base/input';
import { STextarea } from '../packages/base/textarea';
import { SInputNumber } from '../packages/base/input-number';
import { SCheckbox } from '../packages/base/checkbox';
import { SCheckboxGroup } from '../packages/base/checkbox-group';
import { SRadio } from '../packages/base/radio';
import { SRadioGroup } from '../packages/base/radio-group';
import { SSwitch } from '../packages/base/switch';

describe('SInput', () => {
  it('renders the value and the placeholder', () => {
    const wrapper = mount(SInput, { props: { modelValue: 'abc', placeholder: 'type here' } });
    const input = wrapper.find('input');
    expect((input.element as HTMLInputElement).value).toBe('abc');
    expect(input.attributes('placeholder')).toBe('type here');
  });

  it('emits input and update:modelValue', async () => {
    const wrapper = mount(SInput);
    const input = wrapper.find('input');
    await input.setValue('hello');
    expect(wrapper.emitted('input')?.[0]).toEqual(['hello']);
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['hello']);
  });

  it('emits focus and blur', async () => {
    const wrapper = mount(SInput, { attachTo: document.body });
    const input = wrapper.find('input');
    await input.trigger('focus');
    await input.trigger('blur');
    expect(wrapper.emitted('focus')).toBeTruthy();
    expect(wrapper.emitted('blur')).toBeTruthy();
    wrapper.unmount();
  });

  it('shows the clear button only when there is a value', async () => {
    const wrapper = mount(SInput, { props: { modelValue: 'x', clear: true } });
    expect(wrapper.find('.sw-input__clear-btn').exists()).toBe(true);
    await wrapper.find('.sw-input__clear-btn').trigger('click');
    expect(wrapper.emitted('clear')).toBeTruthy();
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['']);
  });

  it('applies the size and the disabled state', () => {
    const wrapper = mount(SInput, { props: { size: 'small', disabled: true } });
    expect(wrapper.classes()).toContain('sw-input-small');
    expect(wrapper.classes()).toContain('sw-input-disabled');
    expect(wrapper.find('input').attributes('disabled')).toBeDefined();
  });

  it('applies the width / height style', () => {
    const wrapper = mount(SInput, { props: { width: 200, height: '3rem' } });
    const style = wrapper.attributes('style') ?? '';
    expect(style).toContain('width: 200px');
    expect(style).toContain('height: 3rem');
  });
});

describe('STextarea', () => {
  it('emits update:modelValue on input', async () => {
    const wrapper = mount(STextarea);
    await wrapper.find('textarea').setValue('note');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['note']);
  });

  it('shows the character counter', () => {
    const wrapper = mount(STextarea, { props: { modelValue: 'ab', maxlength: 10, showCount: true } });
    expect(wrapper.find('.sw-textarea__count').text()).toContain('2 / 10');
  });
});

describe('SInputNumber', () => {
  it('increases and decreases within min/max', async () => {
    const wrapper = mount(SInputNumber, { props: { modelValue: 1, min: 0, max: 2 } });
    await wrapper.find('.sw-input-number__increase').trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([2]);
    await wrapper.find('.sw-input-number__decrease').trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[1]).toEqual([0]);
  });

  it('does not go past the max', async () => {
    const wrapper = mount(SInputNumber, { props: { modelValue: 2, min: 0, max: 2 } });
    await wrapper.find('.sw-input-number__increase').trigger('click');
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
  });

  it('does nothing when disabled', async () => {
    const wrapper = mount(SInputNumber, { props: { modelValue: 1, disabled: true } });
    await wrapper.find('.sw-input-number__increase').trigger('click');
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
  });
});

describe('SCheckbox', () => {
  it('emits change when toggled', async () => {
    const wrapper = mount(SCheckbox, { props: { modelValue: false } });
    await wrapper.find('input').setValue(true);
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([true]);
    expect(wrapper.emitted('change')?.[0]).toEqual([true]);
  });

  it('reflects the checked state', () => {
    const wrapper = mount(SCheckbox, { props: { modelValue: true } });
    expect(wrapper.find('input').element.checked).toBe(true);
    expect(wrapper.classes()).toContain('sw-checkbox--checked');
  });

  it('is disabled by the group', () => {
    const wrapper = mount(SCheckboxGroup, {
      props: { disabled: true },
      slots: { default: '<SCheckbox label="a" />' },
      global: { components: { SCheckbox } },
    });
    expect(wrapper.find('input').attributes('disabled')).toBeDefined();
  });
});

describe('SCheckboxGroup', () => {
  it('collects the checked labels', async () => {
    const wrapper = mount(SCheckboxGroup, {
      props: { modelValue: [] },
      slots: { default: '<SCheckbox label="a" /><SCheckbox label="b" />' },
      global: { components: { SCheckbox } },
    });
    await wrapper.findAll('input')[1].setValue(true);
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([['b']]);
    expect(wrapper.emitted('change')?.[0]).toEqual([['b']]);
  });
});

describe('SRadio', () => {
  it('emits the label when selected', async () => {
    const wrapper = mount(SRadio, { props: { modelValue: '', label: 'a' } });
    await wrapper.find('input').setValue(true);
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['a']);
  });
});

describe('SRadioGroup', () => {
  it('marks the selected radio as active', () => {
    const wrapper = mount(SRadioGroup, {
      props: { modelValue: 'a' },
      slots: { default: '<SRadio label="a" /><SRadio label="b" />' },
      global: { components: { SRadio } },
    });
    const radios = wrapper.findAll('.sw-radio');
    expect(radios[0].classes()).toContain('sw-radio--checked');
    expect(radios[1].classes()).not.toContain('sw-radio--checked');
  });
});

describe('SSwitch', () => {
  it('toggles on click', async () => {
    const wrapper = mount(SSwitch, { props: { modelValue: false } });
    await wrapper.trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([true]);
    expect(wrapper.emitted('change')?.[0]).toEqual([true]);
  });

  it('does not toggle when disabled', async () => {
    const wrapper = mount(SSwitch, { props: { modelValue: false, disabled: true } });
    await wrapper.trigger('click');
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
  });

  it('applies the active / inactive colours', () => {
    const on = mount(SSwitch, { props: { modelValue: true, activeColor: 'red' } });
    expect(on.attributes('style')).toContain('--sw-switch-active-color: red');
    const off = mount(SSwitch, { props: { modelValue: false, inactiveColor: 'blue' } });
    expect(off.attributes('style')).toContain('--sw-switch-inactive-color: blue');
  });
});
