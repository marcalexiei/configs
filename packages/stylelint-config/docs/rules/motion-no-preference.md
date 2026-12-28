# motion-no-preference

Require transitions and animations to be inside `@media (prefers-reduced-motion: no-preference)`.

<!-- begin auto-generated rule notices -->

The [`fix` option](https://stylelint.io/user-guide/options#fix) can automatically fix problems reported by this rule.

<!-- end auto-generated rule notices -->

```scss
a {
  transition: color 300ms; // reported

  @media (prefers-reduced-motion: no-preference) {
    transition: color 300ms; // fine
  }
}
```

`none` is always fine, and so is anything in `@keyframes`.
