import js from '@eslint/js'
import { defineConfig } from 'eslint/config'
import prettier from 'eslint-plugin-prettier/recommended'
import simpleImportSort from 'eslint-plugin-simple-import-sort'
import ts from 'typescript-eslint'

/**
 * Base eslint config shared by all behive configs.
 *
 * @param {string} [tsconfigRootDir] Absolute path to the project root, typically `import.meta.dirname`.
 *   Keeps tsconfig resolution independent of the working directory eslint is invoked from.
 * @returns {import('eslint').Linter.Config[]}
 */
export default function base(tsconfigRootDir) {
  return defineConfig(
    // js/ts lint settings
    {
      files: ['**/*.{js,mjs,ts,mts}'],
      extends: [js.configs.recommended, ts.configs.strictTypeChecked, ts.configs.stylisticTypeChecked],
      languageOptions: {
        parserOptions: {
          projectService: true,
          tsconfigRootDir,
        },
      },
      rules: {
        '@typescript-eslint/no-unused-vars': [
          'error',
          {
            argsIgnorePattern: '^_',
            varsIgnorePattern: '^_',
          },
        ],
        '@typescript-eslint/no-explicit-any': 'off',
        '@typescript-eslint/no-namespace': 'off',
        // Disable rules that conflict with roblox-ts
        '@typescript-eslint/no-require-imports': 'off',
        // Disable rules that conflict with regular tsc type checking
        'no-undef': 'off',
        '@typescript-eslint/no-unsafe-argument': 'off',
        '@typescript-eslint/unbound-method': 'off',
        '@typescript-eslint/no-unsafe-member-access': 'off',
        '@typescript-eslint/no-unsafe-assignment': 'off',
        '@typescript-eslint/no-unsafe-call': 'off',
        '@typescript-eslint/no-unsafe-return': 'off',
      },
    },

    // Plain JS files are typically config files outside any tsconfig, so lint them without type information
    {
      files: ['**/*.{js,mjs}'],
      extends: [ts.configs.disableTypeChecked],
    },

    // Import sorting
    {
      settings: {
        'import/resolver': {
          typescript: {
            alwaysTryTypes: true,
          },
        },
      },
      plugins: {
        'simple-import-sort': simpleImportSort,
      },
      rules: {
        'simple-import-sort/imports': [
          'error',
          {
            groups: [
              // Side effect imports
              ['^\\u0000'],

              // NodeJS built-ins
              ['^node:'],

              // External packages
              ['^@?\\w'],

              // Internal aliases
              ['^@spec/'],
              ['^@/'],

              // Relative imports
              ['^\\.\\.(?!/?$)', '^\\.\\./?$'],
              ['^\\./(?=.*/)', '^\\.(?!/?$)', '^\\./?$'],
            ],
          },
        ],
        'simple-import-sort/exports': 'error',
      },
    },

    // Must be last
    prettier,
  )
}
