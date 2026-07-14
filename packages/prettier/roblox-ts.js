import base from './base.js'

/**
 * Prettier config for behive [roblox-ts](https://roblox-ts.com/) projects.
 *
 * @see https://prettier.io/docs/configuration
 * @type {import("prettier").Config}
 */
const config = {
  ...base,
  tabWidth: 4,
  useTabs: true,
}

export default config
