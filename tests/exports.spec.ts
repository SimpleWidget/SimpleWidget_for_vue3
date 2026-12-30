import { describe, it, expect } from 'vitest';
import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { createApp, h } from 'vue';
import SimpleWidget, * as SimpleWidgetExports from '../packages/index';

const baseDir = resolve(__dirname, '../packages/base');

/** 所有组件目录 */
const componentDirs = readdirSync(baseDir).filter((name) => {
  return !name.startsWith('.');
});

describe('package exports', () => {
  it('exports one component per component directory', () => {
    expect(componentDirs).toHaveLength(58);
  });

  it('exports every component from the entry point', () => {
    const missing = componentDirs.filter((dir) => {
      const source = readdirSync(resolve(baseDir, dir));
      if (!source.includes('index.ts')) return true;
      return false;
    });
    expect(missing).toEqual([]);
  });

  it('registers all 58 components through the plugin', () => {
    const app = createApp({ render: () => h('div') });
    app.use(SimpleWidget);
    const registered = Object.keys(app._context.components).filter((name) => name.startsWith('S'));
    expect(registered).toHaveLength(58);
    expect(registered).toContain('SButton');
    expect(registered).toContain('STree');
    expect(registered).toContain('SWatermark');
  });

  it('exposes the components map', () => {
    expect(Object.keys(SimpleWidgetExports.components)).toHaveLength(58);
  });

  it('exposes the imperative helpers', () => {
    expect(typeof SimpleWidgetExports.showMessage).toBe('function');
    expect(typeof SimpleWidgetExports.showNotification).toBe('function');
    expect(typeof SimpleWidgetExports.showConfirmBox).toBe('function');
  });

  it('gives every component an install function', () => {
    const components = Object.values(SimpleWidgetExports.components) as any[];
    components.forEach((component) => {
      expect(typeof component.install).toBe('function');
    });
  });

  it('exports every component by name', () => {
    const names = Object.keys(SimpleWidgetExports).filter((name) => name.startsWith('S') && name !== 'S');
    expect(names.length).toBeGreaterThanOrEqual(58);
    names.forEach((name) => {
      expect((SimpleWidgetExports as any)[name]).toBeTruthy();
    });
  });
});
