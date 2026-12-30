import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import { SPagination } from '../packages/base/pagination';

describe('SPagination', () => {
  it('renders one item per page', () => {
    const wrapper = mount(SPagination, { props: { total: 30, pageSize: 10 } });
    expect(wrapper.findAll('.sw-pagination__item')).toHaveLength(3);
  });

  it('marks the current page as active', () => {
    const wrapper = mount(SPagination, { props: { total: 30, pageSize: 10, current: 2 } });
    const items = wrapper.findAll('.sw-pagination__item');
    expect(items[1].classes()).toContain('sw-pagination__item--active');
  });

  it('emits change when a page is clicked', async () => {
    const wrapper = mount(SPagination, { props: { total: 30, pageSize: 10 } });
    await wrapper.findAll('.sw-pagination__item')[2].trigger('click');
    expect(wrapper.emitted('update:current')?.[0]).toEqual([3]);
    expect(wrapper.emitted('change')?.[0]).toEqual([3]);
  });

  it('goes to the previous / next page', async () => {
    const wrapper = mount(SPagination, { props: { total: 30, pageSize: 10, current: 2 } });
    await wrapper.findAll('.sw-pagination__button')[0].trigger('click');
    expect(wrapper.emitted('change')?.[0]).toEqual([1]);
    // 上一页之后当前页变成 1, 下一页 -> 2
    await wrapper.findAll('.sw-pagination__button')[1].trigger('click');
    expect(wrapper.emitted('change')?.[1]).toEqual([2]);
  });

  it('disables the previous button on the first page', () => {
    const wrapper = mount(SPagination, { props: { total: 30, pageSize: 10, current: 1 } });
    expect(wrapper.findAll('.sw-pagination__button')[0].attributes('disabled')).toBeDefined();
  });

  it('ignores an empty jump value instead of producing NaN', async () => {
    const wrapper = mount(SPagination, { props: { total: 30, pageSize: 10, showJumpSearch: true } });
    const input = wrapper.find('.sw-pagination__jump');
    await input.setValue('');
    await input.trigger('keyup.enter');
    expect(wrapper.emitted('change')).toBeUndefined();
    // 当前页码仍然是 1, 高亮不会消失
    expect(wrapper.find('.sw-pagination__item--active').text()).toBe('1');
  });

  it('ignores a non numeric jump value', async () => {
    const wrapper = mount(SPagination, { props: { total: 30, pageSize: 10, showJumpSearch: true } });
    const input = wrapper.find('.sw-pagination__jump');
    await input.setValue('abc');
    await input.trigger('keyup.enter');
    expect(wrapper.emitted('change')).toBeUndefined();
    expect(wrapper.find('.sw-pagination__item--active').text()).toBe('1');
  });

  it('jumps to a valid page', async () => {
    const wrapper = mount(SPagination, { props: { total: 30, pageSize: 10, showJumpSearch: true } });
    const input = wrapper.find('.sw-pagination__jump');
    await input.setValue('3');
    await input.trigger('keyup.enter');
    expect(wrapper.emitted('change')?.[0]).toEqual([3]);
  });

  it('ignores a jump value that is out of range', async () => {
    const wrapper = mount(SPagination, { props: { total: 30, pageSize: 10, showJumpSearch: true } });
    const input = wrapper.find('.sw-pagination__jump');
    await input.setValue('99');
    await input.trigger('keyup.enter');
    expect(wrapper.emitted('change')).toBeUndefined();
  });

  it('renders the page size selector when pageSelect is provided', () => {
    const wrapper = mount(SPagination, { props: { total: 30, pageSize: 10, pageSelect: [10, 20, 50] } });
    const select = wrapper.find('select.sw-pagination__size');
    expect(select.exists()).toBe(true);
    expect(select.findAll('option')).toHaveLength(3);
  });

  it('does not render the page size selector when pageSelect is empty', () => {
    const wrapper = mount(SPagination, { props: { total: 30, pageSize: 10 } });
    expect(wrapper.find('select.sw-pagination__size').exists()).toBe(false);
  });

  it('emits the new page size', async () => {
    const wrapper = mount(SPagination, { props: { total: 100, pageSize: 10, pageSelect: [10, 20, 50] } });
    await wrapper.find('select.sw-pagination__size').setValue('20');
    expect(wrapper.emitted('update:pageSize')?.[0]).toEqual([20]);
    expect(wrapper.emitted('sizeChange')?.[0]).toEqual([20]);
  });
});
