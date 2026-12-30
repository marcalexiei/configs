// @ts-check
import assert from 'node:assert';
import { describe, it } from 'node:test';

import base from '@marcalexiei/eslint-config/base';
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

describe('import-x/no-extraneous-dependencies', () => {
  const ruleId = 'import-x/no-extraneous-dependencies';
  // the base config alone skips `.ts`, and `.cjs` cannot contain an import
  const eslintAllFiles = new ESLint({
    overrideConfigFile: true,
    overrideConfig: {
      ...base,
      files: ['**/*.{js,ts,cjs,mjs}'],
      languageOptions: { ...base.languageOptions, sourceType: 'module' },
    },
  });

  /** @param {string} filePath */
  async function reportsDevDependency(filePath) {
    const [result] = await eslintAllFiles.lintText("import 'eslint';\n", { filePath });

    return result.messages.some((message) => message.ruleId === ruleId);
  }

  it('reports a dev dependency in other files', async () => {
    const results = await Promise.all(
      ['js', 'ts', 'cjs', 'mjs'].map(async (ext) => reportsDevDependency(`fixtures/index.${ext}`)),
    );

    assert.deepStrictEqual(results, [true, true, true, true]);
  });

  for (const name of [
    'eslint-doc-generator.config',
    '.eslint-doc-generatorrc',
    '.config/eslint-doc-generatorrc',
  ]) {
    for (const ext of ['js', 'ts', 'cjs', 'mjs']) {
      it(`allows a dev dependency in ${name}.${ext}`, async () => {
        assert.strictEqual(await reportsDevDependency(`${name}.${ext}`), false);
        assert.strictEqual(await reportsDevDependency(`plugins/foo/${name}.${ext}`), false);
      });
    }
  }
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
