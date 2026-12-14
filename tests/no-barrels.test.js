import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ESLint } from 'eslint';
import web from '../web.js';
import node from '../node.js';

const lint = async (config, filePath, code) => {
  const eslint = new ESLint({ overrideConfigFile: true, overrideConfig: config, cwd: process.cwd() });
  const [r] = await eslint.lintText(code, { filePath });
  return r.messages.filter((m) => m.ruleId === 'davidyero/no-barrels');
};

for (const file of ['src/features/a/index.ts', 'src/features/a/index.tsx', 'src/theme/index.ts']) {
  for (const strict of [false, true]) {
    test(`web (strict: ${strict}): export * en ${file} es error`, async () => {
      const msgs = await lint(web({ strict }), file, "export * from './a';\n");
      assert.equal(msgs.length, 1);
      assert.equal(msgs[0].severity, 2);
    });
  }
}

test('node: export * en index.ts es error', async () => {
  const msgs = await lint(node(), 'src/index.ts', "export * from './a';\n");
  assert.equal(msgs.length, 1);
  assert.equal(msgs[0].severity, 2);
});
