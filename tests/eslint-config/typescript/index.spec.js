// @ts-check
import assert from 'node:assert';
import { describe, it } from 'node:test';

import { ESLint } from 'eslint';

const eslint = new ESLint();

describe('generic', () => {
  it('no errors', async () => {
    const result = await eslint.lintFiles(['./fixtures/generic']);
    const errorCounter = result.reduce((sum, { errorCount }) => sum + errorCount, 0);
    assert.strictEqual(errorCounter, 0, 'no errors should be found');
  });
});

describe('import', () => {
  it('throws error', async () => {
    const result = await eslint.lintFiles(['./fixtures/import']);

    assert.strictEqual(result.length, 1);

    const [firstFile] = result;

    assert.strictEqual(firstFile.errorCount, 1);

    const [importOrderError] = firstFile.messages;

    assert.strictEqual(importOrderError.ruleId, 'import-x/order');
    assert.strictEqual(importOrderError.messageId, 'noLineWithinGroup');
  });
});

describe('import-x/extensions', () => {
  it('allows `.js` specifiers resolving to `.ts` files', async () => {
    const result = await eslint.lintFiles(['./fixtures/import-extension-alias']);
    const messages = result.flatMap((el) => el.messages);

    assert.deepStrictEqual(messages, []);
  });
});

describe('import/no-cycle', () => {
  it('throw error', async () => {
    const result = await eslint.lintFiles(['./fixtures/import-no-cycle']);

    assert.strictEqual(result.length, 2);
    assert.strictEqual(
      result.every((el) => el.errorCount === 1),
      true,
      'one error for each file',
    );
    assert.strictEqual(
      result.flatMap((el) => el.messages).every((el) => el.ruleId === 'import-x/no-cycle'),
      true,
      'all error must come from "import/no-cycle"',
    );
  });
});

describe('import-type', () => {
  it('throw error', async () => {
    const result = await eslint.lintFiles(['./fixtures/import-type']);

    const fileWithErrors = result.filter((el) => el.errorCount > 0);

    assert.strictEqual(fileWithErrors.length, 1);

    const [firstFile] = fileWithErrors;

    assert.strictEqual(firstFile.errorCount, 2);

    const [firstFileError, firstSecondError] = firstFile.messages;

    assert.strictEqual(firstFileError.ruleId, 'import-x/consistent-type-specifier-style');
    assert.strictEqual(firstSecondError.ruleId, '@typescript-eslint/consistent-type-imports');
  });
});
