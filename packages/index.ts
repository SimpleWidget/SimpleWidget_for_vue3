/*
 * @Author: Klein
 * @Date: 2024-04-08 22:49:37
 * @LastEditors: Klein
 * @LastEditTime: 2024-04-09 00:22:22
 * @FilePath: /SimpleWidget_for_vue3/packages/index.ts
 * @Description: SimpleWidget for Vue3 组件库统一出口
 */
import type { App } from 'vue';
import { SAlert } from './base/alert';
import { SAvatar } from './base/avatar';
import { SBackTop } from './base/back-top';
import { SBadge } from './base/badge';
import { SBox } from './base/box';
import { SBreadcrumb } from './base/breadcrumb';
import { SBreadcrumbItem } from './base/breadcrumb-item';
import { SButton } from './base/button';
import { SCalendar } from './base/calendar';
import { SCard } from './base/card';
import { SCheckbox } from './base/checkbox';
import { SCheckboxGroup } from './base/checkbox-group';
import { SConfirmBox } from './base/confirm-box';
import { SCountDown } from './base/count-down';
import { SDatePicker } from './base/date-picker';
import { SDialog } from './base/dialog';
import { SDivider } from './base/divider';
import { SDropdown } from './base/dropdown';
import { SDropdownItem } from './base/dropdown-item';
import { SEmpty } from './base/empty';
import { SForm } from './base/form';
import { SFormItem } from './base/form-item';
import { SIcon } from './base/icon';
import { SImage } from './base/image';
import { SImagePreview } from './base/image-preview';
import { SInfiniteScrolling } from './base/infinite-scrolling';
import { SInput } from './base/input';
import { SInputNumber } from './base/input-number';
import { SLayout } from './base/layout';
import { SLink } from './base/link';
import { SLoading } from './base/loading';
import { SMenu } from './base/menu';
import { SMenuItem } from './base/menu-item';
import { SMessage } from './base/message';
import { SNotification } from './base/notification';
import { SOption } from './base/option';
import { SPagination } from './base/pagination';
import { SProgress } from './base/progress';
import { SRadio } from './base/radio';
import { SRadioGroup } from './base/radio-group';
import { SRipple } from './base/ripple';
import { SSelect } from './base/select';
import { SSkeleton } from './base/skeleton';
import { SSlider } from './base/slider';
import { SSpace } from './base/space';
import { SSteps } from './base/steps';
import { SStepsItem } from './base/steps-item';
import { SSwitch } from './base/switch';
import { STable } from './base/table';
import { STabs } from './base/tabs';
import { STabsItem } from './base/tabs-item';
import { STag } from './base/tag';
import { STextarea } from './base/textarea';
import { STooltip } from './base/tooltip';
import { STree } from './base/tree';
import { STreeNode } from './base/tree-node';
import { SUpload } from './base/upload';
import { SWatermark } from './base/watermark';

// 全局样式(图标字体 + 图标类名), 只引入一次
import './theme/index.scss';

export { showMessage } from './base/message';
export { showNotification } from './base/notification';
export { showConfirmBox } from './base/confirm-box';

export type { TreeNodeData } from './base/tree/types';

/** 所有组件 */
export const components = {
  SAlert,
  SAvatar,
  SBackTop,
  SBadge,
  SBox,
  SBreadcrumb,
  SBreadcrumbItem,
  SButton,
  SCalendar,
  SCard,
  SCheckbox,
  SCheckboxGroup,
  SConfirmBox,
  SCountDown,
  SDatePicker,
  SDialog,
  SDivider,
  SDropdown,
  SDropdownItem,
  SEmpty,
  SForm,
  SFormItem,
  SIcon,
  SImage,
  SImagePreview,
  SInfiniteScrolling,
  SInput,
  SInputNumber,
  SLayout,
  SLink,
  SLoading,
  SMenu,
  SMenuItem,
  SMessage,
  SNotification,
  SOption,
  SPagination,
  SProgress,
  SRadio,
  SRadioGroup,
  SRipple,
  SSelect,
  SSkeleton,
  SSlider,
  SSpace,
  SSteps,
  SStepsItem,
  SSwitch,
  STable,
  STabs,
  STabsItem,
  STag,
  STextarea,
  STooltip,
  STree,
  STreeNode,
  SUpload,
  SWatermark,
};

/** 默认导出: Vue 插件, app.use(SimpleWidget) 即可注册全部组件 */
const SimpleWidget = {
  install(app: App) {
    Object.entries(components).forEach(([name, component]) => {
      app.component(name, component);
    });
  },
};

export {
  SAlert,
  SAvatar,
  SBackTop,
  SBadge,
  SBox,
  SBreadcrumb,
  SBreadcrumbItem,
  SButton,
  SCalendar,
  SCard,
  SCheckbox,
  SCheckboxGroup,
  SConfirmBox,
  SCountDown,
  SDatePicker,
  SDialog,
  SDivider,
  SDropdown,
  SDropdownItem,
  SEmpty,
  SForm,
  SFormItem,
  SIcon,
  SImage,
  SImagePreview,
  SInfiniteScrolling,
  SInput,
  SInputNumber,
  SLayout,
  SLink,
  SLoading,
  SMenu,
  SMenuItem,
  SMessage,
  SNotification,
  SOption,
  SPagination,
  SProgress,
  SRadio,
  SRadioGroup,
  SRipple,
  SSelect,
  SSkeleton,
  SSlider,
  SSpace,
  SSteps,
  SStepsItem,
  SSwitch,
  STable,
  STabs,
  STabsItem,
  STag,
  STextarea,
  STooltip,
  STree,
  STreeNode,
  SUpload,
  SWatermark,
};

export default SimpleWidget;
