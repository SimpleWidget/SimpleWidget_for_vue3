import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import { STable } from '../packages/base/table';
import { STabs } from '../packages/base/tabs';
import { STabsItem } from '../packages/base/tabs-item';
import { SCalendar } from '../packages/base/calendar';
import { SDatePicker } from '../packages/base/date-picker';
import { SForm } from '../packages/base/form';
import { SFormItem } from '../packages/base/form-item';
import { SInput } from '../packages/base/input';

const columns = [
  { key: 'name', title: 'Name' },
  { key: 'age', title: 'Age' },
];

const rows = [
  { name: 'Ada', age: 36 },
  { name: 'Linus', age: 54 },
];

describe('STable', () => {
  it('renders the header and the rows', () => {
    const wrapper = mount(STable, { props: { data: rows, columns } });
    expect(wrapper.findAll('.sw-table__th')).toHaveLength(2);
    expect(wrapper.findAll('.sw-table__row')).toHaveLength(2);
    expect(wrapper.text()).toContain('Ada');
  });

  it('emits rowClick', async () => {
    const wrapper = mount(STable, { props: { data: rows, columns } });
    await wrapper.findAll('.sw-table__row')[0].trigger('click');
    expect(wrapper.emitted('rowClick')?.[0]?.[0]).toMatchObject({ name: 'Ada' });
  });

  it('renders the selection column and emits the selected rows', async () => {
    const wrapper = mount(STable, { props: { data: rows, columns, select: true } });
    const boxes = wrapper.findAll('input[type="checkbox"]');
    expect(boxes.length).toBeGreaterThan(0);
    await boxes[1].setValue(true);
    expect(wrapper.emitted('select')?.[0]?.[0]).toHaveLength(1);
  });
});

describe('STabs', () => {
  const mountTabs = (modelValue: string | number = 'a') =>
    mount(STabs, {
      props: { modelValue },
      slots: {
        default: '<STabsItem label="A" name="a" /><STabsItem label="B" name="b" />',
      },
      global: { components: { STabsItem } },
    });

  it('marks the active tab', () => {
    const wrapper = mountTabs('a');
    const items = wrapper.findAll('.sw-tabs__nav-item');
    expect(items[0].classes()).toContain('sw-tabs__nav-item--active');
    expect(items[1].classes()).not.toContain('sw-tabs__nav-item--active');
  });

  it('switches the tab on click', async () => {
    const wrapper = mountTabs('a');
    await wrapper.findAll('.sw-tabs__nav-item')[1].trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['b']);
    expect(wrapper.emitted('change')?.[0]).toEqual(['b']);
  });
});

describe('SCalendar', () => {
  it('renders the month and the week days', () => {
    const wrapper = mount(SCalendar, { props: { value: new Date(2024, 0, 15) } });
    expect(wrapper.find('.sw-calendar__title').text()).toBe('2024年一月');
    expect(wrapper.findAll('.sw-calendar__week-item')).toHaveLength(7);
  });

  it('emits change when a day is clicked', async () => {
    const wrapper = mount(SCalendar, { props: { value: new Date(2024, 0, 15) } });
    const days = wrapper.findAll('.sw-calendar__day');
    expect(days.length).toBeGreaterThan(0);
    // 跳过空白占位
    const day = days.find((item) => item.text().trim() !== '');
    await day?.trigger('click');
    expect(wrapper.emitted('change')).toBeTruthy();
  });

  it('changes the month', async () => {
    const wrapper = mount(SCalendar, { props: { value: new Date(2024, 0, 15) } });
    await wrapper.findAll('.sw-calendar__nav-btn')[1].trigger('click');
    expect(wrapper.find('.sw-calendar__title').text()).toBe('2024年二月');
  });
});

describe('SDatePicker', () => {
  it('opens the calendar on click', async () => {
    const wrapper = mount(SDatePicker);
    await wrapper.find('.sw-date-picker__input').trigger('click');
    expect(wrapper.find('.sw-date-picker__calendar').exists()).toBe(true);
  });

  it('emits the selected date', async () => {
    const wrapper = mount(SDatePicker);
    await wrapper.find('.sw-date-picker__input').trigger('click');
    const days = wrapper.findAll('.sw-date-picker__day');
    expect(days.length).toBeGreaterThan(0);
    const day = days.find((item) => item.text().trim() !== '');
    await day?.trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[0]?.[0]).toMatch(/^\d+-\d+-\d+$/);
  });
});

describe('SForm', () => {
  it('renders the form items', () => {
    const wrapper = mount(SForm, {
      props: { model: { name: '' } },
      slots: { default: '<SFormItem label="Name"><SInput /></SFormItem>' },
      global: { components: { SFormItem, SInput } },
    });
    expect(wrapper.find('.sw-form__item-label').text()).toBe('Name');
  });

  it('emits submit with the model', async () => {
    const wrapper = mount(SForm, { props: { model: { name: 'Ada' } } });
    await wrapper.find('form').trigger('submit');
    expect(wrapper.emitted('submit')?.[0]?.[0]).toMatchObject({ name: 'Ada' });
  });

  it('applies the label width', () => {
    const wrapper = mount(SForm, {
      props: { model: {}, labelWidth: 120 },
      slots: { default: '<SFormItem label="Name" />' },
      global: { components: { SFormItem } },
    });
    expect((wrapper.find('.sw-form__item-label').element as HTMLElement).style.width).toBe('120px');
  });
});
