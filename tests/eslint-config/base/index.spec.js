// @ts-check
import assert from 'node:assert';
import { describe, it } from 'node:test';

import { ESLint } from 'eslint';

const eslint = new ESLint();

describe('generic', () => {
  it('throws error', async () => {
    const result = await eslint.lintFiles(['./fixtures/generic']);

    assert.strictEqual(result.length, 1);

    const [firstFile] = result;

    assert.strictEqual(firstFile.errorCount, 3);

    const [
      noUnusedError, //
      noShadowError,
      disabledDirectiveError,
    ] = firstFile.messages;

    assert.strictEqual(noUnusedError.ruleId, 'no-unused-vars');
    assert.strictEqual(noShadowError.ruleId, 'no-shadow');
    assert.strictEqual(disabledDirectiveError.ruleId, null);
    assert.strictEqual(
      disabledDirectiveError.message,
      "Unused eslint-disable directive (no problems were reported from 'no-shadow').",
    );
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
  it('throws error', async () => {
    const result = await eslint.lintFiles(['./fixtures/import-extension']);

    const fileWithErrors = result.filter((el) => el.errorCount > 0);

    assert.strictEqual(fileWithErrors.length, 1);

    const [firstFile] = fileWithErrors;

    assert.strictEqual(firstFile.errorCount, 1);

    const [extensionError] = firstFile.messages;

    assert.strictEqual(extensionError.ruleId, 'import-x/extensions');
    assert.strictEqual(extensionError.messageId, 'missingKnown');
  });
});

describe('disableMaxStatementsConfig', () => {
  const code = `export function long() {\n${'  globalThis.run();\n'.repeat(501)}}\n`;

  /** @param {string} filePath */
  async function getSizeErrors(filePath) {
    const [result] = await eslint.lintText(code, { filePath });

    return result.messages
      .map(({ ruleId }) => ruleId)
      .filter((ruleId) => ruleId?.startsWith('max-'));
  }

  it('keeps the size limits on by default', async () => {
    const sizeErrors = await getSizeErrors('fixtures/size-limits/index.js');

    assert.deepStrictEqual(
      new Set(sizeErrors),
      new Set(['max-lines', 'max-lines-per-function', 'max-statements']),
    );
  });

  it('turns the size limits off where it is applied', async () => {
    assert.deepStrictEqual(await getSizeErrors('fixtures/no-size-limits/index.js'), []);
  });
});
