import { plugin } from './motion.js';

// Reglas comunes a web y node.
export const tsRules = {
  // Regla dura 3: prohibido `any`.
  '@typescript-eslint/no-explicit-any': 'error',
  '@typescript-eslint/consistent-type-imports': [
    'error',
    { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
  ],
  '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
};

// Regla dura 4: sin barrels. Complementa a `check-barrels` (que mira el archivo entero).
// Regla propia, siempre `error` y al final de la config, para que ningún bloque de
// `no-restricted-syntax` (colores, texto crudo) le baje la severidad.
export const noBarrels = {
  files: ['**/index.ts', '**/index.tsx'],
  plugins: { davidyero: plugin },
  rules: { 'davidyero/no-barrels': 'error' },
};

export const ignores = ['dist', 'dev-dist', 'build', 'coverage', 'node_modules', 'public', '**/._*', '**/generated/**'];
