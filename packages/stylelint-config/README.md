# `@marcalexiei/stylelint-config`

A strict Stylelint config for CSS and SCSS. It extends no other config: every rule it turns on is listed in [`src`](./src), and it adds [a few of its own](#rules).
Formatting is left to the formatter: no rule checks spacing or blank lines.

## Install

```sh
pnpm i --save-dev stylelint @marcalexiei/stylelint-config
```

## Usage

### CSS

```js
// stylelint.config.js
export default {
  extends: ['@marcalexiei/stylelint-config'],
};
```

### SCSS

```js
export default {
  extends: ['@marcalexiei/stylelint-config/scss'],
};
```

For both, extend the `scss` config in `overrides`:

```js
export default {
  extends: ['@marcalexiei/stylelint-config'],
  overrides: [
    {
      files: ['**/*.scss'],
      extends: ['@marcalexiei/stylelint-config/scss'],
    },
  ],
};
```

## Custom properties

Colors have to come from custom properties, and an unknown custom property is reported.
If yours are in another file, name it in `referenceFiles`:

```js
export default {
  extends: ['@marcalexiei/stylelint-config/scss'],
  referenceFiles: { files: 'src/style.scss', customSyntax: 'postcss-scss' },
};
```

## Property order

Properties are grouped by type: position, layout, box model, typography, visual, SVG, motion, interaction.
`stylelint --fix` sorts them.

A block starts with its custom properties, and nested rules come last. In SCSS, `$variables` come first, and `@extend` and `@include` go before the declarations.
Check what `--fix` moved: moving an `@include` can change which value wins, and a `$variable`, `@if` or `@content` between declarations can end up after the code that needs it ([stylelint-order#200](https://github.com/hudochenkov/stylelint-order/issues/200)).

## Rules

Rules for what Stylelint and `stylelint-scss` can't check:

<!-- begin auto-generated rules list -->

Key: ✅ in the base config, 🔧 can be fixed automatically.

| Rule                                                                     | Description                                                                                       | ✅  | 🔧  |
| :----------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------ | :-: | :-: |
| [`motion-no-preference`](./docs/rules/motion-no-preference.md)           | Require transitions and animations to be inside `@media (prefers-reduced-motion: no-preference)`. | ✅  | 🔧  |
| [`theme-no-missing-property`](./docs/rules/theme-no-missing-property.md) | Disallow custom properties that are set for one `[data-theme]` but not for the others.            | ✅  |     |

<!-- end auto-generated rules list -->

## Disable comments

A `stylelint-disable` comment has to name its rules, give a reason, and suppress something:

```css
/* stylelint-disable-next-line declaration-no-important -- has to beat any `display` */
```
