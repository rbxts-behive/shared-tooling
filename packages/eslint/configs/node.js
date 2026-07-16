import base from './base.js'

/**
 * Eslint config for behive node projects.
 *
 * @param {string} [tsconfigRootDir] Absolute path to the project root, typically `import.meta.dirname`.
 *   Keeps tsconfig resolution independent of the working directory eslint is invoked from.
 * @returns {import('eslint').Linter.Config[]}
 */
export default function node(tsconfigRootDir) {
  return base(tsconfigRootDir)
}
