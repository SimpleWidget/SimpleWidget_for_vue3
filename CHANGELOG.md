# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and this project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-12-31

First published release of the Vue 3 port.

### Added

- 58 components with a `sw-` prefixed design, written in Vue 3 `<script setup>` + TypeScript.
- `packages/index.ts` exporting every component plus a default Vue plugin
  (`app.use(SimpleWidget)` registers all of them).
- Library build (`es` + `umd`), a single `style.css`, type declarations and the icon font.
- Demo application in `dev/` covering the whole component set.
- Vitest + `@vue/test-utils` test suite (181 tests) covering every component family.
- GitHub Actions workflows for CI and npm publishing.

### Fixed

- The root `pnpm build` was broken (no `index.html` at the repo root); the library build and the
  demo build are now separate scripts and `pnpm build` runs both.
- The icon font was never emitted: the `@font-face` url pointed at a path that did not exist and
  the font was duplicated 20 times in the built CSS. The font is now emitted next to the CSS and
  the `@font-face` is declared exactly once.
- `Button`'s `size` prop used `medium` while every size map uses `middle`, so `size="middle"`
  failed the typecheck and `size="medium"` produced a class without any CSS rule.
- `Dialog`'s `width` prop was declared but never applied to the container.
- `Menu`'s highlight could never move off `defaultActive`.
- `Badge`'s `background` / `color` and `Ripple`'s `startOpacity` / `endOpacity` were declared
  but never used.
- `Avatar` / `Image` had a dead `isLoaded` state.
- `Select` never fired `focus` / `blur` and never rendered a filter input.
- `Tree` ignored `checkedKeys` and `defaultExpandAll`, rendered `☐` instead of a real checkbox
  and used two incompatible expansion key schemes.
- `Steps` provided `current` but no step derived its status from it.
- `Pagination` turned an empty jump input into `NaN` and never implemented `pageSelect`.
- `Slider` had no pointer / mouse / touch handling at all.
- `Upload` never enforced `limit` and leaked its object URLs.
- `Checkbox` / `Radio` emitted on themselves instead of updating their group.
- The theme now consumes the shared design tokens directly instead of deriving colours from the
  base colours, and uses the modern `color.adjust()` / `map.get()` Sass APIs.
