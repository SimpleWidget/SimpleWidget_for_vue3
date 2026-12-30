# SimpleWidget for Vue 3

[![npm](https://img.shields.io/npm/v/simplewidget-for-vue3.svg)](https://www.npmjs.com/package/simplewidget-for-vue3)
[![license](https://img.shields.io/npm/l/simplewidget-for-vue3.svg)](./LICENSE)

SimpleWidget is a cross-framework UI component library. This repository holds the **Vue 3** port —
it is the reference implementation, the Vue 2 and React ports are kept in line with it.

- 58 components, written in Vue 3 `<script setup>` + TypeScript
- Theme driven by the shared [design tokens](../design-tokens) (`tokens.json` is the single source of truth)
- Ships ES + UMD bundles, type declarations and the icon font

## Install

```bash
pnpm add simplewidget-for-vue3
# or
npm install simplewidget-for-vue3
```

`vue@^3.2` is a peer dependency, it is not bundled.

## Quick start

Register every component at once:

```ts
import { createApp } from 'vue';
import SimpleWidget from 'simplewidget-for-vue3';
import 'simplewidget-for-vue3/style.css';

const app = createApp(App);
app.use(SimpleWidget);
app.mount('#app');
```

Or import only what you need:

```ts
import { SButton, SInput } from 'simplewidget-for-vue3';
import 'simplewidget-for-vue3/style.css';

export default {
  components: { SButton, SInput },
};
```

Every component also ships its own `install`, so a single component can be registered on its own:

```ts
import { SButton } from 'simplewidget-for-vue3';

app.use(SButton);
```

### Imperative helpers

```ts
import { showMessage, showNotification, showConfirmBox } from 'simplewidget-for-vue3';

showMessage({ message: 'saved', type: 'success' });
showNotification({ title: 'Notice', message: 'something happened' });
showConfirmBox({
  title: 'Delete',
  content: 'Are you sure?',
  onConfirm: () => remove(),
});
```

All of them render the user supplied strings as **text**, never as HTML.

## Components

| | | |
| --- | --- | --- |
| Alert | Avatar | BackTop |
| Badge | Box | Breadcrumb / BreadcrumbItem |
| Button | Calendar | Card |
| Checkbox / CheckboxGroup | ConfirmBox | CountDown |
| DatePicker | Dialog | Divider |
| Dropdown / DropdownItem | Empty | Form / FormItem |
| Icon | Image | ImagePreview |
| InfiniteScrolling | Input / InputNumber | Layout |
| Link | Loading | Menu / MenuItem |
| Message | Notification | Option |
| Pagination | Progress | Radio / RadioGroup |
| Ripple | Select | Skeleton |
| Slider | Space | Steps / StepsItem |
| Switch | Table | Tabs / TabsItem |
| Tag | Textarea | Tooltip |
| Tree / TreeNode | Upload | Watermark |

### Examples

Button:

```vue
<template>
  <SButton type="primary" size="middle" @click="onClick">Save</SButton>
</template>
```

Sizes follow the design tokens: `large` (40px), `middle` (35px), `small` (30px), `mini` (25px).

Input:

```vue
<template>
  <SInput v-model="keyword" placeholder="search" clear show-password @enter="search" />
</template>
```

Select (with filtering):

```vue
<template>
  <SSelect v-model="city" filterable clearable placeholder="pick a city">
    <SOption value="nyc" label="New York" />
    <SOption value="lon" label="London" />
  </SSelect>
</template>
```

Slider:

```vue
<template>
  <SSlider v-model="volume" :min="0" :max="100" :step="5" show-input />
</template>
```

The thumb can be dragged with the mouse, a pen or a finger. `step`, `min`, `max` and `disabled`
are all honoured. Both `update:modelValue` and `change` are emitted on every value change.

Tree:

```vue
<template>
  <STree :data="treeData" show-checkbox default-expand-all @check="onCheck" />
</template>
```

A node is identified by its `nodeKey` field, falling back to its `label` when `nodeKey` is
missing. Checking a node checks all of its descendants, and a partially checked node is
rendered as indeterminate.

Upload:

```vue
<template>
  <SUpload :limit="3" @change="onChange" @exceed="onExceed" />
</template>
```

Files past the `limit` are rejected, an `exceed` event is emitted and a message is shown.
The preview object URLs are revoked when a file is removed and when the component unmounts.

Pagination:

```vue
<template>
  <SPagination :total="120" :page-size="10" :page-select="[10, 20, 50]" show-jump-search @change="onChange" />
</template>
```

## Props / events reference

Every component documents its props and events in the [docs](../docs/components). The most
commonly used ones:

| Component | Prop | Type | Default |
| --- | --- | --- | --- |
| Button | `type` | `primary \| success \| warning \| danger \| info \| text` | – |
| Button | `size` | `large \| middle \| small \| mini` | – |
| Input | `modelValue` | `string \| number` | `''` |
| Select | `filterable` | `boolean` | `false` |
| Slider | `step` | `number` | `1` |
| Tree | `showCheckbox` | `boolean` | `false` |
| Tree | `defaultExpandAll` | `boolean` | `false` |
| Tree | `checkedKeys` | `string[]` | `[]` |
| Upload | `limit` | `number` (`0` = unlimited) | `3` |
| Pagination | `pageSelect` | `number[]` | `[]` |

## Development

```bash
pnpm install       # install the dependencies
pnpm dev           # start the demo app on http://localhost:1216
pnpm run lint      # eslint
pnpm run typecheck # vue-tsc --noEmit
pnpm run test:run  # vitest (single run)
pnpm run build     # typecheck + library build + demo build
```

The demo app lives in [`dev/`](./dev) and doubles as a manual smoke test.
The library build writes to `dist/`:

```
dist/
├── simplewidget.es.js     # ES module bundle
├── simplewidget.umd.js    # UMD bundle
├── style.css              # all the component styles
├── sw-icons.woff|ttf     # the icon font
└── types/                 # type declarations
```

## Browser support

| Browser | Supported |
| --- | --- |
| Chrome | >= 87 |
| Edge | >= 88 |
| Firefox | >= 78 |
| Safari | >= 14 |
| iOS Safari | >= 14 |
| Android Browser | >= 87 |

The library needs a modern browser: it uses ES2019+, CSS custom properties, `Intl`-free
date handling and Pointer Events (with a mouse/touch fallback) for the slider.

## Contributing

1. Fork the repository and create a branch.
2. `pnpm install`
3. Make your change, add tests and make sure `pnpm run lint`, `pnpm run typecheck` and
   `pnpm run test:run` all pass.
4. Commit with a [conventional commit](https://www.conventionalcommits.org/) message, the
   `commit-msg` hook enforces the format.
5. Open a pull request.

Please keep the Vue 2 and React ports in mind: Vue 3 is the reference implementation, so a
behavioural change here should be ported there.

## License

[MIT](./LICENSE)
