import eslintReact from '@eslint-react/eslint-plugin';
import eslint from '@eslint/js';
import prettier from 'eslint-config-prettier';
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';
import { createNodeResolver, flatConfigs as importConfigs } from 'eslint-plugin-import-x';
import jsxA11yX from 'eslint-plugin-jsx-a11y-x';
import hooksPlugin from 'eslint-plugin-react-hooks';
import { configs as ymlConfigs } from 'eslint-plugin-yml';
import { defineConfig, includeIgnoreFile } from 'eslint/config';
import globals from 'globals';
import { fileURLToPath } from 'node:url';
import { configs as tsConfigs } from 'typescript-eslint';

const gitignorePath = fileURLToPath(new URL('.gitignore', import.meta.url));

export default defineConfig([
  includeIgnoreFile(gitignorePath, { gitignoreResolution: true }),
  eslint.configs.all,
  tsConfigs.strictTypeChecked,
  tsConfigs.stylisticTypeChecked,
  eslintReact.configs['strict-typescript'],
  jsxA11yX.configs.strict,
  importConfigs.recommended,
  importConfigs.typescript,
  {
    extends: [ymlConfigs.standard, ymlConfigs.prettier],
    files: ['**/*.yaml', '**/*.yml'],
  },
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      globals: { ...globals.browser },
      parserOptions: { ecmaFeatures: { jsx: true }, project: 'tsconfig.json' },
      sourceType: 'module',
    },
    plugins: {
      'react-hooks': hooksPlugin,
    },
    rules: {
      ...hooksPlugin.configs.recommended.rules,
      '@eslint-react/no-children-for-each': 'off',
      '@eslint-react/no-children-to-array': 'off',
      '@eslint-react/no-clone-element': 'off',
      'init-declarations': 'off',
      'max-lines': ['error', { max: 130, skipBlankLines: true, skipComments: true }],
      'max-lines-per-function': ['error', { max: 24, skipBlankLines: true, skipComments: true }],
      'max-statements': ['error', { max: 35 }],
      'no-magic-numbers': ['error', { ignore: [-1, 0, 1, 2] }],
      'no-plusplus': 'off',
      'no-ternary': 'off',
      'one-var': 'off',
      'react-hooks/globals': 'off',
      'sort-imports': 'off',
    },
    settings: {
      'import-x/resolver-next': [createTypeScriptImportResolver(), createNodeResolver()],
      react: { version: 'detect' },
    },
  },
  {
    files: ['**/*.ts', '**/*.tsx'],
    rules: {
      '@typescript-eslint/no-magic-numbers': ['error', { ignore: [-1, 0, 1, 2] }],
      '@typescript-eslint/prefer-readonly-parameter-types': 'off',
    },
  },
  {
    files: ['**/*.test.*'],
    rules: { '@typescript-eslint/no-floating-promises': 'off' },
  },
  {
    files: ['**/*.test.*', '*.config.@(js|ts)'],
    rules: {
      '@typescript-eslint/no-magic-numbers': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
      'max-lines': 'off',
      'max-lines-per-function': 'off',
      'no-magic-numbers': 'off',
      'no-undefined': 'off',
    },
  },
  {
    extends: [tsConfigs.disableTypeChecked],
    files: ['*.config.js'],
  },
  prettier,
]);
