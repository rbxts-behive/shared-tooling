import { defineConfig } from 'eslint/config'
import roblox from 'eslint-plugin-roblox-ts'

import base from './base.js'

/**
 * Eslint config for behive [roblox-ts](https://roblox-ts.com/) projects.
 *
 * @param {string} [tsconfigRootDir] Absolute path to the project root, typically `import.meta.dirname`.
 *   Keeps tsconfig resolution independent of the working directory eslint is invoked from.
 * @returns {import('eslint').Linter.Config[]}
 */
export default function robloxTs(tsconfigRootDir) {
  return defineConfig(...base(tsconfigRootDir), {
    files: ['**/*.{js,mjs,ts,mts}'],
    extends: [roblox.configs.recommended],
    rules: {
      // Incorrectly flags `typeIs` since it doesn't recognise the `value is Type` return type as a boolean type
      'roblox-ts/lua-truthiness': 'off',
    },
  })
}
