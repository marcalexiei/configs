# theme-no-missing-property

Disallow custom properties that are set for one `[data-theme]` but not for the others.

```css
[data-theme='dark'] {
  --bg: #000;
  --text: #fff; /* reported, as the light theme has no `--text` */
}

[data-theme='light'] {
  --bg: #fff;
}
```

A property set in `:root` is fine, as every theme gets it. If a file has a single theme, `:root` counts as the other one.
