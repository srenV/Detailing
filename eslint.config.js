import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.js'],
    extends: [
      js.configs.recommended,
    ],
    languageOptions: {
      ecmaVersion: 'latest',
      globals: globals.browser,
      sourceType: 'module',
    },
    rules: {
      'no-unused-vars': ['error', { varsIgnorePattern: '^_', argsIgnorePattern: '^_' }],
    },
  },
  {
    files: ['**/*.jsx'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 'latest',
      globals: globals.browser,
      sourceType: 'module',
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
    rules: {
      // Disabled because without eslint-plugin-react, JSX tags are not recognized as usage.
      'no-unused-vars': 'off',
      // setState in useEffect is valid for initialization patterns (e.g. entry animation)
      'react-hooks/set-state-in-effect': 'off',
    },
  },
  {
    files: ['**/ThemeProvider.jsx'],
    rules: {
      // This file exports both a component and a hook; acceptable for context pattern.
      'react-refresh/only-export-components': 'off',
    },
  },
])
