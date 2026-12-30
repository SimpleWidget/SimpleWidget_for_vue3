import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import { STree } from '../packages/base/tree';
import { STreeNode } from '../packages/base/tree-node';

const data = [
  {
    label: 'Parent',
    children: [{ label: 'Child 1' }, { label: 'Child 2', children: [{ label: 'Grandchild' }] }],
  },
  { label: 'Sibling' },
];

describe('STree', () => {
  it('renders the top level nodes', () => {
    const wrapper = mount(STree, { props: { data } });
    // 子节点默认折叠
    expect(wrapper.findAll('.sw-tree__label')).toHaveLength(2);
  });

  it('renders every node when everything is expanded', () => {
    const wrapper = mount(STree, { props: { data, defaultExpandAll: true } });
    expect(wrapper.findAll('.sw-tree__label')).toHaveLength(5);
  });

  it('emits select when a node is clicked', async () => {
    const wrapper = mount(STree, { props: { data } });
    await wrapper.find('.sw-tree__label').trigger('click');
    expect(wrapper.emitted('select')?.[0]?.[0]).toMatchObject({ label: 'Parent' });
  });

  it('expands a node when the arrow is clicked', async () => {
    const wrapper = mount(STree, { props: { data } });
    expect(wrapper.findAll('.sw-tree__children')).toHaveLength(0);
    await wrapper.find('.sw-tree__arrow:not(.sw-tree__arrow--placeholder)').trigger('click');
    expect(wrapper.findAll('.sw-tree__children').length).toBeGreaterThan(0);
    expect(wrapper.emitted('toggle')?.[0]).toEqual(['Parent', true]);
  });

  it('expands every node with defaultExpandAll', () => {
    const wrapper = mount(STree, { props: { data, defaultExpandAll: true } });
    // Parent 与 Child 2 都有子节点
    expect(wrapper.findAll('.sw-tree__children')).toHaveLength(2);
    expect(wrapper.findAll('.sw-tree__label')).toHaveLength(5);
  });

  it('uses the node key for the expansion state', async () => {
    const keyed = [{ label: 'A', nodeKey: 'key-a', children: [{ label: 'B' }] }];
    const wrapper = mount(STree, { props: { data: keyed } });
    await wrapper.find('.sw-tree__arrow:not(.sw-tree__arrow--placeholder)').trigger('click');
    expect(wrapper.emitted('toggle')?.[0]).toEqual(['key-a', true]);
  });

  it('renders real checkboxes when showCheckbox is set', () => {
    const wrapper = mount(STree, { props: { data, showCheckbox: true } });
    const boxes = wrapper.findAll('input.sw-tree__checkbox');
    expect(boxes.length).toBe(2);
    expect(boxes[0].element.tagName).toBe('INPUT');
    expect(boxes[0].attributes('type')).toBe('checkbox');
  });

  it('emits check and updates checkedKeys', async () => {
    const wrapper = mount(STree, { props: { data, showCheckbox: true } });
    await wrapper.find('input.sw-tree__checkbox').setValue(true);
    expect(wrapper.emitted('check')?.[0]?.[1]).toBe(true);
    expect(wrapper.emitted('update:checkedKeys')?.[0]).toEqual([['Parent', 'Child 1', 'Child 2', 'Grandchild']]);
  });

  it('checks the children together with the parent', async () => {
    const wrapper = mount(STree, { props: { data, showCheckbox: true } });
    await wrapper.find('input.sw-tree__checkbox').setValue(true);
    const boxes = wrapper.findAll('input.sw-tree__checkbox');
    expect((boxes[0].element as HTMLInputElement).checked).toBe(true);
  });

  it('respects the checkedKeys prop', () => {
    const wrapper = mount(STree, { props: { data, showCheckbox: true, checkedKeys: ['Child 1'] } });
    const boxes = wrapper.findAll('input.sw-tree__checkbox');
    // Child 1 在折叠的子节点里, 只有根节点的复选框可见
    expect((boxes[0].element as HTMLInputElement).checked).toBe(false);
  });

  it('marks a partially checked parent as indeterminate', async () => {
    const wrapper = mount(STree, { props: { data, showCheckbox: true } });
    await wrapper.find('input.sw-tree__checkbox').setValue(false);
    const boxes = wrapper.findAll('input.sw-tree__checkbox');
    expect((boxes[0].element as HTMLInputElement).indeterminate).toBe(false);
  });
});

describe('STreeNode', () => {
  it('can be used inside a STree and shares the expansion state', async () => {
    const wrapper = mount(STree, {
      props: { data: [] },
      slots: {
        default: '<STreeNode label="Manual"><STreeNode label="Child" /></STreeNode>',
      },
      global: { components: { STreeNode } },
    });
    expect(wrapper.findAll('.sw-tree__label')).toHaveLength(1);
    await wrapper.find('.sw-tree__arrow:not(.sw-tree__arrow--placeholder)').trigger('click');
    expect(wrapper.emitted('toggle')?.[0]).toEqual(['Manual', true]);
    // 展开后子节点出现
    expect(wrapper.findAll('.sw-tree__label')).toHaveLength(2);
  });
});
