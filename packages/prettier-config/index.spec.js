import fs from 'node:fs/promises';
import path from 'node:path';
import { describe, it } from 'node:test';

import { check, getFileInfo } from 'prettier';

import config from './index.js';

/**
 * @param {string} filePath
 * @returns {Promise<boolean>}
 */
async function prettierCheck(filePath) {
  const source = await fs.readFile(filePath);

  const { inferredParser: parser } = await getFileInfo(filePath, {
    resolveConfig: false,
  });

  return check(source.toString(), {
    ...config,
    parser: parser ?? undefined,
  });
}

const allLanguages = await fs.readdir('./tests');

for (const language of allLanguages) {
  describe(language, () => {
    describe('valid', async () => {
      const dirContent = await fs.readdir(`./tests/${language}/valid`, {
        recursive: true,
        withFileTypes: true,
      });
      const validFiles = dirContent.filter((entry) => entry.isFile());

      for (const { name, parentPath } of validFiles) {
        it(`should pass on ${name}`, async (t) => {
          const result = await prettierCheck(path.join(parentPath, name));
          t.assert.equal(result, true, `file "${name}" is formatted correctly`);
        });
      }
    });

    describe('invalid', async () => {
      const dirContent = await fs.readdir(`./tests/${language}/invalid`, {
        recursive: true,
        withFileTypes: true,
      });
      const validFiles = dirContent.filter((entry) => entry.isFile());

      for (const { name, parentPath } of validFiles) {
        it(`should NOT pass on ${name}`, async (t) => {
          const result = await prettierCheck(path.join(parentPath, name));
          t.assert.equal(result, false, `file "${name}" is not formatted correctly`);
        });
      }
    });
  });
}
