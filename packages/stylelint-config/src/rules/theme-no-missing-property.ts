import type { Declaration } from 'postcss';
import stylelint from 'stylelint';
import type { Rule } from 'stylelint';

const ruleName = '@marcalexiei/theme-no-missing-property';

const messages = stylelint.utils.ruleMessages(ruleName, {
  expected: (property: string, theme: string) =>
    `Expected "${property}" to be set for ${theme} too`,
});

const themePattern = /\[data-theme=["']?(?<theme>[\w-]+)["']?\]/;

const rule: Rule<true> = (primary) => (root, result) => {
  if (!stylelint.utils.validateOptions(result, ruleName, { actual: primary, possible: [true] })) {
    return;
  }

  const defaults = new Set<string>();
  const themes = new Map<string, Map<string, Declaration>>();
  root.walkDecls(/^--/, (declaration) => {
    const { parent } = declaration;
    if (parent?.type !== 'rule') {
      return;
    }
    const { selector } = parent as unknown as { selector: string };
    const theme = themePattern.exec(selector)?.groups?.theme;
    if (theme !== undefined) {
      const properties = themes.get(theme) ?? new Map<string, Declaration>();
      themes.set(theme, properties.set(declaration.prop, declaration));
    } else if (selector === ':root') {
      defaults.add(declaration.prop);
    }
  });

  for (const [theme, properties] of themes) {
    // With a single theme, `:root` is the other one.
    const others = [...themes].filter(([name]) => name !== theme);
    for (const [property, node] of properties) {
      const missing =
        others.length === 0 ? '":root"' : others.find(([, other]) => !other.has(property))?.[0];
      if (missing !== undefined && !defaults.has(property)) {
        stylelint.utils.report({
          ruleName,
          result,
          node,
          message: messages.expected,
          messageArgs: [property, others.length === 0 ? missing : `the "${missing}" theme`],
        });
      }
    }
  }
};

rule.ruleName = ruleName;
rule.messages = messages;
rule.meta = {
  url: 'https://github.com/marcalexiei/configs/blob/main/packages/stylelint-config/docs/rules/theme-no-missing-property.md',
};

export default stylelint.createPlugin(ruleName, rule);
