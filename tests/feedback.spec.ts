import { describe, it, expect, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import { SAlert } from '../packages/base/alert';
import { SMessage } from '../packages/base/message';
import { SNotification } from '../packages/base/notification';
import { SConfirmBox } from '../packages/base/confirm-box';
import { SDialog } from '../packages/base/dialog';
import { STooltip } from '../packages/base/tooltip';
import { SRipple } from '../packages/base/ripple';
import { SSteps } from '../packages/base/steps';
import { SStepsItem } from '../packages/base/steps-item';

describe('SAlert', () => {
  it('renders the title and the content', () => {
    const wrapper = mount(SAlert, { props: { title: 'title' }, slots: { default: 'body' } });
    expect(wrapper.find('.sw-alert__title').text()).toBe('title');
    expect(wrapper.find('.sw-alert__sub-title').text()).toBe('body');
  });

  it('applies the type class', () => {
    const wrapper = mount(SAlert, { props: { type: 'success' } });
    expect(wrapper.find('.sw-alert').classes()).toContain('sw-alert__success');
  });

  it('closes itself', async () => {
    const wrapper = mount(SAlert, { props: { close: true } });
    await wrapper.find('.sw-alert__close').trigger('click');
    expect(wrapper.find('.sw-alert').exists()).toBe(false);
  });
});

describe('SMessage', () => {
  it('renders the message text', () => {
    const wrapper = mount(SMessage, { props: { message: 'hello' } });
    expect(wrapper.find('.sw-message__text').text()).toBe('hello');
    expect(wrapper.find('.sw-message').classes()).toContain('sw-message');
  });

  it('applies the type and the placement', () => {
    const wrapper = mount(SMessage, { props: { message: 'x', type: 'success', placement: 'bottom' } });
    expect(wrapper.find('.sw-message').classes()).toContain('sw-message__success');
    expect(wrapper.find('.sw-message').classes()).toContain('sw-message__bottom');
  });

  it('escapes html in the message', () => {
    const wrapper = mount(SMessage, { props: { message: '<img src=x onerror="alert(1)">' } });
    expect(wrapper.find('.sw-message__text').element.querySelector('img')).toBeNull();
    expect(wrapper.find('.sw-message__text').text()).toContain('<img src=x');
  });

  it('emits close when the close button is clicked', async () => {
    const wrapper = mount(SMessage, { props: { message: 'x', close: true } });
    await wrapper.find('.sw-message__close').trigger('click');
    expect(wrapper.emitted('close')).toBeTruthy();
  });
});

describe('SNotification', () => {
  it('renders the title and the message', () => {
    const wrapper = mount(SNotification, { props: { title: 't', message: 'm' } });
    expect(wrapper.find('.sw-notification__title').text()).toBe('t');
    expect(wrapper.find('.sw-notification__message').text()).toBe('m');
  });

  it('escapes html in the message', () => {
    const wrapper = mount(SNotification, { props: { message: '<script>alert(1)</script>' } });
    expect(wrapper.find('.sw-notification__message').element.querySelector('script')).toBeNull();
  });
});

describe('SConfirmBox', () => {
  it('renders the title and the content', () => {
    const wrapper = mount(SConfirmBox, {
      props: { show: true, title: 't', content: 'c' },
      global: { stubs: { teleport: true } },
    });
    expect(wrapper.find('.sw-confirm-box__title').text()).toBe('t');
    expect(wrapper.find('.sw-confirm-box__body').text()).toBe('c');
  });

  it('calls onConfirm and closes', async () => {
    const onConfirm = vi.fn();
    const wrapper = mount(SConfirmBox, {
      props: { show: true, content: 'c', onConfirm },
      global: { stubs: { teleport: true } },
    });
    const buttons = wrapper.findAll('.sw-confirm-box__footer button');
    await buttons[1].trigger('click');
    expect(onConfirm).toHaveBeenCalled();
    expect(wrapper.emitted('update:show')?.[0]).toEqual([false]);
  });

  it('calls onCancel and closes', async () => {
    const onCancel = vi.fn();
    const wrapper = mount(SConfirmBox, {
      props: { show: true, content: 'c', onCancel },
      global: { stubs: { teleport: true } },
    });
    const buttons = wrapper.findAll('.sw-confirm-box__footer button');
    await buttons[0].trigger('click');
    expect(onCancel).toHaveBeenCalled();
    expect(wrapper.emitted('update:show')?.[0]).toEqual([false]);
  });

  it('escapes html in the content', () => {
    const wrapper = mount(SConfirmBox, {
      props: { show: true, content: '<b>x</b>' },
      global: { stubs: { teleport: true } },
    });
    expect(wrapper.find('.sw-confirm-box__body').element.querySelector('b')).toBeNull();
  });
});

describe('SDialog', () => {
  it('renders the title', () => {
    const wrapper = mount(SDialog, { props: { visible: true, title: 'hello' } });
    expect(wrapper.find('.sw-dialog__header-center').text()).toBe('hello');
  });

  it('applies the width to the container', () => {
    const wrapper = mount(SDialog, { props: { visible: true, width: 400 } });
    expect((wrapper.find('.sw-dialog__container').element as HTMLElement).style.width).toBe('400px');
  });

  it('applies a string width', () => {
    const wrapper = mount(SDialog, { props: { visible: true, width: '50%' } });
    expect((wrapper.find('.sw-dialog__container').element as HTMLElement).style.width).toBe('50%');
  });

  it('does not set a width when it is not given', () => {
    const wrapper = mount(SDialog, { props: { visible: true } });
    expect((wrapper.find('.sw-dialog__container').element as HTMLElement).style.width).toBe('');
  });

  it('closes when the mask is clicked', async () => {
    const wrapper = mount(SDialog, { props: { visible: true } });
    await wrapper.find('.sw-dialog__mask').trigger('click');
    expect(wrapper.emitted('update:visible')?.[0]).toEqual([false]);
    expect(wrapper.emitted('close')).toBeTruthy();
  });

  it('does not close on the mask when maskClose is false', async () => {
    const wrapper = mount(SDialog, { props: { visible: true, maskClose: false } });
    await wrapper.find('.sw-dialog__mask').trigger('click');
    expect(wrapper.emitted('update:visible')).toBeUndefined();
  });

  it('closes when the close icon is clicked', async () => {
    const wrapper = mount(SDialog, { props: { visible: true } });
    await wrapper.find('.sw-dialog__close').trigger('click');
    expect(wrapper.emitted('close')).toBeTruthy();
  });
});

describe('STooltip', () => {
  it('shows the content on mouse enter', async () => {
    const wrapper = mount(STooltip, { props: { content: 'tip' }, slots: { default: 'hover me' } });
    expect(wrapper.find('.sw-tooltip__content').exists()).toBe(false);
    await wrapper.trigger('mouseenter');
    expect(wrapper.find('.sw-tooltip__content').text()).toBe('tip');
    await wrapper.trigger('mouseleave');
    expect(wrapper.find('.sw-tooltip__content').exists()).toBe(false);
  });
});

describe('SRipple', () => {
  it('creates a ripple element on click', async () => {
    const wrapper = mount(SRipple);
    await wrapper.trigger('click');
    const ripple = wrapper.find('.sw-ripple__animation');
    expect(ripple.exists()).toBe(true);
    expect((ripple.element as HTMLElement).style.getPropertyValue('--sw-ripple-start-opacity')).toBe('0.6');
  });

  it('applies the start / end opacity', async () => {
    const wrapper = mount(SRipple, { props: { startOpacity: 0.9, endOpacity: 0.1 } });
    await wrapper.trigger('click');
    const ripple = wrapper.find('.sw-ripple__animation').element as HTMLElement;
    expect(ripple.style.getPropertyValue('--sw-ripple-start-opacity')).toBe('0.9');
    expect(ripple.style.getPropertyValue('--sw-ripple-end-opacity')).toBe('0.1');
  });

  it('does not create a ripple when disabled', async () => {
    const wrapper = mount(SRipple, { props: { disabled: true } });
    await wrapper.trigger('click');
    expect(wrapper.find('.sw-ripple__animation').exists()).toBe(false);
  });
});

describe('SSteps', () => {
  const mountSteps = (current: number) =>
    mount(SSteps, {
      props: { current },
      slots: { default: '<SStepsItem title="one" /><SStepsItem title="two" /><SStepsItem title="three" />' },
      global: { components: { SStepsItem } },
    });

  it('derives the status from current', () => {
    const wrapper = mountSteps(2);
    const dots = wrapper.findAll('.sw-steps__dot');
    expect(dots[0].classes()).toContain('sw-steps__dot--finish');
    expect(dots[1].classes()).toContain('sw-steps__dot--active');
    expect(dots[2].classes()).toContain('sw-steps__dot--wait');
  });

  it('honours an explicit status', () => {
    const wrapper = mount(SSteps, {
      props: { current: 1 },
      slots: { default: '<SStepsItem title="one" status="error" />' },
      global: { components: { SStepsItem } },
    });
    expect(wrapper.find('.sw-steps__dot').classes()).toContain('sw-steps__dot--error');
  });

  it('renders the title and the description', () => {
    const wrapper = mount(SSteps, {
      props: { current: 1 },
      slots: { default: '<SStepsItem title="one" description="desc" />' },
      global: { components: { SStepsItem } },
    });
    expect(wrapper.find('.sw-steps__title').text()).toBe('one');
    expect(wrapper.find('.sw-steps__description').text()).toBe('desc');
  });
});
