import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(__dirname, '..');
const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf-8'));

const distExists = existsSync(resolve(root, 'dist/simplewidget.es.js'));

describe('package manifest', () => {
  it('is publishable', () => {
    expect(pkg.private).toBe(false);
    expect(pkg.name).toBe('simplewidget-for-vue3');
    expect(pkg.version).toBe('0.1.0');
    expect(pkg.license).toBe('MIT');
    expect(pkg.description).toBeTruthy();
    expect(pkg.author.email).toBe('cheungkooho@gmail.com');
    expect(pkg.repository.url).toContain('SimpleWidget_for_vue3');
    expect(pkg.homepage).toBeTruthy();
    expect(pkg.bugs.url).toBeTruthy();
    expect(pkg.keywords.length).toBeGreaterThan(0);
    expect(pkg.files).toContain('dist');
    expect(pkg.publishConfig.access).toBe('public');
  });

  it('declares vue as a peer dependency', () => {
    expect(pkg.peerDependencies.vue).toBe('^3.2.0');
    expect(pkg.dependencies?.vue).toBeUndefined();
  });

  it('exposes import / require / types', () => {
    expect(pkg.exports['.'].import).toBeTruthy();
    expect(pkg.exports['.'].require).toBeTruthy();
    expect(pkg.exports['.'].types).toBeTruthy();
    expect(pkg.exports['./style.css']).toBeTruthy();
  });

  it('ships the docs', () => {
    expect(existsSync(resolve(root, 'README.md'))).toBe(true);
    expect(existsSync(resolve(root, 'LICENSE'))).toBe(true);
    expect(existsSync(resolve(root, 'CHANGELOG.md'))).toBe(true);
  });
});

describe.skipIf(!distExists)('built package', () => {
  it('emits every file referenced by package.json', () => {
    const paths = [
      pkg.main,
      pkg.module,
      pkg.types,
      pkg.exports['.'].import,
      pkg.exports['.'].require,
      pkg.exports['.'].types,
      pkg.exports['./style.css'],
    ];
    paths.forEach((path) => {
      expect(existsSync(resolve(root, path)), `${path} is missing`).toBe(true);
    });
  });

  it('ships the icon font and references it from the css', () => {
    const css = readFileSync(resolve(root, pkg.exports['./style.css']), 'utf-8');
    const fontFaces = css.match(/@font-face/g) ?? [];
    expect(fontFaces).toHaveLength(1);

    const url = css.match(/url\(([^)]*sw-icons[^)]*)\)/);
    expect(url).toBeTruthy();
    const fontPath = resolve(root, 'dist', url![1].replace(/^\.\//, ''));
    expect(existsSync(fontPath)).toBe(true);
  });

  it('exports all the components from the bundle', async () => {
    const mod = await import(resolve(root, pkg.module));
    const names = Object.keys(mod).filter((name) => /^S[A-Z]/.test(name));
    expect(names).toHaveLength(58);
    expect(Object.keys(mod.components)).toHaveLength(58);
    expect(typeof mod.default.install).toBe('function');
  });
});
