# `@marcalexiei/configs`

[![CI Status][CIBadge]][CIURL]
[![Format: oxfmt][formatBadge]][formatURL]
[![Lint: oxlint][lintBadge]][lintURL]
[![Open issue tracker][issuesBadge]][issuesURL]

[CIBadge]: https://img.shields.io/github/actions/workflow/status/marcalexiei/configs/ci.yml?style=for-the-badge&logo=github&event=push&label=CI
[CIURL]: https://github.com/marcalexiei/configs/actions/workflows/ci.yml
[formatBadge]: https://img.shields.io/badge/format-oxfmt-2C2C2C?style=for-the-badge
[formatURL]: https://oxc.rs/docs/guide/usage/formatter.html
[lintBadge]: https://img.shields.io/badge/lint-oxlint-2C2C2C?style=for-the-badge
[lintURL]: https://oxc.rs/docs/guide/usage/linter.html
[issuesBadge]: https://img.shields.io/github/issues/marcalexiei/configs.svg?style=for-the-badge
[issuesURL]: https://github.com/marcalexiei/configs/issues

My shared configs for ESLint, Prettier, oxlint, oxfmt and Stylelint.

## Packages

### Format

| Package                        | Config                                         | Version                                             | Tool                      |
| :----------------------------- | :--------------------------------------------- | :-------------------------------------------------- | :------------------------ |
| `@marcalexiei/oxfmt-config`    | [config](./packages/oxfmt-config/README.md)    | [![Open on npmx][npmOxfmtBadge]][npmOxfmtURL]       | [`oxfmt`][oxfmtURL]       |
| `@marcalexiei/prettier-config` | [config](./packages/prettier-config/README.md) | [![Open on npmx][npmPrettierBadge]][npmPrettierURL] | [`prettier`][prettierURL] |

### Lint

| Package                         | Config                                          | Version                                               | Tool                        |
| :------------------------------ | :---------------------------------------------- | :---------------------------------------------------- | :-------------------------- |
| `@marcalexiei/eslint-config`    | [config](./packages/eslint-config/README.md)    | [![Open on npmx][npmEslintBadge]][npmEslintURL]       | [`eslint`][eslintURL]       |
| `@marcalexiei/oxlint-config`    | [config](./packages/oxlint-config/README.md)    | [![Open on npmx][npmOxlintBadge]][npmOxlintURL]       | [`oxlint`][oxlintURL]       |
| `@marcalexiei/stylelint-config` | [config](./packages/stylelint-config/README.md) | [![Open on npmx][npmStylelintBadge]][npmStylelintURL] | [`stylelint`][stylelintURL] |

[npmEslintBadge]: https://npmx.dev/api/registry/badge/version/@marcalexiei/eslint-config
[npmEslintURL]: https://npmx.dev/package/@marcalexiei/eslint-config
[npmPrettierBadge]: https://npmx.dev/api/registry/badge/version/@marcalexiei/prettier-config
[npmPrettierURL]: https://npmx.dev/package/@marcalexiei/prettier-config
[npmOxfmtBadge]: https://npmx.dev/api/registry/badge/version/@marcalexiei/oxfmt-config
[npmOxfmtURL]: https://npmx.dev/package/@marcalexiei/oxfmt-config
[npmOxlintBadge]: https://npmx.dev/api/registry/badge/version/@marcalexiei/oxlint-config
[npmOxlintURL]: https://npmx.dev/package/@marcalexiei/oxlint-config
[npmStylelintBadge]: https://npmx.dev/api/registry/badge/version/@marcalexiei/stylelint-config
[npmStylelintURL]: https://npmx.dev/package/@marcalexiei/stylelint-config
[eslintURL]: https://eslint.org
[prettierURL]: https://prettier.io
[oxfmtURL]: https://oxc.rs/docs/guide/usage/formatter.html
[oxlintURL]: https://oxc.rs/docs/guide/usage/linter.html
[stylelintURL]: https://stylelint.io
