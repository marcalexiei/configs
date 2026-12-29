import type { AtRule, ChildNode, Container, Declaration } from 'postcss';
import stylelint from 'stylelint';
import type { Rule } from 'stylelint';

const ruleName = '@marcalexiei/motion-no-preference';
const mediaParams = '(prefers-reduced-motion: no-preference)';

const messages = stylelint.utils.ruleMessages(ruleName, {
  expected: (property: string) => `Expected "${property}" to be inside "@media ${mediaParams}"`,
});

// not `instanceof`: Stylelint can have its own copy of PostCSS
const isAtRule = (node: ChildNode | Container): node is AtRule => node.type === 'atrule';

const isMotionMedia = (node: ChildNode | Container): node is AtRule =>
  isAtRule(node) &&
  node.name.toLowerCase() === 'media' &&
  node.params.toLowerCase().includes(mediaParams);

function isAllowed(declaration: Declaration): boolean {
  let node: Container | undefined = declaration.parent;
  while (node) {
    if (isMotionMedia(node) || (isAtRule(node) && node.name.toLowerCase().endsWith('keyframes'))) {
      return true;
    }
    node = node.parent as Container | undefined;
  }
  return false;
}

function moveToMedia(declaration: Declaration): void {
  const { parent } = declaration;
  if (!parent) {
    return;
  }
  let media = parent.nodes.find((node) => isMotionMedia(node));
  if (!media) {
    // Sass and CSS nesting want declarations before nested rules.
    const last = parent.nodes.findLast((node) => node.type === 'decl') ?? declaration;
    last.after({ name: 'media', params: mediaParams, nodes: [] });
    media = last.next() as AtRule;
    // Rules that run later need a position to report.
    if (declaration.source) {
      media.source = declaration.source;
    }
  }
  media.append(declaration);
}

const rule: Rule<true> = (primary) => (root, result) => {
  if (!stylelint.utils.validateOptions(result, ruleName, { actual: primary, possible: [true] })) {
    return;
  }
  root.walkDecls(/^(?:transition|animation)(?:-|$)/i, (declaration) => {
    if (declaration.value.trim().toLowerCase() === 'none' || isAllowed(declaration)) {
      return;
    }
    stylelint.utils.report({
      ruleName,
      result,
      node: declaration,
      message: messages.expected,
      messageArgs: [declaration.prop],
      fix: () => {
        moveToMedia(declaration);
      },
    });
  });
};

rule.ruleName = ruleName;
rule.messages = messages;
rule.meta = {
  url: 'https://github.com/marcalexiei/configs/blob/main/packages/stylelint-config/docs/rules/motion-no-preference.md',
  fixable: true,
};

export default stylelint.createPlugin(ruleName, rule);
