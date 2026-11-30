// Same rules as bewthr, uptyme and starnav, over the site and the engine.
import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['**/dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
  },
  {
    // Each instrument's page.tsx is a plugin: by the engine's contract it
    // default-exports a page object that bundles its own components
    // (buildRegistry in packages/engine). Fast refresh cannot hot-swap such
    // a file, so editing one reloads the page in dev; nothing changes at
    // runtime. Same plugin-file case as eslint-plugin-react-refresh#102.
    files: ['site/src/pages/*/page.tsx'],
    rules: {
      'react-refresh/only-export-components': 'off',
    },
  },
  {
    // Snapshot generators run under Node, outside the app bundle.
    files: ['site/tools/**/*.mjs'],
    extends: [js.configs.recommended],
    languageOptions: {
      globals: globals.node,
    },
  },
  {
    linterOptions: {
      // A suppression that no longer suppresses anything fails lint, so a
      // workaround is removed as soon as the upstream rule is fixed.
      reportUnusedDisableDirectives: 'error',
    },
  },
])
