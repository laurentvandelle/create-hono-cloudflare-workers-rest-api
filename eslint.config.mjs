// @ts-check

import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
import jest from 'eslint-plugin-jest';
import boundaries from 'eslint-plugin-boundaries';

const testFiles = ['src/**/*.unit.test.ts', 'src/**/*.integration.test.ts'];

const noRelative = {
  patterns: [
    {
      group: ['./*', '../*', '../**', './**'],
      message: 'No relative import: use the @/ alias for src/.',
    },
  ],
};

export default tseslint.config(
  {
    ignores: ['**/node_modules/**', '**/dist/**', '**/coverage/**', '.wrangler/**', 'openapi/dist/**', 'eslint.config.mjs'],
  },
  eslint.configs.recommended,
  tseslint.configs.recommendedTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      semi: ['warn', 'always'],
      'no-console': 'warn',
      'no-throw-literal': 'error',
      'no-warning-comments': 'off',
      'no-else-return': 'error',
      '@typescript-eslint/ban-ts-comment': 'off',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' }],
      '@typescript-eslint/explicit-function-return-type': 'warn',
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },
  {
    files: testFiles,
    ...jest.configs['flat/recommended'],
    rules: {
      ...jest.configs['flat/recommended'].rules,
      'jest/no-disabled-tests': 'warn',
      'jest/no-focused-tests': 'error',
      'jest/no-identical-title': 'error',
    },
  },
  {
    files: ['src/**/*.ts'],
    rules: {
      'no-restricted-imports': ['error', noRelative],
    },
  },
  {
    files: ['src/**/*.ts'],
    plugins: { boundaries },
    settings: {
      'import/resolver': {
        typescript: { alwaysTryTypes: true },
      },
      'boundaries/elements': [
        { type: 'api', pattern: 'src/api', partialMatch: false },
        { type: 'services', pattern: 'src/services', partialMatch: false },
        { type: 'middlewares', pattern: 'src/middlewares', partialMatch: false },
        { type: 'models', pattern: 'src/models', partialMatch: false },
        { type: 'common', pattern: 'src/common', partialMatch: false },
      ],
      'boundaries/files': [
        { category: 'test', pattern: 'src/**/*.{unit,integration}.test.ts' },
        { category: 'entry', pattern: 'src/*.ts' },
      ],
    },
    rules: {
      // A source file outside every element and file category fails, even when nothing imports it.
      'boundaries/no-unknown-files': 'error',
      'boundaries/dependencies': [
        'error',
        {
          default: 'disallow',
          checkAllOrigins: true,
          checkUnknownLocals: true,
          policies: [
            // 1. npm packages and Node core: allowed unless a later policy says otherwise.
            { allow: { to: { module: { origin: ['external', 'core'] } } } },
            // 3. One allow per layer: itself plus the layers it may use (ARCHITECTURE.md, Boundaries).
            {
              from: { file: { categories: 'entry' } },
              allow: { to: { file: { categories: 'entry' } } },
            },
            {
              from: { file: { categories: 'entry' } },
              allow: { to: { element: { type: ['api', 'middlewares', 'models', 'common'] } } },
            },
            {
              from: { element: { type: 'api' } },
              allow: { to: { element: { type: ['api', 'services', 'middlewares', 'models', 'common'] } } },
            },
            {
              from: { element: { type: 'services' } },
              allow: { to: { element: { type: ['services', 'models', 'common'] } } },
            },
            {
              from: { element: { type: 'middlewares' } },
              allow: { to: { element: { type: ['middlewares', 'models', 'common'] } } },
            },
            {
              from: { element: { type: 'models' } },
              allow: { to: { element: { type: 'models' } } },
            },
            {
              from: { element: { type: 'common' } },
              allow: { to: { element: { type: ['common', 'models'] } } },
            },
            // 5. Test runner: nobody, then tests.
            {
              disallow: { to: { module: { source: ['jest', '@jest/globals'] } } },
              message: 'Production source does not import the test runner.',
            },
            {
              from: { file: { categories: 'test' } },
              allow: { to: { module: { source: ['jest', '@jest/globals'] } } },
            },
          ],
        },
      ],
    },
  },
);
