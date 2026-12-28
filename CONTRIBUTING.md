# Contributing

## Setup

<https://marcalexiei.github.io/contribute/setup-pnpm-nvm.html>

## Tests

The ESLint and oxlint tests run against the built packages, so build first:

```shell
pnpm run build && pnpm run test
```

```shell
pnpm --filter="@marcalexiei/oxlint-config" run rules:check
pnpm --filter="@marcalexiei/stylelint-config" run rules:check
```

## Commit rules

<https://marcalexiei.github.io/contribute/commit-rules.html>

## Release

1. Merge the `chore: release` pull request: CI stages the new versions on npm.
2. Approve them on npm.
3. Run the `Release Tags` workflow: it creates the tags and the GitHub releases.
