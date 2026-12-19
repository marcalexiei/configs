# @marcalexiei/oxfmt-config

## 2.0.2

### 🧹 Chores

- Move the package to https://github.com/marcalexiei/configs ([#175](https://github.com/marcalexiei/configs/pull/175) by [@marcalexiei](https://github.com/marcalexiei))

## 2.0.1

### Patch Changes

- [#108](https://github.com/marcalexiei/void-0-configs/pull/108) [`22b0dd5`](https://github.com/marcalexiei/void-0-configs/commit/22b0dd51f6544ac8aff93ec854c61b202b6ef29f) - fix: stop publishing source maps
  
  They pointed at sources that are not published.

- [#108](https://github.com/marcalexiei/void-0-configs/pull/108) [`22b0dd5`](https://github.com/marcalexiei/void-0-configs/commit/22b0dd51f6544ac8aff93ec854c61b202b6ef29f) - fix: keep the preset import groups when `sortImports` is `true`
  
  `true` was passed through to oxfmt, which sorted with its own default groups. A
  `sortImports` inside `overrides` is now merged with the preset too.

## 2.0.0

### Major Changes

- [#86](https://github.com/marcalexiei/void-0-configs/pull/86) [`8b06d02`](https://github.com/marcalexiei/void-0-configs/commit/8b06d02c86532c408879ccc5dc293213c770bd42) - feat!: expose a single `defineConfig` function
  
  The package no longer exports the `oxfmtConfig` object (named or default).
  It exports `defineConfig`, which takes a canonical oxfmt config and merges it on top of the preset.
  
  ```diff
  -import { oxfmtConfig } from '@marcalexiei/oxfmt-config';
  +import { defineConfig } from '@marcalexiei/oxfmt-config';
  
  -export default oxfmtConfig;
  +export default defineConfig();
  ```
  
  Top level options replace the preset ones, `sortImports` is merged one level deep and `overrides` are appended to the preset ones.
  
  The preset also gained a `**/*.jsonc` override setting `trailingComma: 'none'`,
  so JSONC files no longer get trailing commas.

## 1.3.0

### Minor Changes

- [#77](https://github.com/marcalexiei/void-0-configs/pull/77) [`6ee5023`](https://github.com/marcalexiei/void-0-configs/commit/6ee5023894bd11a05914a6183caf01261d405ca6) - feat: support oxfmt >= 0.65
  
  Every option this config sets is available in 0.65, and it formats identically
  to 0.66, so consumers on 0.65 no longer need to upgrade to take this config.

## 1.2.1

### Patch Changes

- [#58](https://github.com/marcalexiei/void-0-configs/pull/58) [`e19fcef`](https://github.com/marcalexiei/void-0-configs/commit/e19fcef490acabedb1747f8d5e5bbc80dd3f2c89) Thanks [@marcalexiei](https://github.com/marcalexiei)! - chore: explicitly set all supported oxfmt formatting options

  Pin every JS/TS/JSON/Markdown/YAML option the current oxfmt version supports so
  the config is self-documenting and stays stable if upstream defaults change.
  Formatting output is unchanged.

## 1.2.0

### Minor Changes

- [`0d76e1c`](https://github.com/marcalexiei/void-0-configs/commit/0d76e1c584a7940c43a7d04f0a7a4f76cfc9939e) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat: support oxfmt >= 0.56

### Patch Changes

- [`0d76e1c`](https://github.com/marcalexiei/void-0-configs/commit/0d76e1c584a7940c43a7d04f0a7a4f76cfc9939e) Thanks [@marcalexiei](https://github.com/marcalexiei)! - fix: refine config type exposing a const value

## 1.1.0

### Minor Changes

- [#19](https://github.com/marcalexiei/void-0-configs/pull/19) [`bbc1437`](https://github.com/marcalexiei/void-0-configs/commit/bbc14373db1173622c74d6bf670533f8b7e46fad) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat: handle side effect imports

## 1.0.3

### Patch Changes

- [#18](https://github.com/marcalexiei/void-0-configs/pull/18) [`ca378e3`](https://github.com/marcalexiei/void-0-configs/commit/ca378e3991b69ca6667a33a35d30d97cdfaa8fbf) Thanks [@marcalexiei](https://github.com/marcalexiei)! - fix: correct peerDependencies version range

## 1.0.2

### Patch Changes

- [`8cc0c2c`](https://github.com/marcalexiei/void-0-configs/commit/8cc0c2c330b764e506fb8265058e24bdd9efa7ad) Thanks [@marcalexiei](https://github.com/marcalexiei)! - fix: version bump due to wrong OIDC config on oxlint-config

## 1.0.1

### Patch Changes

- [`df5540e`](https://github.com/marcalexiei/void-0-configs/commit/df5540e85822faa1bf90989a2769208450e70dad) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat: add package meta

## 1.0.0

### Major Changes

- [`40c695b`](https://github.com/marcalexiei/void-0-configs/commit/40c695b36fae6fcbdcf3f6cfed3240b194f7019c) Thanks [@marcalexiei](https://github.com/marcalexiei)! - feat: initial release
