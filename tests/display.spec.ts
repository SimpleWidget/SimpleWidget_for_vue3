import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import { SBadge } from '../packages/base/badge';
import { STag } from '../packages/base/tag';
import { SIcon } from '../packages/base/icon';
import { SAvatar } from '../packages/base/avatar';
import { SImage } from '../packages/base/image';
import { SImagePreview } from '../packages/base/image-preview';
import { SCard } from '../packages/base/card';
import { SProgress } from '../packages/base/progress';
import { SLoading } from '../packages/base/loading';
import { SSkeleton } from '../packages/base/skeleton';
import { SEmpty } from '../packages/base/empty';
import { SDivider } from '../packages/base/divider';
import { SSpace } from '../packages/base/space';
import { SBox } from '../packages/base/box';
import { SLayout } from '../packages/base/layout';
import { SLink } from '../packages/base/link';
import { SBreadcrumb } from '../packages/base/breadcrumb';
import { SBreadcrumbItem } from '../packages/base/breadcrumb-item';
import { SDropdown } from '../packages/base/dropdown';
import { SDropdownItem } from '../packages/base/dropdown-item';
import { SMenu } from '../packages/base/menu';
import { SMenuItem } from '../packages/base/menu-item';

describe('SBadge', () => {
  it('renders the value', () => {
    const wrapper = mount(SBadge, { props: { value: 5 } });
    expect(wrapper.find('.sw-badge__content').text()).toBe('5');
  });

  it('caps the value at max', () => {
    const wrapper = mount(SBadge, { props: { value: 100, max: 99 } });
    expect(wrapper.find('.sw-badge__content').text()).toBe('99+');
  });

  it('hides the badge when the value is empty', () => {
    const wrapper = mount(SBadge, { props: { value: '' } });
    expect(wrapper.find('.sw-badge__content').exists()).toBe(false);
  });

  it('applies the background and the color', () => {
    const wrapper = mount(SBadge, { props: { value: 1, background: 'rgb(1, 2, 3)', color: 'rgb(4, 5, 6)' } });
    const style = (wrapper.find('.sw-badge__content').element as HTMLElement).style;
    expect(style.backgroundColor).toBe('rgb(1, 2, 3)');
    expect(style.color).toBe('rgb(4, 5, 6)');
  });
});

describe('STag', () => {
  it('renders the slot and the type class', () => {
    const wrapper = mount(STag, { props: { type: 'success' }, slots: { default: 'tag' } });
    expect(wrapper.text()).toBe('tag');
    expect(wrapper.classes()).toContain('sw-tag-success');
  });

  it('applies the size class', () => {
    const wrapper = mount(STag, { props: { size: 'small' } });
    expect(wrapper.classes()).toContain('sw-tag-small');
  });

  it('emits close', async () => {
    const wrapper = mount(STag, { props: { close: true } });
    await wrapper.find('.sw-tag__close').trigger('click');
    expect(wrapper.emitted('close')).toBeTruthy();
  });

  it('applies the custom background and color', () => {
    const wrapper = mount(STag, { props: { background: 'rgb(1, 2, 3)', color: 'rgb(4, 5, 6)' } });
    const style = (wrapper.element as HTMLElement).style;
    expect(style.backgroundColor).toBe('rgb(1, 2, 3)');
    expect(style.color).toBe('rgb(4, 5, 6)');
  });
});

describe('SIcon', () => {
  it('renders the icon class', () => {
    const wrapper = mount(SIcon, { props: { name: 'close' } });
    expect(wrapper.classes()).toContain('sw-icon-close');
  });
});

describe('SAvatar', () => {
  it('renders the image', () => {
    const wrapper = mount(SAvatar, { props: { src: 'a.png', alt: 'avatar' } });
    expect(wrapper.find('img').attributes('src')).toBe('a.png');
    expect(wrapper.find('img').attributes('alt')).toBe('avatar');
  });

  it('renders the text when there is no image', () => {
    const wrapper = mount(SAvatar, { props: { text: 'ab' } });
    expect(wrapper.find('.sw-avatar__text').text()).toBe('ab');
  });

  it('shows the error state when the image fails to load', async () => {
    const wrapper = mount(SAvatar, { props: { src: 'a.png', alt: 'broken' } });
    await wrapper.find('img').trigger('error');
    expect(wrapper.find('.sw-avatar__error').exists()).toBe(true);
  });

  it('marks the avatar as loaded once the image is loaded', async () => {
    const wrapper = mount(SAvatar, { props: { src: 'a.png' } });
    await wrapper.find('img').trigger('load');
    expect(wrapper.classes()).toContain('sw-avatar--loaded');
  });

  it('applies a numeric size', () => {
    const wrapper = mount(SAvatar, { props: { size: 60 } });
    expect((wrapper.element as HTMLElement).style.width).toBe('60px');
  });
});

describe('SImage', () => {
  it('renders the image', () => {
    const wrapper = mount(SImage, { props: { src: 'a.png' } });
    expect(wrapper.find('img').attributes('src')).toBe('a.png');
    expect(wrapper.find('.sw-image__img').exists()).toBe(true);
  });

  it('shows the error slot when the image fails', async () => {
    const wrapper = mount(SImage, { props: { src: 'a.png' } });
    await wrapper.find('img').trigger('error');
    expect(wrapper.find('.sw-image__error').exists()).toBe(true);
  });
});

describe('SImagePreview', () => {
  it('opens the preview on click and closes it again', async () => {
    const wrapper = mount(SImagePreview, { props: { src: 'a.png' }, global: { stubs: { teleport: true } } });
    await wrapper.find('img').trigger('click');
    expect(wrapper.find('.sw-image-preview__mask').exists()).toBe(true);
    await wrapper.find('.sw-image-preview__mask').trigger('click');
    expect(wrapper.find('.sw-image-preview__mask').exists()).toBe(false);
  });
});

describe('SCard', () => {
  it('renders the title and the body', () => {
    const wrapper = mount(SCard, { props: { title: 'card' }, slots: { default: 'body' } });
    expect(wrapper.find('.sw-card__title').text()).toBe('card');
    expect(wrapper.find('.sw-card__body').text()).toBe('body');
  });

  it('emits close', async () => {
    const wrapper = mount(SCard, { props: { close: true, title: 'card' } });
    await wrapper.find('.sw-card__close').trigger('click');
    expect(wrapper.emitted('close')).toBeTruthy();
  });
});

describe('SProgress', () => {
  it('renders the percentage', () => {
    const wrapper = mount(SProgress, { props: { percentage: 40 } });
    expect(wrapper.find('.sw-progress__text').text()).toBe('40%');
    expect((wrapper.find('.sw-progress__bar').element as HTMLElement).style.width).toBe('40%');
  });

  it('clamps the percentage', () => {
    const wrapper = mount(SProgress, { props: { percentage: 120 } });
    expect(wrapper.find('.sw-progress__text').text()).toBe('100%');
  });
});

describe('SLoading', () => {
  it('renders nothing when it is not visible', () => {
    const wrapper = mount(SLoading);
    expect(wrapper.find('.sw-loading').exists()).toBe(false);
  });

  it('renders the spinner', () => {
    const wrapper = mount(SLoading, { props: { visible: true } });
    expect(wrapper.find('.sw-loading__spinner').exists()).toBe(true);
  });

  it('renders the text', () => {
    const wrapper = mount(SLoading, { props: { visible: true, text: 'loading' } });
    expect(wrapper.find('.sw-loading__text').text()).toBe('loading');
  });
});

describe('SSkeleton', () => {
  it('renders the requested number of lines', () => {
    const wrapper = mount(SSkeleton, { props: { lines: 3 } });
    expect(wrapper.findAll('.sw-skeleton__item')).toHaveLength(3);
  });

  it('can be animated', () => {
    const wrapper = mount(SSkeleton, { props: { active: true } });
    expect(wrapper.find('.sw-skeleton__item').classes()).toContain('sw-skeleton--active');
  });
});

describe('SEmpty', () => {
  it('renders the default content', () => {
    const wrapper = mount(SEmpty);
    expect(wrapper.find('.sw-empty__content').text()).toBe('暂无数据');
  });

  it('renders a custom content', () => {
    const wrapper = mount(SEmpty, { props: { content: 'nothing' } });
    expect(wrapper.find('.sw-empty__content').text()).toBe('nothing');
  });
});

describe('SDivider', () => {
  it('applies the direction and the color', () => {
    const wrapper = mount(SDivider, { props: { direction: 'vertical', color: 'rgb(1, 2, 3)' } });
    expect(wrapper.classes()).toContain('sw-divider--vertical');
    expect((wrapper.element as HTMLElement).style.backgroundColor).toBe('rgb(1, 2, 3)');
  });
});

describe('SSpace', () => {
  it('applies the size and the direction', () => {
    const wrapper = mount(SSpace, { props: { size: 'small', direction: 'vertical' } });
    expect(wrapper.classes()).toContain('sw-space--small');
    expect(wrapper.classes()).toContain('sw-space--vertical');
  });
});

describe('SBox', () => {
  it('applies the padding, the margin and the modifiers', () => {
    const wrapper = mount(SBox, { props: { padding: 10, margin: '1rem', border: true, radius: true } });
    const style = (wrapper.element as HTMLElement).style;
    expect(style.padding).toBe('10px');
    expect(style.margin).toBe('1rem');
    expect(wrapper.classes()).toContain('sw-box--border');
    expect(wrapper.classes()).toContain('sw-box--radius');
  });
});

describe('SLayout', () => {
  it('renders the layout', () => {
    const wrapper = mount(SLayout, { slots: { default: 'content' } });
    expect(wrapper.find('.sw-layout').exists()).toBe(true);
    expect(wrapper.text()).toBe('content');
  });
});

describe('SLink', () => {
  it('renders an anchor', () => {
    const wrapper = mount(SLink, { props: { href: 'https://vuejs.org' }, slots: { default: 'vue' } });
    expect(wrapper.find('a').attributes('href')).toBe('https://vuejs.org');
  });

  it('does not link when it is disabled', () => {
    const wrapper = mount(SLink, { props: { href: '#', disabled: true } });
    expect(wrapper.find('a').attributes('href')).toBeUndefined();
    expect(wrapper.classes()).toContain('sw-link--disabled');
  });
});

describe('SBreadcrumb', () => {
  it('renders the items and the separator', () => {
    const wrapper = mount(SBreadcrumb, {
      slots: { default: '<SBreadcrumbItem to="/a">A</SBreadcrumbItem><SBreadcrumbItem>B</SBreadcrumbItem>' },
      global: { components: { SBreadcrumbItem } },
    });
    expect(wrapper.findAll('.sw-breadcrumb__item')).toHaveLength(2);
    expect(wrapper.find('a').attributes('href')).toBe('/a');
  });
});

describe('SDropdown', () => {
  it('opens on hover', async () => {
    const wrapper = mount(SDropdown, { slots: { trigger: 'open', default: 'menu' } });
    expect(wrapper.find('.sw-dropdown').classes()).not.toContain('sw-dropdown--show');
    await wrapper.trigger('mouseenter');
    expect(wrapper.find('.sw-dropdown').classes()).toContain('sw-dropdown--show');
  });

  it('opens on click when the trigger is click', async () => {
    const wrapper = mount(SDropdown, { props: { trigger: 'click' }, slots: { trigger: 'open', default: 'menu' } });
    await wrapper.find('.sw-dropdown__trigger').trigger('click');
    expect(wrapper.find('.sw-dropdown').classes()).toContain('sw-dropdown--show');
  });
});

describe('SDropdownItem', () => {
  it('emits click', async () => {
    const wrapper = mount(SDropdownItem, { slots: { default: 'item' } });
    await wrapper.trigger('click');
    expect(wrapper.emitted('click')).toBeTruthy();
  });

  it('does not emit when disabled', async () => {
    const wrapper = mount(SDropdownItem, { props: { disabled: true } });
    await wrapper.trigger('click');
    expect(wrapper.emitted('click')).toBeUndefined();
  });
});

describe('SMenu', () => {
  const mountMenu = (defaultActive = 'a') =>
    mount(SMenu, {
      props: { defaultActive },
      slots: { default: '<SMenuItem index="a">A</SMenuItem><SMenuItem index="b">B</SMenuItem>' },
      global: { components: { SMenuItem } },
    });

  it('marks the default active item', () => {
    const wrapper = mountMenu('b');
    const items = wrapper.findAll('.sw-menu__item');
    expect(items[0].classes()).not.toContain('sw-menu__item--active');
    expect(items[1].classes()).toContain('sw-menu__item--active');
  });

  it('moves the highlight when an item is clicked', async () => {
    const wrapper = mountMenu('a');
    await wrapper.findAll('.sw-menu__item')[1].trigger('click');
    const items = wrapper.findAll('.sw-menu__item');
    expect(items[0].classes()).not.toContain('sw-menu__item--active');
    expect(items[1].classes()).toContain('sw-menu__item--active');
    expect(wrapper.emitted('select')?.[0]).toEqual(['b']);
  });

  it('re-syncs the highlight when defaultActive changes', async () => {
    const wrapper = mountMenu('a');
    await wrapper.setProps({ defaultActive: 'b' });
    const items = wrapper.findAll('.sw-menu__item');
    expect(items[1].classes()).toContain('sw-menu__item--active');
  });

  it('does not select a disabled item', async () => {
    const wrapper = mount(SMenu, {
      props: { defaultActive: '' },
      slots: { default: '<SMenuItem index="a" disabled>A</SMenuItem>' },
      global: { components: { SMenuItem } },
    });
    await wrapper.find('.sw-menu__item').trigger('click');
    expect(wrapper.emitted('select')).toBeUndefined();
  });
});

describe('URL sanitising', () => {
  it('blocks javascript: urls on SLink', () => {
    const wrapper = mount(SLink, { props: { href: 'javascript:alert(1)' } });
    expect(wrapper.find('a').attributes('href')).toBeUndefined();
  });

  it('blocks javascript: urls on SBreadcrumbItem', () => {
    const wrapper = mount(SBreadcrumbItem, { props: { to: 'javascript:alert(1)' } });
    expect(wrapper.find('a').exists()).toBe(false);
  });

  it('keeps normal urls', () => {
    const wrapper = mount(SLink, { props: { href: 'https://vuejs.org' } });
    expect(wrapper.find('a').attributes('href')).toBe('https://vuejs.org');
  });
});
