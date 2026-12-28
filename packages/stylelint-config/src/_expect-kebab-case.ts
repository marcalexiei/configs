/** Name what a pattern rule reports, instead of showing its regular expression. */
export const expectKebabCase =
  (label: string) =>
  (name: string): string =>
    `Expected ${label} "${name}" to be kebab-case`;
